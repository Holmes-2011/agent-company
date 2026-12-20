/**
 * Host half of the Agent company bundle.
 *
 * Two jobs:
 * 1. New root sessions using a company preset enable DSH's Agent Teams mode
 *    and receive the AOS-aligned permission preset for their role.
 * 2. A small policy gate applies the AOS risk levels to shell calls:
 *    L0 read-only / L1 reversible are allowed, L2 destructive needs a fresh
 *    human approval, L3 system-level is refused. Unknown risk is treated as
 *    destructive (fail closed).
 *
 * The gate is tool-level, not an OS-kernel control plane: DSH's sandbox and
 * session log remain the enforcing layer underneath it.
 */

const COMPANY_PRESETS = new Set([
  "company-lead",
  "company-manager",
  "company-worker",
  "company-analyst",
]);

// AOS capability levels:
//   L0 只读 / L1 可撤销   → allow (subject to the role's mounted tools)
//   L2 破坏性             → ask the human for fresh, one-time confirmation
//   L3 系统级             → deny
const ROLE_PERMISSION_PRESET = {
  "company-lead": "workspace-write",
  "company-manager": "workspace-write",
  "company-worker": "workspace-write",
  "company-analyst": "read-only",
};

// Tools that would change DSH itself or schedule future work. Company presets
// do not mount them; this set is a defence-in-depth backstop.
const LEVEL3_TOOLS = new Set([
  "plugin_manager",
  "schedule_create",
  "schedule_edit",
  "cordis_inspect",
  "enter_worktree",
  "exit_worktree",
]);

// The company-analyst preset mounts only read tools, but DSH adds the shared
// Team task tools to every member while Team mode is on. Keep the analyst's
// task-board view read-only too, so AOS L0 means no writes anywhere.
const ANALYST_DENY_TOOLS = new Set([
  "write",
  "edit",
  "apply_patch",
  "bash",
  "pwsh",
  "team_task_create",
  "team_task_update",
]);

const SHELL_TOOLS = new Set(["bash", "pwsh"]);

// AOS §5.4 spin detection, reduced to a deterministic tool-call guard:
//   SP-1 软停: the same call (name + normalized arguments) appears 3 times
//              within the last 12 calls → deny once and force a rethink.
//   SP-2 硬停: the model repeats that exact call immediately → freeze it.
// State is process-local and clears after 10 minutes of inactivity, on a new
// agent, or on a plugin reload. This is not the full AOS stop-point control
// plane (no token budget, state fingerprint, or persisted counters).
const SPIN_WINDOW = 12;
const SPIN_REPEAT_LIMIT = 3;
const SPIN_IDLE_RESET_MS = 10 * 60 * 1000;
const SIGNATURE_IGNORED_FIELDS = new Set(["description", "justification", "sandbox_permissions"]);

function stableForSignature(value) {
  if (Array.isArray(value)) return value.map(stableForSignature);
  if (value && typeof value === "object") {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      if (!SIGNATURE_IGNORED_FIELDS.has(key)) out[key] = stableForSignature(value[key]);
    }
    return out;
  }
  return value;
}

/**
 * Normalized “same call” signature used by the spin guard: same tool name and
 * same arguments (key order and shell whitespace do not matter). Exported for
 * tests.
 *
 * @param {string} name
 * @param {unknown} args
 * @returns {string}
 */
export function callSignatureFor(name, args) {
  let normalized = stableForSignature(args);
  if (normalized && typeof normalized === "object" && typeof normalized.command === "string") {
    normalized = {
      ...normalized,
      command: normalized.command.trim().replace(/\s+/g, " "),
    };
  }
  try {
    return name + "\u0000" + JSON.stringify(normalized);
  } catch {
    return name;
  }
}

/**
 * AOS L2 (destructive / external side effect) shell patterns. Kept deliberately
 * conservative: a false positive costs one confirmation, not lost work.
 */
const DESTRUCTIVE_SHELL_PATTERNS = [
  ["remove files", /(?:^|[;&|()\s])(?:sudo\s+)?(?:rm|rmdir|unlink|shred)(?=\s|$)/i],
  ["erase or overwrite a disk", /\b(?:mkfs(?:\.\w+)?|wipefs|fdisk|parted|dd)\b/i],
  ["reset or delete git work", /\bgit\s+(?:reset\s+--hard|clean(?![^\n]*--dry-run)|branch\s+-D|checkout\s+--\s)/i],
  ["force-push or push to a remote", /\bgit\s+push\b(?![^\n]*(?:--dry-run|-n(?:\s|$)))/i],
  ["change ownership or recursive permissions", /\b(?:chmod|chown)\b[^\n]*(?:-R|--recursive)\b/i],
  ["stop a process", /\b(?:killall|pkill)\b|\bkill\s+-/i],
  ["power or system state", /\b(?:shutdown|reboot|poweroff|halt|systemsetup|softwareupdate|nvram|csrutil)\b/i],
  ["change system settings", /\b(?:defaults\s+write|launchctl|sudo)\b/i],
  ["publish or publish-like operations", /\b(?:npm|pnpm|yarn)\s+publish\b|\bpip\b[^\n]*\buninstall\b|\bbrew\s+(?:uninstall|remove)\b/i],
  ["pipe a download into a shell", /\b(?:curl|wget)\b[^\n]*\|\s*(?:ba|z|da)?sh\b/i],
];

/**
 * Return an AOS level-2 reason when a shell call (or a patch that deletes /
 * moves files) looks destructive. Exported for tests.
 *
 * @param {string} name  tool name
 * @param {unknown} args parsed tool arguments
 * @returns {string | undefined}
 */
export function destructiveReasonFor(name, args) {
  if (!args || typeof args !== "object") return undefined;
  const record = /** @type {Record<string, unknown>} */ (args);

  if (SHELL_TOOLS.has(name)) {
    const command = typeof record.command === "string" ? record.command : "";
    for (const [label, pattern] of DESTRUCTIVE_SHELL_PATTERNS) {
      if (pattern.test(command)) return `${label}: ${command}`;
    }
    return undefined;
  }

  if (name === "apply_patch" && typeof record.input === "string") {
    if (/^\*\*\* (?:Delete File|Move to):/m.test(record.input)) {
      return "patch deletes or moves a file: " + record.input.split("\n")[0].slice(0, 200);
    }
  }

  return undefined;
}

/** @type {string[]} */
export const inject = ["agentTeams", "permissionPresets"];

/** @param {any} agent */
function presetOf(agent) {
  return agent?.session?.header?.agentPreset ?? "";
}

export function apply(ctx) {
  const spinStates = new Map();

  function spinDecision(agent, exec) {
    const now = Date.now();
    let state = spinStates.get(agent.id);
    if (!state) {
      state = { recent: [], warned: null, hard: new Set(), lastAt: now };
      spinStates.set(agent.id, state);
    }
    if (now - state.lastAt > SPIN_IDLE_RESET_MS) {
      state.recent.length = 0;
      state.warned = null;
      state.hard.clear();
    }
    state.lastAt = now;

    const signature = callSignatureFor(exec.name, exec.arguments);

    if (state.warned === signature) {
      state.hard.add(signature);
      return {
        kind: "deny",
        reason:
          "AOS SP-2 hard stop: the same tool call was repeated immediately after an SP-1 soft stop. " +
          "Stop this loop, summarize what you know, and report to your manager or the user. " +
          "A new session, a new agent, or a 10 minute pause clears this guard.",
      };
    }
    if (state.warned !== null) state.warned = null;
    if (state.hard.has(signature)) {
      return {
        kind: "deny",
        reason:
          "AOS SP-2 hard stop: this exact tool call is frozen after a repeated-call stop. " +
          "Use a different approach or ask the user/manager for a new session.",
      };
    }

    state.recent.push(signature);
    if (state.recent.length > SPIN_WINDOW) state.recent.shift();
    const count = state.recent.filter((item) => item === signature).length;
    if (count >= SPIN_REPEAT_LIMIT) {
      state.warned = signature;
      return {
        kind: "deny",
        reason:
          `AOS SP-1 soft stop: the same tool call appeared ${count} times in the last ` +
          `${SPIN_WINDOW} calls. Do not retry it unchanged: say what you are trying to find out, ` +
          "then change the arguments/tool or report the blocker. Repeating it now triggers SP-2.",
      };
    }
    return undefined;
  }

  ctx.on("agent/created", async ({ agent, source, signal }) => {
    spinStates.delete(agent.id);
    const preset = presetOf(agent);
    if (!COMPANY_PRESETS.has(preset)) return;

    const header = agent.session.header;
    const isSubagent = header.origin === "subagent" || (header.delegationDepth ?? 0) > 0;

    // AOS-aligned permission defaults:
    //   analyst (L0)  -> read-only sandbox + approval ask
    //   others (L1)   -> workspace-write sandbox + approval ask
    // Do not upgrade a narrower choice the user already made, and leave a
    // session's saved values alone after its first creation.
    if (source === "startup") {
      try {
        const wanted = ROLE_PERMISSION_PRESET[preset];
        const current = ctx.permissionPresets.current(agent.session);
        const alreadyTighter = current === "read-only" && wanted !== "read-only";
        if (wanted && !alreadyTighter && current !== wanted) {
          ctx.permissionPresets.set(agent.session, wanted);
        }
      } catch (error) {
        console.warn("[agent-company] could not apply the AOS permission preset for", agent.id, error);
      }
    }

    if (isSubagent) return;
    if (ctx.agentTeams.isEnabled(agent)) return;

    try {
      await ctx.agentTeams.setEnabled(agent, true, signal);
    } catch (error) {
      // A failure here must not block the session from starting. The user can
      // still enable Agent Teams from the model menu.
      console.warn("[agent-company] could not enable Agent Teams for", agent.id, error);
    }
  });

  ctx.on("agent/disposed", ({ agent }) => {
    spinStates.delete(agent.id);
  });

  ctx.on("tools/pre-execute", async (exec, next) => {
    try {
      if (!exec || typeof exec !== "object") return next();
      const agent = exec.agent;
      if (!agent || !COMPANY_PRESETS.has(presetOf(agent))) return next();

      const spin = spinDecision(agent, exec);
      if (spin) return spin;

      if (LEVEL3_TOOLS.has(exec.name)) {
        return {
          kind: "deny",
          reason:
            "AOS L3 system-level action: Agent company members may not change DSH itself, " +
            "its permissions, schedules, or worktrees. Ask the user to do this themselves.",
        };
      }

      if (presetOf(agent) === "company-analyst" && ANALYST_DENY_TOOLS.has(exec.name)) {
        return {
          kind: "deny",
          reason:
            "AOS L0 read-only analyst: the task board is read-only too " +
            "(use team_task_list / team_task_get; the Lead records task changes).",
        };
      }

      const destructive = destructiveReasonFor(exec.name, exec.arguments);
      if (destructive) {
        const command = exec.name === "bash" || exec.name === "pwsh"
          ? String(exec.arguments?.command ?? "")
          : String(exec.arguments?.input ?? "");
        return {
          kind: "ask",
          reason: "AOS L2 destructive action requires fresh human confirmation",
          displayReason: {
            en:
              "AOS level 2 (destructive) action needs your confirmation. " +
              "This approval is for this one call only:\n\n" + command.slice(0, 6000),
            zh:
              "这是 AOS 2 级（破坏性）操作，需要你确认。此次同意只对这一次调用有效：\n\n" +
              command.slice(0, 6000),
          },
        };
      }

      return next();
    } catch {
      // Fail closed: if the policy gate itself cannot decide, block the call.
      return {
        kind: "deny",
        reason: "AOS policy gate could not evaluate this call, so it was refused.",
      };
    }
  });
}
