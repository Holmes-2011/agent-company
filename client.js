/* Agent 团队 — first-generation sidebar prototype. */
window.__ModuleLoader__.load({
  id: "@local/dsh-agent-company",
  factory(require) {
    const React = require("react");
    const h = React.createElement;

    const PANEL_ID = "agent-company";
    const BUNDLE_NAME = "@local/dsh-agent-company";

    const CSS = `
.ac-root {
  --ac-ink: #101410;
  --ac-ink-soft: #33443c;
  --ac-muted: #596b62;
  --ac-line: rgba(16, 24, 19, 0.1);
  --ac-lime: #dbff45;
  --ac-sans: "Helvetica Neue", "SF Pro Display", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  container-type: inline-size;
  color: var(--ac-ink);
  font-family: var(--ac-sans);
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  background:
    radial-gradient(960px 520px at -8% -8%, rgba(255, 255, 255, 0.96), transparent 58%),
    radial-gradient(820px 620px at 104% 8%, rgba(194, 238, 215, 0.78), transparent 62%),
    linear-gradient(154deg, #eef2ee 0%, #dfeee7 48%, #edf5ed 100%);
}
.ac-root *,
.ac-root *::before,
.ac-root *::after { box-sizing: border-box; }
.ac-root button { font: inherit; }
.ac-shell {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 clamp(18px, 4.2cqw, 54px) 54px;
}
.ac-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 22px 0 12px;
}
.ac-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  font-size: 11px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  font-weight: 600;
  white-space: nowrap;
}
.ac-brand-mark {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: var(--ac-ink);
  color: var(--ac-lime);
  font-size: 13px;
  letter-spacing: 0;
}
.ac-proto {
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(16, 20, 16, 0.07);
  color: var(--ac-muted);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: none;
}
.ac-navlinks {
  display: flex;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.48);
  border: 1px solid rgba(255, 255, 255, 0.67);
}
.ac-navlink {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 8px 12px;
  background: transparent;
  color: var(--ac-ink-soft);
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 180ms ease;
}
.ac-navlink:hover { background: rgba(255, 255, 255, 0.9); }
.ac-navlink:focus-visible,
.ac-btn:focus-visible { outline: 3px solid #5a7c52; outline-offset: 3px; }
.ac-hero {
  position: relative;
  padding: clamp(28px, 5cqw, 62px) 0 28px;
}
.ac-kicker {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 22px;
  color: var(--ac-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.ac-kicker::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ac-ink);
  box-shadow: 0 0 0 5px rgba(219, 255, 69, 0.8);
}
.ac-hero h1 {
  max-width: 1000px;
  margin: 0;
  font-size: clamp(52px, 8.6cqw, 108px);
  font-weight: 300;
  line-height: 0.95;
  letter-spacing: -0.073em;
}
.ac-hero h1 span {
  display: inline-block;
  background: linear-gradient(transparent 61%, var(--ac-lime) 61%, var(--ac-lime) 93%, transparent 93%);
  padding-right: 0.07em;
}
.ac-lede {
  max-width: 610px;
  margin: 28px 0 0;
  color: var(--ac-ink-soft);
  font-size: clamp(15px, 1.55cqw, 19px);
  line-height: 1.75;
  letter-spacing: -0.005em;
}
.ac-cta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px 18px;
  margin-top: 26px;
}
.ac-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 10px 10px 10px 22px;
  border: 0;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: transform 220ms ease, box-shadow 220ms ease;
}
.ac-btn--dark {
  background: var(--ac-ink);
  color: #f8faef;
  box-shadow: 0 14px 26px rgba(15, 25, 18, 0.18);
}
.ac-btn--dark:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 38px rgba(15, 25, 18, 0.24);
}
.ac-btn[aria-busy="true"] { cursor: progress; opacity: 0.62; }
.ac-btn-arrow {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--ac-lime);
  color: var(--ac-ink);
  font-size: 16px;
  line-height: 1;
}
.ac-cta-note {
  max-width: 330px;
  margin: 0;
  color: var(--ac-muted);
  font-size: 12px;
  line-height: 1.5;
}
.ac-launch {
  max-width: 760px;
  margin-top: 26px;
}
.ac-launch-label {
  display: block;
  margin-bottom: 8px;
  color: var(--ac-ink-soft);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.ac-launch-input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 72px;
  resize: vertical;
  padding: 13px 15px;
  border: 1px solid rgba(16, 24, 19, 0.18);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.58);
  color: var(--ac-ink);
  font: inherit;
  font-size: 13px;
  line-height: 1.6;
  outline: none;
}
.ac-launch-input:focus {
  border-color: var(--ac-ink);
  box-shadow: 0 0 0 3px rgba(16, 24, 19, 0.07);
}
.ac-launch-input::placeholder { color: var(--ac-muted); opacity: 0.9; }
.ac-launch .ac-cta-row { margin-top: 10px; }
.ac-btn--ghost {
  padding: 10px 16px;
  border: 1px solid var(--ac-line);
  background: transparent;
  color: var(--ac-ink-soft);
}
.ac-btn--ghost:hover { background: rgba(16, 24, 19, 0.04); }
.ac-error {
  margin: 10px 0 0;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(185, 70, 55, 0.1);
  color: #7e322a;
  font-size: 12px;
}
.ac-hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  margin: 36px 0 0;
  border-top: 1px solid var(--ac-line);
  border-bottom: 1px solid var(--ac-line);
}
.ac-stat {
  flex: 1 1 150px;
  padding: 16px 20px 16px 0;
  min-width: 0;
}
.ac-stat + .ac-stat { padding-left: 20px; border-left: 1px solid var(--ac-line); }
.ac-stat b {
  display: block;
  font-size: 25px;
  font-weight: 300;
  line-height: 1.1;
  letter-spacing: -0.045em;
}
.ac-stat span {
  display: block;
  margin-top: 4px;
  color: var(--ac-muted);
  font-size: 11px;
  letter-spacing: 0.03em;
}
.ac-section { padding-top: clamp(36px, 5cqw, 60px); }
.ac-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  margin-bottom: 22px;
}
.ac-index {
  color: var(--ac-muted);
  font-size: 12px;
  letter-spacing: 0.15em;
  font-variant-numeric: tabular-nums;
}
.ac-h2 {
  margin: 4px 0 0;
  font-size: clamp(28px, 3.6cqw, 46px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.12;
}
.ac-deck {
  max-width: 490px;
  margin: 0;
  color: var(--ac-muted);
  font-size: 14px;
  line-height: 1.65;
}
.ac-org {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 22px 0 4px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.27);
  border: 1px solid rgba(255, 255, 255, 0.65);
}
.ac-org-tier { display: grid; gap: 13px; width: 100%; padding: 0 18px; }
.ac-org-tier--lead {
  grid-template-columns: minmax(250px, 370px);
  justify-content: center;
}
.ac-org-tier--team {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 870px;
  padding-bottom: 18px;
}
.ac-connector {
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(870px, 100%);
  padding: 12px 18px;
  color: var(--ac-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ac-connector::before,
.ac-connector::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--ac-line);
}
.ac-node {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 21px;
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow: 0 18px 42px rgba(39, 79, 60, 0.07);
  text-align: left;
}
.ac-node--lead {
  background: #111812;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 28px 60px rgba(13, 22, 15, 0.24);
  color: #f2f7ee;
}
.ac-node--analyst {
  background: rgba(255, 255, 255, 0.35);
  border-style: dashed;
  border-color: rgba(16, 24, 19, 0.24);
  box-shadow: none;
}
.ac-node-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ac-chip {
  display: inline-flex;
  align-items: center;
  padding: 5px 9px;
  border-radius: 999px;
  background: rgba(16, 20, 16, 0.06);
  color: var(--ac-ink-soft);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.ac-chip--l0 { background: #dff2e4; color: #22644d; }
.ac-chip--l1 { background: #e6edf5; color: #30536f; }
.ac-node--lead .ac-chip { background: var(--ac-lime); color: #121810; }
.ac-node-kicker {
  color: var(--ac-muted);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 600;
}
.ac-node--lead .ac-node-kicker { color: rgba(242, 247, 238, 0.58); }
.ac-node-title {
  margin: 26px 0 5px;
  font-size: clamp(21px, 2.4cqw, 29px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.025em;
}
.ac-node-id {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--ac-muted);
}
.ac-node--lead .ac-node-id { color: rgba(242, 247, 238, 0.6); }
.ac-node-desc {
  margin: 14px 0 0;
  color: var(--ac-ink-soft);
  font-size: 13px;
  line-height: 1.65;
}
.ac-node--lead .ac-node-desc { color: rgba(242, 247, 238, 0.82); }
.ac-node-foot {
  margin-top: auto;
  padding-top: 18px;
  color: var(--ac-muted);
  font-size: 11px;
}
.ac-node--lead .ac-node-foot { color: rgba(242, 247, 238, 0.58); }
.ac-section-note {
  margin: 15px 2px 0;
  color: var(--ac-muted);
  font-size: 12px;
  line-height: 1.65;
}
.ac-section-note code,
.ac-node-id,
.ac-inline-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.ac-levels { display: grid; gap: 9px; }
.ac-level {
  display: grid;
  grid-template-columns: 50px 116px minmax(0, 1fr) 174px;
  align-items: center;
  gap: 15px;
  padding: 16px 20px;
  border-radius: 21px;
  border: 1px solid rgba(255, 255, 255, 0.78);
  border-left: 3px solid transparent;
  background: rgba(255, 255, 255, 0.54);
}
.ac-level--l0 { border-left-color: #5fa98a; }
.ac-level--l1 { border-left-color: #5688ac; }
.ac-level--l2 { border-left-color: #d1932a; background: rgba(255, 247, 222, 0.66); }
.ac-level--l3 { border-left-color: #b44b3f; background: rgba(251, 235, 232, 0.58); }
.ac-level-no {
  font-size: 22px;
  font-weight: 300;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
.ac-level-name strong {
  display: block;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.ac-level-name span {
  display: block;
  margin-top: 2px;
  color: var(--ac-muted);
  font-size: 10px;
  letter-spacing: 0.04em;
}
.ac-level-desc { color: var(--ac-ink-soft); font-size: 13px; line-height: 1.6; }
.ac-level-outcome {
  text-align: right;
  color: var(--ac-ink-soft);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
}
.ac-spin {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 13px;
  margin-top: 12px;
  padding: 14px 18px;
  border: 1px solid rgba(16, 24, 19, 0.14);
  border-radius: 19px;
  background: rgba(255, 255, 255, 0.34);
  color: var(--ac-ink-soft);
  font-size: 12px;
  line-height: 1.55;
}
.ac-spin-tag {
  color: var(--ac-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
}
.ac-spin strong { font-weight: 600; }
.ac-context-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 11px;
}
.ac-context-card {
  display: flex;
  flex-direction: column;
  min-height: 220px;
  padding: 22px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.82);
  background: rgba(255, 255, 255, 0.55);
}
.ac-context-card--dark {
  background: #111812;
  border-color: rgba(255, 255, 255, 0.08);
  color: #f1f7ee;
}
.ac-context-label {
  color: var(--ac-muted);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 600;
}
.ac-context-card--dark .ac-context-label { color: rgba(241, 247, 238, 0.55); }
.ac-context-big {
  margin: 24px 0 4px;
  font-size: clamp(37px, 5cqw, 57px);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.055em;
}
.ac-context-big small { font-size: 0.42em; letter-spacing: 0; }
.ac-context-card h3 {
  margin: 10px 0 0;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.ac-context-card p {
  margin: 8px 0 0;
  color: var(--ac-muted);
  font-size: 12px;
  line-height: 1.65;
}
.ac-context-card--dark p { color: rgba(241, 247, 238, 0.72); }
.ac-flowline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
  margin-top: 11px;
  padding: 17px 20px;
  border-radius: 19px;
  background: #111812;
  color: #eef5e7;
  font-size: 12px;
  line-height: 1.5;
}
.ac-flowline b { color: var(--ac-lime); font-weight: 600; }
.ac-flow-arrow { color: rgba(238, 245, 231, 0.4); }
.ac-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 15px;
}
.ac-pill {
  padding: 7px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.52);
  border: 1px solid rgba(255, 255, 255, 0.67);
  color: var(--ac-ink-soft);
  font-size: 11px;
}
.ac-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 11px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ac-step {
  padding: 21px;
  border-radius: 23px;
  border: 1px solid rgba(255, 255, 255, 0.78);
  background: rgba(255, 255, 255, 0.48);
}
.ac-step-no {
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  border-radius: 50%;
  background: var(--ac-ink);
  color: var(--ac-lime);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.ac-step h3 {
  margin: 17px 0 6px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.ac-step p {
  margin: 0;
  color: var(--ac-muted);
  font-size: 12px;
  line-height: 1.65;
}
.ac-limit {
  margin-top: 15px;
  padding: 15px 18px;
  border: 1px dashed rgba(16, 20, 16, 0.24);
  border-radius: 17px;
  color: var(--ac-muted);
  font-size: 11px;
  line-height: 1.65;
}
.ac-footer {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 40px;
  padding-top: 17px;
  border-top: 1px solid var(--ac-line);
  color: var(--ac-muted);
  font-size: 11px;
}
@container (max-width: 820px) {
  .ac-navlinks { display: none; }
  .ac-section-head { display: block; }
  .ac-deck { margin-top: 10px; }
  .ac-org-tier--team,
  .ac-context-grid,
  .ac-steps { grid-template-columns: 1fr; }
  .ac-context-card { min-height: 0; }
  .ac-level { grid-template-columns: 40px 90px minmax(0, 1fr); }
  .ac-level-outcome { grid-column: 2 / 4; text-align: left; }
}
@container (max-width: 520px) {
  .ac-hero h1 { letter-spacing: -0.055em; }
  .ac-stat { flex-basis: 50%; }
  .ac-stat:nth-child(3) { border-left: 0; padding-left: 0; }
  .ac-level { grid-template-columns: 33px minmax(0, 1fr); gap: 8px 12px; }
  .ac-level-desc { grid-column: 2; }
  .ac-level-outcome { grid-column: 2; }
  .ac-nav { align-items: flex-start; flex-direction: column; }
  .ac-connector { white-space: normal; }
}
@media (prefers-reduced-motion: reduce) {
  .ac-btn { transition: none; }
}
`;

    const HTML = `
<div class="ac-shell" id="ac-top">
  <nav class="ac-nav" aria-label="Agent 团队原型导航">
    <div class="ac-brand">
      <span class="ac-brand-mark" aria-hidden="true">A</span>
      Agent 团队
      <span class="ac-proto">试验品 01</span>
    </div>
    <div class="ac-navlinks">
      <button type="button" class="ac-navlink" data-ac-goto="ac-org">组织</button>
      <button type="button" class="ac-navlink" data-ac-goto="ac-aos">安全等级</button>
      <button type="button" class="ac-navlink" data-ac-goto="ac-context">上下文</button>
      <button type="button" class="ac-navlink" data-ac-goto="ac-start">怎么开工</button>
    </div>
  </nav>

  <header class="ac-hero">
    <div class="ac-kicker">One AI manages the rest</div>
    <h1>Agent <span>团队</span></h1>
    <p class="ac-lede">
      一个 AI 管其余 AI：总负责人定目标、分工、验收；下属在干净上下文里执行。
      工作单下行，结论上行；详细证据落盘，风险按 AOS 安全等级处置。
    </p>
    <div class="ac-launch">
      <label class="ac-launch-label" for="ac-goal">你想让团队做什么？</label>
      <textarea id="ac-goal" class="ac-launch-input" data-ac-goal rows="2" placeholder="一句话写清目标、要的产物和验收方式。例如：比较三套深圳周末两日游方案，写一份取舍清晰的推荐。"></textarea>
      <div class="ac-cta-row">
        <button type="button" class="ac-btn ac-btn--dark" data-ac-goal-submit>
          用这个目标开团
          <span class="ac-btn-arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" class="ac-btn ac-btn--ghost" data-ac-start>空白新建总负责人会话</button>
        <p class="ac-cta-note">点击后会在当前工作区打开「公司团队 · 总负责人」会话，并把目标预填到输入框；按回车发送，Lead 就开始派活。L2 需你当次确认，L3 直接拒绝。</p>
      </div>
    </div>
    <p class="ac-error" data-ac-error hidden role="alert" aria-live="assertive"></p>
    <div class="ac-hero-stats" aria-label="摘要">
      <div class="ac-stat"><b>04</b><span>个角色预设</span></div>
      <div class="ac-stat"><b>03</b><span>层组织：Lead → 主管 → 专员</span></div>
      <div class="ac-stat"><b>04</b><span>级 AOS 权限</span></div>
      <div class="ac-stat"><b>≤ 10 行</b><span>向上汇报的摘要约定</span></div>
    </div>
  </header>

  <section class="ac-section" id="ac-org">
    <div class="ac-section-head">
      <div>
        <div class="ac-index">01 / ORGANIZATION</div>
        <h2 class="ac-h2">公司制组织</h2>
      </div>
      <p class="ac-deck">总负责人对用户负责；主管只带自己的下属；专员从一份自足的工作单开始，不继承上层的整段对话。</p>
    </div>

    <div class="ac-org">
      <div class="ac-org-tier ac-org-tier--lead">
        <article class="ac-node ac-node--lead">
          <div class="ac-node-top">
            <span class="ac-node-kicker">You start here</span>
            <span class="ac-chip">L1 上限 · 可撤销</span>
          </div>
          <h3 class="ac-node-title">总负责人</h3>
          <code class="ac-node-id">company-lead</code>
          <p class="ac-node-desc">定目标、立章程、拆任务、选人、验收。向用户负责。</p>
          <div class="ac-node-foot">你从这里开始 · 不是所有活都自己干</div>
        </article>
      </div>

      <div class="ac-connector">
        <span>↓ 自足工作单 ≤ 15 行</span>
        <span aria-hidden="true">·</span>
        <span>↑ 摘要 ≤ 10 行</span>
      </div>

      <div class="ac-org-tier ac-org-tier--team">
        <article class="ac-node">
          <div class="ac-node-top">
            <span class="ac-node-kicker">Team lead</span>
            <span class="ac-chip ac-chip--l1">L1 上限 · 可撤销</span>
          </div>
          <h3 class="ac-node-title">主管</h3>
          <code class="ac-node-id">company-manager</code>
          <p class="ac-node-desc">领一条工作流，带自己的专员，向上级交结果。</p>
          <div class="ac-node-foot">需要两级管理时才加</div>
        </article>
        <article class="ac-node">
          <div class="ac-node-top">
            <span class="ac-node-kicker">Default hire</span>
            <span class="ac-chip ac-chip--l1">L1 上限 · 可撤销</span>
          </div>
          <h3 class="ac-node-title">专员</h3>
          <code class="ac-node-id">company-worker</code>
          <p class="ac-node-desc">按自足工作单执行、自验、写报告，只交结论。</p>
          <div class="ac-node-foot">默认招募 · write_scopes 仅协作约定</div>
        </article>
        <article class="ac-node ac-node--analyst">
          <div class="ac-node-top">
            <span class="ac-node-kicker">Read only</span>
            <span class="ac-chip ac-chip--l0">L0 · 只读</span>
          </div>
          <h3 class="ac-node-title">调研员</h3>
          <code class="ac-node-id">company-analyst</code>
          <p class="ac-node-desc">只读代码、查资料、审差异，给路径和行号的证据。</p>
          <div class="ac-node-foot">没有写文件工具与 bash；任务板只读</div>
        </article>
      </div>
    </div>
    <p class="ac-section-note">主管可以再带专员。小任务别加层：总负责人直接找专员或调研员。每一次招募都用全新上下文的 <span class="ac-inline-code">subagent</span>，并用 <span class="ac-inline-code">agent_preset</span> 指定岗位。</p>
  </section>

  <section class="ac-section" id="ac-aos">
    <div class="ac-section-head">
      <div>
        <div class="ac-index">02 / AOS SECURITY LEVELS</div>
        <h2 class="ac-h2">安全等级</h2>
      </div>
      <p class="ac-deck">按 AOS 架构的四级能力、三级处置：工具面按角色挂载，部分 L2 模式在调用前走 Host 门禁。</p>
    </div>

    <div class="ac-levels">
      <div class="ac-level ac-level--l0">
        <div class="ac-level-no">L0</div>
        <div class="ac-level-name"><strong>只读</strong><span>READ ONLY</span></div>
        <div class="ac-level-desc">读文件、搜索、查资料、读任务板 · read / glob / grep / web_search</div>
        <div class="ac-level-outcome">直接放行</div>
      </div>
      <div class="ac-level ac-level--l1">
        <div class="ac-level-no">L1</div>
        <div class="ac-level-name"><strong>可撤销</strong><span>REVERSIBLE</span></div>
        <div class="ac-level-desc">改工作区（无自动回滚）、认领任务 · write / edit / apply_patch。write_scopes 只是约定，不拦截</div>
        <div class="ac-level-outcome">工作区写权限内放行</div>
      </div>
      <div class="ac-level ac-level--l2">
        <div class="ac-level-no">L2</div>
        <div class="ac-level-name"><strong>破坏性</strong><span>DESTRUCTIVE</span></div>
        <div class="ac-level-desc">已列模式：删除文件 · git reset --hard · 强推 · 发布 · 卸载 · 删除/移动补丁</div>
        <div class="ac-level-outcome">命中模式 · 当次确认</div>
      </div>
      <div class="ac-level ac-level--l3">
        <div class="ac-level-no">L3</div>
        <div class="ac-level-name"><strong>系统级</strong><span>SYSTEM</span></div>
        <div class="ac-level-desc">装插件、改权限、改调度、动系统设置 · plugin_manager / schedule</div>
        <div class="ac-level-outcome">直接拒绝</div>
      </div>
    </div>
    <div class="ac-spin">
      <span class="ac-spin-tag">SPIN GUARD</span>
      <strong>空转拦截</strong>
      <span>同一工具 + 同一参数，最近 12 次里第 3 次 → SP-1 软停（拒绝、重想）；立刻原样再试 → SP-2 硬停。轻量实现：状态仅进程内，10 分钟空闲清零。</span>
    </div>
    <p class="ac-section-note">注意：L2 只用有限的 bash/pwsh 命令文本模式和补丁的删除/移动头来识别，可能漏报；未命中的命令不会因为这张表自动停下。“不确定按更危险一级”是成员手册的守则，不是系统保证。“可撤销”级没有自动快照，回滚依赖 Git 或你的备份。门禁自身出错时 fail-closed（拒绝）；新公司会话默认收紧到 workspace-write + 审批询问，调研员是 read-only。这只是 DSH 工具层的策略，不是 AOS 内核级强制，也没有完整的 max_effect。</p>
  </section>

  <section class="ac-section" id="ac-context">
    <div class="ac-section-head">
      <div>
        <div class="ac-index">03 / CONTEXT BUDGET</div>
        <h2 class="ac-h2">上下文有预算</h2>
      </div>
      <p class="ac-deck">上下文不是仓库。以下 ≤15 行 / ≤10 行 / 落盘 都是成员手册的约定，不计量也不强制；只让结论、决定和路径进对话，详情留在文件里用路径 + 行号引用。</p>
    </div>

    <div class="ac-context-grid">
      <article class="ac-context-card ac-context-card--dark">
        <div class="ac-context-label">↓ 向下委派 · 建议</div>
        <div class="ac-context-big">≤ 15 <small>行</small></div>
        <h3>自足的工作单</h3>
        <p>目标 · 已知事实 · 输入路径 · 约束 · 验收标准 · 报告路径。新下属没有你的对话，这张工作单必须自足。</p>
      </article>
      <article class="ac-context-card">
        <div class="ac-context-label">↑ 向上汇报 · 建议</div>
        <div class="ac-context-big">≤ 10 <small>行</small></div>
        <h3>只要结论和证据</h3>
        <p>状态 · 结论 · 证据路径 · 产物 · 阻塞。详细报告写进 .agent-company/reports/task-id.md，不在对话里粘贴。</p>
      </article>
      <article class="ac-context-card">
        <div class="ac-context-label">↓ 落盘的外部记忆 · 建议</div>
        <div class="ac-context-big">→ 文件</div>
        <h3>不是沉进 prompt</h3>
        <p>CHARTER.md（目标与验收）· DECISIONS.md（决定）· HANDOFF.md（交接）· team_task_*（共享任务板）。按需读片段。</p>
      </article>
    </div>

    <div class="ac-flowline">
      <span>上下文快满</span><span class="ac-flow-arrow">→</span>
      <b>先写 HANDOFF.md</b><span class="ac-flow-arrow">→</span>
      <span>/compact</span><span class="ac-flow-arrow">→</span>
      <span>读回 HANDOFF + team_task_list</span>
    </div>
    <div class="ac-pills" aria-label="上下文卫生规则">
      <span class="ac-pill">干净上下文的 subagent</span>
      <span class="ac-pill">自动压缩</span>
      <span class="ac-pill">超大工具结果修剪</span>
      <span class="ac-pill">任务板 = 共享状态</span>
      <span class="ac-pill">压缩后先读交接，不凭记忆</span>
    </div>
  </section>

  <section class="ac-section" id="ac-start">
    <div class="ac-section-head">
      <div>
        <div class="ac-index">04 / HOW TO START</div>
        <h2 class="ac-h2">三步开一次团</h2>
      </div>
      <p class="ac-deck">第一代：先用一个会话试。侧栏页面是入口和规则图；真正的成员、任务和压缩全部由 DSH 原生能力承担。</p>
    </div>

    <ol class="ac-steps">
      <li class="ac-step">
        <div class="ac-step-no">01</div>
        <h3>选「公司团队 · 总负责人」</h3>
        <p>点上面的按钮，会新建一个选好 company-lead 的会话；也可在新建会话时手动选预设。</p>
      </li>
      <li class="ac-step">
        <div class="ac-step-no">02</div>
        <h3>说出目标就好</h3>
        <p>总负责人会加载手册，写章程、拆任务、用 subagent 招募。别先把全文粘贴给它。</p>
      </li>
      <li class="ac-step">
        <div class="ac-step-no">03</div>
        <h3>看两个分栏</h3>
        <p>打开根会话的会话面板：子智能体看成员，共享任务看任务板。也可以让 Lead 写 HANDOFF.md。</p>
      </li>
    </ol>

    <div class="ac-limit">
      <strong>试验品 01 的边界：</strong>这个侧栏页目前是静态的规则图 + 一个新建总负责人会话的按钮。它还不读取实时成员状态和任务板，不能在这里编辑团队；实时数据接入是下一代的事。安全等级里说的门禁是已经装在 Host 上的工具层策略；不要把这张图当成 AOS 内核级保证。
    </div>
  </section>

  <footer class="ac-footer">
    <span>Agent 团队 · Prototype 01 · DeepSeek Harness</span>
    <span>上下文是预算，不是仓库。</span>
  </footer>
</div>
`;

    const STYLED_HTML = "<style>" + CSS + "</style>" + HTML;

    function TeamIcon({ size = 16, active = false }) {
      return h(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 36 36",
          fill: "none",
          "aria-hidden": true,
          "data-agent-company-icon": "true",
          style: { display: "block", color: "currentColor", opacity: active ? 1 : 0.9 },
        },
        h("path", {
          d: "M18 13.4V17.1M8.7 19.7V22.2M27.3 19.7V22.2M8.7 17.1H27.3",
          stroke: "currentColor",
          strokeWidth: 2.3,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
        h("circle", { cx: 18, cy: 8.8, r: 4.5, fill: "currentColor" }),
        h("circle", { cx: 8.7, cy: 27.3, r: 4.1, fill: "currentColor", opacity: active ? 0.85 : 0.62 }),
        h("circle", { cx: 27.3, cy: 27.3, r: 4.1, fill: "currentColor", opacity: active ? 0.62 : 0.85 }),
      );
    }

    const TEAM_INDICATOR_CSS = `
@keyframes ac-team-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.86); }
  50% { opacity: 1; transform: scale(1); }
}
.ac-team-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 9px;
  border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: inherit;
  font: inherit;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
}
.ac-team-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #39b76a;
  opacity: 0.55;
}
.ac-team-badge[data-running="true"] .ac-team-dot {
  opacity: 1;
  animation: ac-team-pulse 1.3s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .ac-team-badge[data-running="true"] .ac-team-dot { animation: none; }
}
`;

    /**
     * A live, visible signal in the Session header whenever the current
     * Session has subagents. Reads the same subagentCatalog projection that
     * DSH's own 子智能体 panel uses; no extra host route or polling.
     */
    function TeamHeaderIndicator(props) {
      const sessionId = props.sessionId;
      const sessionsState = props.useSessions((state) => state);
      const snapshot = sessionsState && sessionsState.projectionsBySession
        ? sessionsState.projectionsBySession[sessionId]
        : undefined;
      const catalog = snapshot && snapshot.values ? snapshot.values.subagentCatalog : undefined;

      React.useEffect(() => {
        try {
          const sessions = panelCtx && panelCtx.sessions;
          if (sessions && typeof sessions.refreshProjections === "function") {
            Promise.resolve(sessions.refreshProjections(sessionId)).catch(() => {});
          }
        } catch {
          // A refresh failure must not break the Session header.
        }
      }, [sessionId]);

      if (!Array.isArray(catalog) || catalog.length === 0) return null;

      const rows = catalog.map((entry) => {
        const summary = sessionsState.byId ? sessionsState.byId[entry.id] : undefined;
        return {
          name: entry.name || entry.label || "agent",
          running: Boolean(summary && summary.running),
        };
      });
      const running = rows.filter((row) => row.running).length;
      const detail = rows
        .map((row) => row.name + (row.running ? "（运行中）" : ""))
        .join("、");
      const label =
        "Agent 团队：" + rows.length + " 名子智能体" +
        (running ? "，" + running + " 名运行中" : "") +
        "。" + detail + "。在会话面板的「子智能体」分栏可查看或打开。";

      return h(
        React.Fragment,
        null,
        h("style", null, TEAM_INDICATOR_CSS),
        h(
          "span",
          {
            className: "ac-team-badge",
            title: label,
            "aria-label": label,
            "data-running": running > 0 ? "true" : "false",
            "data-agent-company-team": "true",
          },
          h("span", { className: "ac-team-dot", "aria-hidden": true }),
          h("span", null, "团队 " + rows.length + " 人" + (running ? " · " + running + " 运行中" : "")),
        ),
      );
    }

    const USAGE_CSS = `
.acp {
  margin: 18px 0;
  padding: 18px 20px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.25));
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: var(--dsw-alias-label-primary, inherit);
}
.acp-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.acp-eyebrow {
  color: var(--dsw-alias-label-secondary, #777);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.acp-title {
  margin: 4px 0 6px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.acp-lead {
  max-width: 680px;
  margin: 0;
  color: var(--dsw-alias-label-secondary, #777);
  font-size: 12px;
  line-height: 1.65;
}
.acp-label {
  display: block;
  margin-top: 12px;
  font-size: 12px;
  font-weight: 600;
}
.acp-goal {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 68px;
  margin-top: 6px;
  resize: vertical;
  padding: 9px 11px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.4));
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: 13px;
  line-height: 1.55;
}
.acp-goal:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4b7bec);
  outline-offset: 1px;
}
.acp-goal::placeholder { color: var(--dsw-alias-label-secondary, #777); }
.acp-pill {
  flex: none;
  padding: 4px 9px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.25));
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary, #777);
  font-size: 11px;
  white-space: nowrap;
}
.acp-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0 0;
}
.acp-role {
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.25));
  border-radius: 7px;
  color: var(--dsw-alias-label-secondary, #777);
  font-size: 11px;
  line-height: 1.4;
}
.acp-role b { color: var(--dsw-alias-label-primary, inherit); font-weight: 600; }
.acp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.acp-btn {
  appearance: none;
  padding: 8px 14px;
  border: 1px solid transparent;
  border-radius: 999px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.acp-btn:hover { opacity: 0.88; }
.acp-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, #4b7bec); outline-offset: 2px; }
.acp-btn[disabled] { opacity: 0.5; cursor: progress; }
.acp-btn-primary {
  background: var(--dsw-alias-label-primary, #111);
  color: var(--dsw-alias-bg-base, #fff);
}
.acp-btn-ghost {
  background: transparent;
  border-color: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.4));
  color: var(--dsw-alias-label-primary, inherit);
}
.acp-current {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.25));
}
.acp-current-title { font-size: 12px; font-weight: 600; }
.acp-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 10px;
  font-size: 12px;
}
.acp-row-title {
  min-width: 120px;
  flex: 1 1 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.acp-row-meta { color: var(--dsw-alias-label-secondary, #777); white-space: nowrap; }
.acp-link {
  appearance: none;
  padding: 3px 6px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-brand-primary, #4b7dec);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.acp-link:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, #4b7bec); border-radius: 4px; }
.acp-notice {
  margin: 10px 0 0;
  color: var(--dsw-alias-state-error-primary, #c33);
  font-size: 12px;
  line-height: 1.5;
}
.acp-foot {
  margin: 12px 0 0;
  color: var(--dsw-alias-label-secondary, #777);
  font-size: 11px;
  line-height: 1.6;
}
`;

    /**
     * The Agent 团队 entry inside Plugins → Agent 团队. It is a real
     * usage panel, not just documentation: start a team Session, jump to the
     * rule page, or reopen a Session that currently has a team.
     */
    function AgentCompanyUsagePanel(props) {
      const useSessions = typeof props.useSessions === "function"
        ? props.useSessions
        : (selector) => selector(undefined);
      const sessionsState = useSessions((state) => state);
      const [busy, setBusy] = React.useState(false);
      const [notice, setNotice] = React.useState("");
      const [goal, setGoal] = React.useState("");

      const ids = sessionsState && Array.isArray(sessionsState.ids) ? sessionsState.ids : [];
      const teams = [];
      for (const id of ids) {
        const snapshot = sessionsState.projectionsBySession
          ? sessionsState.projectionsBySession[id]
          : undefined;
        const catalog = snapshot && snapshot.values ? snapshot.values.subagentCatalog : undefined;
        if (!Array.isArray(catalog) || catalog.length === 0) continue;
        let running = 0;
        for (const entry of catalog) {
          const summary = sessionsState.byId ? sessionsState.byId[entry.id] : undefined;
          if (summary && summary.running) running += 1;
        }
        const summary = sessionsState.byId ? sessionsState.byId[id] : undefined;
        teams.push({
          id,
          title: summary && summary.displayTitle ? summary.displayTitle : "未命名会话",
          count: catalog.length,
          running,
        });
      }

      const startTeam = async (goalText) => {
        setNotice("");
        setBusy(true);
        try {
          if (!panelCtx || !panelCtx.uiWorkspace || typeof panelCtx.uiWorkspace.startSession !== "function") {
            throw new Error("当前界面不支持从插件页新开会话。");
          }
          const prompt = String(goalText || "").trim();
          const options = { agentPreset: "company-lead" };
          if (prompt) {
            options.prompt = prompt;
            options.whenDraftExists = "replace";
          }
          await panelCtx.uiWorkspace.startSession(undefined, options);
        } catch (error) {
          setNotice("没能打开新会话：" + String((error && error.message) || error));
        } finally {
          setBusy(false);
        }
      };

      const submitGoal = () => {
        const prompt = goal.trim();
        if (!prompt) {
          setNotice("先写一句你想让团队做什么。");
          return;
        }
        startTeam(prompt);
      };

      const openRulePage = () => {
        openAgentTeamPanel();
      };

      const openSession = (id) => {
        try {
          if (panelCtx && panelCtx.uiWorkspace && typeof panelCtx.uiWorkspace.openSession === "function") {
            panelCtx.uiWorkspace.openSession(id);
          }
        } catch {
          // The Session is also reachable from the sidebar.
        }
      };

      return h(
        React.Fragment,
        null,
        h("style", null, USAGE_CSS),
        h(
          "section",
          { className: "acp", "data-agent-company-usage": "true", "aria-label": "直接用 Agent 团队" },
          h(
            "div",
            { className: "acp-head" },
            h(
              "div",
              null,
              h("div", { className: "acp-eyebrow" }, "AGENT TEAM · 已安装"),
              h("h3", { className: "acp-title" }, "直接用 Agent 团队"),
              h(
                "p",
                { className: "acp-lead" },
                "写一句目标，点「用这个目标开团」，会直接用「公司团队 · 总负责人」预设打开会话，并把目标预填到输入框。按回车发送后，Lead 就会建共享任务并派子智能体。",
              ),
            ),
            h("span", { className: "acp-pill" }, "Agent Teams 自动开启"),
          ),
          h(
            "div",
            { className: "acp-roles", "aria-label": "角色预设" },
            h("span", { className: "acp-role" }, h("b", null, "总负责人"), " company-lead · L1 上限"),
            h("span", { className: "acp-role" }, h("b", null, "主管"), " company-manager · L1 上限"),
            h("span", { className: "acp-role" }, h("b", null, "专员"), " company-worker · L1 上限"),
            h("span", { className: "acp-role" }, h("b", null, "调研员"), " company-analyst · L0 只读"),
          ),
          h("label", { className: "acp-label", htmlFor: "agent-company-goal-field" }, "你想让团队做什么？"),
          h("textarea", {
            id: "agent-company-goal-field",
            className: "acp-goal",
            rows: 2,
            value: goal,
            placeholder: "一句话写清目标、要的产物和验收方式。",
            onChange: (event) => setGoal(event.target.value),
            onKeyDown: (event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                if (!busy) submitGoal();
              }
            },
          }),
          h(
            "div",
            { className: "acp-actions" },
            h(
              "button",
              {
                type: "button",
                className: "acp-btn acp-btn-primary",
                onClick: submitGoal,
                disabled: busy,
                "aria-busy": busy ? "true" : "false",
              },
              busy ? "正在开团…" : "用这个目标开团",
            ),
            h(
              "button",
              { type: "button", className: "acp-btn acp-btn-ghost", onClick: openRulePage },
              "进入 Agent 团队",
            ),
          ),
          notice
            ? h("p", { className: "acp-notice", role: "alert", "aria-live": "assertive" }, notice)
            : null,
          teams.length > 0
            ? h(
                "div",
                { className: "acp-current" },
                h("div", { className: "acp-current-title" }, "当前有团队的会话"),
                teams.slice(0, 5).map((team) =>
                  h(
                    "div",
                    { className: "acp-row", key: team.id },
                    h("span", { className: "acp-row-title", title: team.title }, team.title),
                    h(
                      "span",
                      { className: "acp-row-meta" },
                      "团队 " + team.count + " 人" +
                        (team.running ? " · " + team.running + " 运行中" : ""),
                    ),
                    h(
                      "button",
                      { type: "button", className: "acp-link", onClick: () => openSession(team.id) },
                      "打开",
                    ),
                  ),
                ),
                teams.length > 5
                  ? h("div", { className: "acp-row-meta" }, "还有 " + (teams.length - 5) + " 个会话")
                  : null,
              )
            : null,
          h(
            "p",
            { className: "acp-foot" },
            "会新建在当前/最近使用的工作区。需要详细组织图与 AOS 安全等级说明，可打开左侧栏的「Agent 团队」。",
          ),
        ),
      );
    }

    function AgentCompanyPluginPage(props) {
      if (props.view === "summary") return null;
      return h(AgentCompanyUsagePanel, props);
    }

    /**
     * The header entry on the bundle's own detail page. It appears beside the
     * page's own switch, so opening the plugin always shows a way to enter the
     * Agent 团队 page itself.
     */
    function AgentCompanyDetailAction(props) {
      const subject = props.subject;
      if (!subject || subject.kind !== "bundle") return null;
      if (!subject.pkg || subject.pkg.name !== BUNDLE_NAME) return null;
      return h(
        React.Fragment,
        null,
        h("style", null, USAGE_CSS),
        h(
          "button",
          {
            type: "button",
            className: "acp-btn acp-btn-primary",
            onClick: openAgentTeamPanel,
            "data-agent-company-enter": "true",
            title: "打开 Agent 团队页面",
          },
          "进入 Agent 团队",
        ),
      );
    }

    let panelCtx = null;

    function openAgentTeamPanel() {
      try {
        if (panelCtx && panelCtx.layout && typeof panelCtx.layout.selectPanel === "function") {
          panelCtx.layout.selectPanel(PANEL_ID);
          return true;
        }
      } catch {
        // The same page is always available from the sidebar.
      }
      return false;
    }

    function showStartError(root, error) {
      const node = root.querySelector("[data-ac-error]");
      if (!node) return;
      node.hidden = false;
      node.textContent = "没能打开新会话：" + String((error && error.message) || error);
    }

    function clearStartError(root) {
      const node = root.querySelector("[data-ac-error]");
      if (!node) return;
      node.hidden = true;
      node.textContent = "";
    }

    function AgentCompanyPanel() {
      const hostRef = React.useRef(null);

      React.useEffect(() => {
        const root = hostRef.current;
        if (!root) return undefined;

        const onClick = async (event) => {
          const target = event.target && event.target.closest ? event.target.closest("[data-ac-start], [data-ac-goto], [data-ac-goal-submit]") : null;
          if (!target || !root.contains(target)) return;

          const goto = target.getAttribute("data-ac-goto");
          if (goto) {
            const section = root.querySelector("#" + goto);
            if (section && typeof section.scrollIntoView === "function") {
              section.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            return;
          }

          const isGoal = target.hasAttribute("data-ac-goal-submit");
          const goalField = isGoal ? root.querySelector("[data-ac-goal]") : null;
          const goal = goalField ? goalField.value.trim() : "";
          clearStartError(root);
          if (isGoal && !goal) {
            const errorNode = root.querySelector("[data-ac-error]");
            if (errorNode) {
              errorNode.hidden = false;
              errorNode.textContent = "先写一句你想让团队做什么。";
            }
            if (goalField && typeof goalField.focus === "function") goalField.focus();
            return;
          }
          if (target.getAttribute("aria-busy") === "true") return;
          if (!panelCtx || typeof panelCtx.uiWorkspace.startSession !== "function") {
            showStartError(root, "当前界面不支持从插件里新开会话。");
            return;
          }
          target.setAttribute("aria-busy", "true");
          try {
            const options = { agentPreset: "company-lead" };
            if (isGoal) {
              options.prompt = goal;
              options.whenDraftExists = "replace";
            }
            await panelCtx.uiWorkspace.startSession(undefined, options);
          } catch (error) {
            showStartError(root, error);
          } finally {
            target.removeAttribute("aria-busy");
          }
        };

        const onKeyDown = (event) => {
          if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return;
          const target = event.target;
          if (!target || !target.hasAttribute || !target.hasAttribute("data-ac-goal")) return;
          event.preventDefault();
          const submit = root.querySelector("[data-ac-goal-submit]");
          if (submit && typeof submit.click === "function") submit.click();
        };

        const goalField = root.querySelector("[data-ac-goal]");
        if (goalField && typeof goalField.focus === "function") {
          goalField.focus({ preventScroll: false });
        }

        root.addEventListener("click", onClick);
        root.addEventListener("keydown", onKeyDown);
        return () => {
          root.removeEventListener("click", onClick);
          root.removeEventListener("keydown", onKeyDown);
        };
      }, []);

      return h("div", {
        className: "ac-root",
        ref: hostRef,
        "data-agent-company": "true",
        dangerouslySetInnerHTML: { __html: STYLED_HTML },
      });
    }

    return {
      inject: ["slots", "uiWorkspace", "layout"],
      apply(ctx) {
        panelCtx = ctx;
        ctx.slots.inject("sidebar.panellist", () =>
          ctx.slots.register(
            { name: "sidebar.panellist", id: PANEL_ID, order: 4, label: "Agent 团队" },
            TeamIcon,
          ),
        );
        ctx.slots.inject("main", () =>
          ctx.slots.register({ name: "main", key: PANEL_ID }, AgentCompanyPanel),
        );
        ctx.slots.inject("conversation.session.header.utilities", () =>
          ctx.slots.register(
            { name: "conversation.session.header.utilities", id: "agent-company-team", order: 0 },
            TeamHeaderIndicator,
          ),
        );
        ctx.slots.inject("plugins.bundle.config", () =>
          ctx.slots.register(
            { name: "plugins.bundle.config", key: BUNDLE_NAME },
            AgentCompanyPluginPage,
          ),
        );
        ctx.slots.inject("plugins.detail.actions", () =>
          ctx.slots.register(
            { name: "plugins.detail.actions", id: "agent-company-enter", order: 0 },
            AgentCompanyDetailAction,
          ),
        );
      },
    };
  },
});
