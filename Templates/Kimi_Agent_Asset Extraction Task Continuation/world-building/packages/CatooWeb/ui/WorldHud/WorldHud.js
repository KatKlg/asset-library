/**
 * WorldHud — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/WorldHud.js
function createWorldHud(params = {}) {
  const title = params.title ?? "\u4E16\u754C";
  const subtitle = params.subtitle ?? "\u6D77\u6D0B \xB7 \u9646\u5730 \xB7 \u663C\u591C\u5929\u7A7A";
  const status = params.status ?? "\u542F\u52A8\u4E2D\u2026";
  const prompt = params.prompt ?? "";
  const showPrompt = params.showPrompt ?? false;
  const root = document.createElement("div");
  root.className = "world-hud-asset";
  root.innerHTML = `<style>
  .world-hud-asset{position:absolute;inset:0;pointer-events:none;font-family:ui-monospace,"SF Mono",Menlo,monospace;color:#d9ecf4}
  .world-hud-asset *{box-sizing:border-box}.world-hud-asset .title{position:absolute;left:14px;top:12px;text-shadow:0 1px 4px rgba(0,0,0,.6)}
  .world-hud-asset h1{font-size:14px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;margin:0}.world-hud-asset .subtitle{font-size:11px;color:#86aabb;margin-top:3px}
  .world-hud-asset .hud{position:absolute;left:14px;bottom:12px;font-size:11px;line-height:1.7;color:#9fc3d4;text-shadow:0 1px 3px rgba(0,0,0,.7);white-space:nowrap}
  .world-hud-asset .prompt{position:absolute;left:50%;bottom:76px;transform:translateX(-50%) translateY(6px);padding:6px 14px;border-radius:4px;background:rgba(4,14,20,.58);border:1px solid rgba(159,195,212,.22);font-size:12px;letter-spacing:.04em;color:#d9ecf4;opacity:0;transition:opacity .16s ease,transform .16s ease}
  .world-hud-asset .prompt.on{opacity:1;transform:translateX(-50%) translateY(0)}</style>
  <div class="title"><h1></h1><div class="subtitle"></div></div><div class="hud"></div><div class="prompt"></div>`;
  root.querySelector("h1").textContent = title;
  root.querySelector(".subtitle").textContent = subtitle;
  root.querySelector(".hud").textContent = status;
  const promptEl = root.querySelector(".prompt");
  promptEl.textContent = prompt;
  promptEl.classList.toggle("on", showPrompt);
  root.setStatus = (value) => {
    root.querySelector(".hud").textContent = value;
  };
  root.setPrompt = (value, visible = true) => {
    promptEl.textContent = value;
    promptEl.classList.toggle("on", visible);
  };
  return root;
}
export {
  createWorldHud
};
