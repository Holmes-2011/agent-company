# Agent 公司

把 DeepSeek Harness 原生的 **Agent Teams** 组织成一家「公司」：总负责人（Lead）定目标、建共享任务板、招募主管、专员或只读调研员；主管再带专员执行。内置上下文卫生、交接规则和 AOS 安全等级，让上级的上下文只留下结论和路径，而不是一堆过程和日志。

> **第一代试验品**：DSH 左侧栏已有 **Agent 团队** 入口。打开后是一张组织图 / AOS 安全等级 / 上下文预算的规则页，带「用总负责人预设开团」按钮——点击会在当前工作区新开一个选好 `company-lead` 的会话。第一代是静态规则图，不读取实时成员和任务板；实时数据留到下一代。

![Agent 团队第一代试验品：侧栏页面首屏](docs/panel.webp)

![AOS 安全等级与空转拦截](docs/aos.webp)

## 怎么用

1. 在左侧栏点 **Agent 团队**，看组织、上下文和安全等级。
2. 点 **用总负责人预设开团**；或在新建会话时选择预设 **公司团队 · 总负责人**（`company-lead`）。
3. 把目标告诉它，例如「用一个小团队把这周的数据周报做出来，先出提纲」。
4. 总负责人会加载团队手册 `agent-company-playbook`，用共享任务板拆活，再用 `subagent` 招募 **主管**（`company-manager`）、**专员**（`company-worker`）或 **只读调研员**（`company-analyst`）。
5. 打开这个根会话的会话面板，在 **子智能体** 分栏看成员，在 **共享任务** 分栏看任务板。

### 它会先派活，再动手

Lead 在加载手册后，必须先用 `team_task_create` 建任务，再用 `subagent` 至少招募 1 名下属；在至少一次 subagent 返回结果之前，不得独自把整件事做完或给最终交付。只有一句话能答的纯事实题才可以不派。子代理的操作过程不会直接出现在主对话里，但可以在 **子智能体** / **共享任务** 分栏和会话日志里看到。

### 会话标题栏的实时团队徽章

只要当前会话有子智能体，标题栏右侧就会出现 **团队 N 人 · M 运行中**：运行时有绿点闪动，悬停可以看到成员名字，旁边仍是内置的「子智能体」入口。它读取 DSH 自己的 `subagentCatalog` 投影（与「子智能体」分栏同一份数据，不额外轮询），所以不会再出现“到底有没有派人”的感觉。派完人后，Lead 还会先用一句文字向用户报备“已派出：谁（岗位）做什么”。

四个预设的分工：

| 预设 id | 名称 | 定位 |
| --- | --- | --- |
| `company-lead` | 公司团队 · 总负责人 | 你直接对话的入口。对用户负责，分派任务并验收。 |
| `company-manager` | 公司团队 · 主管（子代理） | 由上级通过 `subagent(agent_preset: "company-manager")` 调用，带自己的专员。 |
| `company-worker` | 公司团队 · 专员（子代理） | 由上级通过 `subagent(agent_preset: "company-worker")` 调用，按工作单执行。 |
| `company-analyst` | 公司团队 · 调研员（只读） | 由上级通过 `subagent(agent_preset: "company-analyst")` 调用。AOS L0：只能读、搜索、查资料。 |

主管、专员和调研员预设是给 Lead 调用的，不需要你手动选择。总负责人默认招募专员；只读的调研或审查用调研员；需要两级管理时才招募主管。

### 团队协作模式会自动打开

这个 bundle 带一个很小的 Host 插件：新根会话使用四个公司预设时，它会在 `agent/created` 里调用 `agentTeams.setEnabled(agent, true)`，把会话的 Team 模式记为开启。这样不用去模型菜单里再点一次开关，Lead 和下属就能拿到 `team_task_*` 工具和团队策略提示。

- 只作用于新建的根会话；不会改动其他预设或已有会话的选择。
- 子代理（`origin: subagent`）不写自己的选择，它们共用根会话的 Team 状态。
- 如果手动关闭，仍可从根会话的模型菜单再打开；关闭不会删除任务板。

## AOS 安全等级

安全等级按 AOS 系统的四级能力 / 三级处置来定。不只是提示词：角色工具面由预设决定，破坏性操作在执行前还有一道 Host 策略门。

| AOS 等级 | 例子 | 处置 |
| --- | --- | --- |
| L0 只读 | `read`、`glob`、`grep`、`web_search`、读任务板 | 放行；调研员连任务板也只能读 |
| L1 可撤销 | `write`、`edit`、`apply_patch`、认领任务、发消息 | 在工作区写权限内放行；`write_scopes` 只是约定，不是强制锁。没有自动回滚，回滚靠 Git/备份 |
| L2 破坏性 | 已列模式：`rm`、删除/移动文件、`git reset --hard`、强推、发布、卸载、系统设置 | 命中模式时 Host 返回 `ask`，DSH 弹一次性用户确认；Lead 也可用 `ask_user_question` |
| L3 系统级 | 装插件、改权限、定时任务、改系统设置 | 直接拒绝；公司预设不挂载这类工具 |

实现细节：

- **角色最小权限**：`company-analyst` 的预设关闭了 `write` / `edit` / `apply_patch`，也不挂载 bash；任务板动态工具里 `team_task_create` / `team_task_update` 也被 Host 门禁拒绝（只能 `list` / `get`）。其他三个角色使用 `workspace-write` 沙箱（写入限工作区），analyst 用 `read-only` 沙箱。
- **默认收紧**：新公司会话由 Host 插件设置 permission preset（普通成员 `workspace-write`，调研员 `read-only`）。你之前选了更严格的 `read-only` 时不会被升权；会话后续手动改权限不会被插件重写。
- **风险门禁**：`tools/pre-execute` 对 bash/pwsh 的**已列模式**、删除/移动文件的 `apply_patch` 返回 `ask`，需要当次人类确认；`plugin_manager`、`schedule_*`、`cordis_inspect`、worktree 等系统级工具返回 `deny`。门禁自身出错时 fail-closed（拒绝）。
- **识别是有限的**：L2 仅按 bash/pwsh 命令文本模式与补丁的删除/移动头判断，可能漏报；没命中的破坏性操作不会自动停下。“不确定按更危险一级”是成员手册的守则，**不是系统保证**。
- **空转门禁**：同一工具 + 同一归一化参数在最近 12 次调用里第 3 次出现 → `AOS SP-1 soft stop`，拒绝这次调用并让成员重新思考；软停后立刻原样再试 → `AOS SP-2 hard stop`，冻结该签名。状态只在进程内：10 分钟空闲、新 agent 或插件重载会清。没有 SP-0 token/步数预算、状态指纹或持久化计数。
- **审计**：DSH 会话日志记录每次工具调用与结果；报告要求写清实际改动与验证证据。

这是 DSH 工具层的安全策略，不是 AOS 内核级的强制控制平面：沙箱、日志、审批由 DSH 提供，未实现 AOS 的完整 `max_effect`、快照回滚、调用者令牌或循环熔断。`write_scopes` 不拦截写，L1 的“可撤销”没有自动快照。不要把它表述为内核级不变量。

## 上下文问题怎么解

DSH 原生能力 + 这份团队协议：

- **干净上下文**：默认用 `subagent` 招募新成员。新成员不继承对话，只拿到一份自足的工作单；上层的对话不会被下属的探索过程撑大。
- **落盘报告**：详细证据写进 `.agent-company/reports/<task-id>.md`，向上只交 ≤ 10 行摘要，引用路径和行号。
- **共享状态**：任务板（`team_task_*`）和 `.agent-company/CHARTER.md` / `DECISIONS.md` / `HANDOFF.md` 是会话日志之外的持久记忆；按需读取片段，不整篇塞进 prompt。
- **压缩前交接**：上下文将满或要被压缩时，先更新 `HANDOFF.md` 再 `/compact`；压缩后读交接和任务板即可接着做。预设也带有自动压缩和超大工具结果修剪。
- **分层下放**：总负责人 → 主管 → 专员，每层只留自己那一层的摘要；小任务不强行加层。

这些规则写在预设的 persona 和随包 skill `agent-company-playbook` 里；每个新成员开始工作前会加载它。

`≤15 行` / `≤10 行` 是手册里的约定，**不计量也不强制**；系统实际自动做的是上下文压缩和超大工具结果修剪。

## 文件

| 文件 | 用途 |
| --- | --- |
| `cordis.patch.yml` | 插入 Host 插件行与四个 Agent Preset |
| `index.js` | Host 半：自动开启 Agent Teams、设置 AOS 角色权限、破坏性操作确认门禁 |
| `client.js` | 侧栏 **Agent 团队** 第一代试验品页：组织图、AOS 等级、上下文预算与新建总负责人会话按钮 |
| `skills/agent-company-playbook/SKILL.md` | 给所有成员看的协作手册 |
| `icon.svg` | 插件管理页图标（一张三节点的组织树） |
| `locale/*.json` | 中英文标题、说明与详情文档入口 |
| `docs/DETAIL.md` | 插件详情页 |
| `docs/panel.webp`, `docs/org.webp`, `docs/aos.webp` | 第一代侧栏页的实际截图 |
| `package.json` | Bundle 清单，`engines.dsh: ^0.3.0-rc.4` |

## 边界

- 团队共享同一个工作目录和文件系统；没有 worktree 隔离或文件锁。`write_scopes` 仅是提示，Lead 必须检查最终 diff。
- 安全门禁是工具级策略：对 bash 的识别基于命令文本模式（可能误报或漏报），不提供 AOS 内核级不可绕过保证，也没有自动 snapshot / 回滚或效果级审计的完整六要素。
- 成员只能在本树内通信。默认每棵树最多 8 个活跃子代理。
- 任务负责人不会自动释放；返工用 `reopen`。
- 第一代侧栏页只做静态规则图 + 新建会话按钮；实时成员、任务板、上下文用量还不在这张页里。实际团队面板仍用 DSH 的「子智能体」「共享任务」，以及 `/compact`。

移除：在 DSH 的 **插件** 页禁用或移除此 bundle 即可；不会删除已有的会话或任务记录。
