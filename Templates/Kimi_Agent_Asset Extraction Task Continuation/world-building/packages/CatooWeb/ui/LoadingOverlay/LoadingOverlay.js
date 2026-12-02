/**
 * LoadingOverlay — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/LoadingOverlay.js
function createLoadingOverlay(params = {}) {
  const title = params.title ?? "\u4E16\u754C";
  const stage = params.stage ?? "\u6B63\u5728\u542F\u52A8\u2026";
  const progress = params.progress ?? 0;
  const error = params.error ?? "";
  const root = document.createElement("div");
  root.className = "loading-overlay-asset";
  root.innerHTML = `<style>
  .loading-overlay-asset{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:16px;background:#05131c;color:#cfe6f0;font-family:ui-monospace,"SF Mono",Menlo,monospace;transition:opacity .5s ease;opacity:1}
  .loading-overlay-asset.done{opacity:0;pointer-events:none}.loading-overlay-asset h1{font-size:15px;font-weight:600;letter-spacing:.34em;color:#d9ecf4;margin:0}
  .loading-overlay-asset .stage{font-size:11px;color:#7ea6ba;letter-spacing:.04em;min-height:14px;text-align:center}.loading-overlay-asset .bar{position:relative;width:min(260px,70vw);height:2px;background:rgba(160,200,220,.16);overflow:hidden}
  .loading-overlay-asset .bar i{display:block;height:100%;width:0;background:#7fc0e2;transition:width .28s ease}.loading-overlay-asset .bar::after{content:'';position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,rgba(127,192,226,.85),transparent);animation:loading-asset-sweep 1.25s ease-in-out infinite;will-change:transform}
  .loading-overlay-asset .error{display:none;max-width:640px;font-size:12px;line-height:1.8;color:#8fb4c6}.loading-overlay-asset.failed .error{display:block}
  @keyframes loading-asset-sweep{from{transform:translateX(-110%)}to{transform:translateX(360%)}}@media(prefers-reduced-motion:reduce){.loading-overlay-asset .bar::after{animation:none}}
  </style><h1></h1><div class="stage"></div><div class="bar"><i></i></div><div class="error"></div>`;
  root.querySelector("h1").textContent = title;
  root.setProgress = (value, label) => {
    root.querySelector(".bar i").style.width = `${Math.max(0, Math.min(1, value)) * 100}%`;
    if (label !== void 0) root.querySelector(".stage").textContent = label;
  };
  root.done = () => root.classList.add("done");
  root.fail = (message) => {
    root.classList.add("failed");
    root.querySelector(".error").textContent = message;
  };
  root.setProgress(progress, stage);
  if (error) root.fail(error);
  return root;
}
export {
  createLoadingOverlay
};
