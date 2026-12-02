/**
 * SceneHubCards — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/SceneHubCards.js
function createSceneHubCards(params = {}) {
  const title = params.title ?? "\u4E16\u754C\u6784\u5EFA \u2014\u2014 \u573A\u666F";
  const cards = params.cards ?? [
    { title: "\u4E16\u754C", tag: "\u6D77\u6D0B + \u9646\u5730 + \u5929\u7A7A \xB7 \u7EC4\u5408\u573A\u666F", text: "\u5B8C\u6574\u7684\u4E16\u754C\uFF1A\u663C\u591C\u5927\u6C14\u5E38\u5F00\uFF0CFFT \u6D77\u6D0B\u4E0E\u5927\u9646\u2014\u2014\u4FB5\u8680\u5C71\u5CE6\u3001\u8349\u7538\u3001\u6D77\u6EE9\u3001\u68D5\u6988\u6797\u2014\u2014\u662F\u53EF\u968F\u610F\u7EC4\u5408\u6216\u5355\u72EC\u67E5\u770B\u7684\u56FE\u5C42\u3002\u6CBF\u7740\u6D77\u5CB8\u884C\u8D70\uFF0C\u770B\u592A\u9633\u6C89\u5165\u6D77\u5E73\u9762\u3002", href: "./index.html" },
    { title: "\u6D77\u6D0B", tag: "\u9891\u8C31 FFT \xB7 3 \u7EA7\u8054 \xB7 GPU \u8BA1\u7B97", text: "\u9006 FFT \u6C34\u9762\uFF1A1 \u516C\u91CC\u6D77\u57DF\u4E0A\uFF0CJONSWAP + TMA \u98CE\u6D6A\u53E0\u52A0 280 \u7C73\u6D8C\u6D6A\u2014\u2014\u8DB3\u591F\u957F\u51FA\u771F\u5B9E\u7684\u6CE2\u7FA4\u2014\u2014GPU \u4E0A\u7684 Stockham \u8776\u5F62\u53D8\u6362\u3001\u5E26\u6301\u4E45\u6CE1\u6CAB\u7684\u96C5\u53EF\u6BD4\u767D\u6D6A\u3001Beer\u2013Lambert \u6DF1\u5EA6\u6C34\u8272\u4E0E\u6B21\u8868\u9762\u6563\u5C04\u3002\u9996\u5E27\u4E4B\u524D\u5148\u8FC7 FFT \u6B63\u786E\u6027\u6821\u9A8C\u95E8\u3002", href: "./ocean/index.html" },
    { title: "\u8349\u5730", tag: "1,048,576 \u7247\u8349\u53F6 \xB7 \u95F4\u63A5\u7ED8\u5236", text: "GPU \u9A71\u52A8\u7684\u8349\u539F\uFF1A\u4E24\u6B21\u8BA1\u7B97\u5206\u53D1\u5B8C\u6210\u5254\u9664\u3001\u7A00\u758F\u3001\u8E29\u8E0F\u4E0E\u98CE\u5439\uFF0C\u628A\u4E00\u767E\u4E07\u7247\u751F\u6210\u7684\u8349\u53F6\u6C47\u6210\u4E09\u8DEF\u95F4\u63A5 LOD \u7ED8\u5236\u2014\u2014CPU \u81EA\u59CB\u81F3\u7EC8\u4E0D\u77E5\u9053\u6570\u91CF\u3002\u8D70\u8FDB\u53BB\uFF0C\u8349\u4F1A\u5F2F\u4E0B\uFF0C\u4E5F\u4F1A\u91CD\u65B0\u7ACB\u8D77\u3002", href: "./grass/index.html" },
    { title: "\u5929\u7A7A", tag: "\u663C\u591C \xB7 \u592A\u9633 \xB7 \u6708\u4EAE \xB7 \u661F\u7A7A", text: "\u955C\u9762\u6E56\u4E4B\u4E0A\uFF0C\u5149\u7EBF\u6B65\u8FDB\u7684 Rayleigh+Mie \u5927\u6C14\u3002\u7528\u4E00\u4E2A\u65F6\u95F4\u6ED1\u6746\u62D6\u8FC7\u6574\u4E2A\u663C\u591C\u5FAA\u73AF\u2014\u2014\u6708\u4EAE\u662F\u4E00\u9897\u88AB\u771F\u5B9E\u592A\u9633\u7167\u4EAE\u7684\u7403\u4F53\uFF0C\u5B83\u7684\u76F8\u4F4D\u4E0E\u6668\u660F\u7EBF\u662F\u51E0\u4F55\uFF0C\u4E0D\u662F\u753B\u4E0A\u53BB\u7684\u3002", href: "./sky/index.html" },
    { title: "\u672A\u5B8C\u5F85\u7EED\u2026", tag: "\u4E91 \xB7 \u6CB3\u6D41 \xB7 \u5C71\u8109", text: "\u66F4\u591A\u573A\u666F\u4F1A\u4EE5\u540C\u6837\u65B9\u5F0F\u5230\u6765\uFF1A\u5404\u81EA\u4E00\u4E2A\u76EE\u5F55\uFF0C\u7136\u540E\u6C47\u5165\u4E16\u754C\u3002", soon: true }
  ];
  const root = document.createElement("section");
  root.className = "scene-hub-asset";
  root.innerHTML = '<style>.scene-hub-asset{color:#d7e3e8;font-family:ui-monospace,"SF Mono",Menlo,monospace;padding:24px;max-width:920px;margin:auto}.scene-hub-asset *{box-sizing:border-box}.scene-hub-asset header{margin-bottom:40px}.scene-hub-asset h1{font-size:20px;letter-spacing:.22em;text-transform:uppercase;font-weight:600;margin:0}.scene-hub-asset header p{margin-top:8px;font-size:12px;color:#7d97a3;line-height:1.7;max-width:560px}.scene-hub-asset .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),280px));gap:16px}.scene-hub-asset .card{display:block;text-decoration:none;color:inherit;border:1px solid #1c2b33;border-radius:10px;padding:20px 22px;background:linear-gradient(160deg,#0b1319,#080d11);transition:border-color .15s,transform .15s}.scene-hub-asset a.card:hover{border-color:#3d6478;transform:translateY(-2px)}.scene-hub-asset h2{font-size:14px;letter-spacing:.1em;text-transform:uppercase;margin:0}.scene-hub-asset .tag{font-size:10px;color:#6fb3d2;letter-spacing:.08em;margin-top:4px}.scene-hub-asset .card p{margin-top:10px;font-size:11.5px;line-height:1.75;color:#8aa4b0}.scene-hub-asset .card.soon{opacity:.45;pointer-events:none}.scene-hub-asset .note{margin-top:36px;font-size:11px;color:#5d7480;line-height:1.8}.scene-hub-asset .note code{color:#9fc3d4}</style><header><h1></h1><p>\u4EE5\u771F\u5B9E GPU \u6280\u672F\u5448\u73B0\u7684\u81EA\u7136\u573A\u666F \u2014\u2014 Three.js WebGPURenderer + TSL\uFF0C\u8BA1\u7B97\u9A71\u52A8\uFF0C\u65E0\u9700\u6784\u5EFA\u6B65\u9AA4\u3002\u6BCF\u4E2A\u573A\u666F\u90FD\u662F\u72EC\u7ACB\u76EE\u5F55\uFF0C\u9644\u6709\u81EA\u5DF1\u7684 README\uFF0C\u5199\u660E\u7B97\u6CD5\u4E0E\u5B9E\u6D4B\u5E27\u8017\u65F6\u3002\u7EC4\u5408\u540E\u7684\u5B8C\u6574\u4E16\u754C\u5728<a href="./index.html" style="color:#a8d6ea">\u4E3B\u9875\u9762</a>\u3002</p></header><div class="grid"></div><p class="note">\u9700\u8981\u652F\u6301 WebGPU \u7684\u6D4F\u89C8\u5668\uFF08Chrome / Edge 113+\u3001Safari 18+\uFF09\u3002\u5C06\u6B64\u76EE\u5F55\u4F5C\u4E3A\u9759\u6001\u7AD9\u70B9\u6258\u7BA1\u2014\u2014\u4F8B\u5982 <code>python3 -m http.server 8093</code>\u2014\u2014\u7136\u540E\u6253\u5F00\u5404\u573A\u666F\u9875\u9762\u3002</p>';
  root.querySelector("h1").textContent = title;
  const grid = root.querySelector(".grid");
  for (const card of cards) {
    const a = document.createElement(card.soon ? "div" : "a");
    a.className = "card" + (card.soon ? " soon" : "");
    if (card.href) a.href = card.href;
    const h = document.createElement("h2");
    h.textContent = card.title;
    const tag = document.createElement("div");
    tag.className = "tag";
    tag.textContent = card.tag;
    const p = document.createElement("p");
    p.textContent = card.text;
    a.append(h, tag, p);
    grid.append(a);
  }
  return root;
}
export {
  createSceneHubCards
};
