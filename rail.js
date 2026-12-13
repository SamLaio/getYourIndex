(async () => {
  const { railHome, railPosition } = await browser.storage.local.get(["railHome", "railPosition"]);
  const historyPage = location.href === browser.runtime.getURL("history.html");
  if (!railHome || (!historyPage && location.href !== railHome)) return;
  globalThis.getYourIndexRail?.remove();
  const host = document.createElement("div");
  globalThis.getYourIndexRail = host;
  host.style.cssText = "all:initial!important;position:fixed!important;z-index:2147483647!important";
  const root = host.attachShadow({ mode: "closed" });
  const style = document.createElement("style");
  style.textContent = `
    nav { display:flex; gap:4px; direction:ltr; writing-mode:horizontal-tb }
    .left, .right { flex-direction:column }
    .right, .bottom { align-items:flex-end }
    .left, .top { align-items:flex-start }
    .left button, .right button { writing-mode:vertical-rl }
    .left button { border-radius:0 14px 14px 0 }
    .right button { border-radius:14px 0 0 14px }
    .top button { border-radius:0 0 14px 14px }
    .bottom button { border-radius:14px 14px 0 0 }
    button { letter-spacing:3px; padding-inline:15px; padding-block:10px;
      border:0; color:white; background:#156398;
      font:bold 15px/1.2 system-ui; box-shadow:0 3px 10px #152f4833; cursor:pointer }
    button+button { background:#a33c53 }
    button:disabled, button:hover, button:focus-visible { padding-inline:15px; padding-block:16px; }
    button:disabled { cursor:default; opacity:1; box-shadow:inset 0 0 0 2px #ffffff85,0 3px 10px #152f4833 }
    button:focus-visible { outline:3px solid #f3bb38 }
  `;
  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "快速切換");
  for (const [label, current] of [["首頁", !historyPage], ["歷史", historyPage]]) {
    const button = document.createElement("button");
    button.textContent = label;
    button.disabled = current;
    if (current) button.setAttribute("aria-current", "page");
    button.onclick = (event) => {
      if (!event.isTrusted) return;
      if (historyPage) location.assign(railHome);
      else browser.runtime.sendMessage("open-history");
    };
    nav.append(button);
  }
  function positionRail(value) {
    const edge = ["left", "top", "bottom"].includes(value) ? value : "right";
    const horizontal = edge === "top" || edge === "bottom";
    nav.className = edge;
    host.style.setProperty("inset", "auto", "important");
    host.style.setProperty(edge, "0", "important");
    host.style.setProperty(horizontal ? "left" : "top", horizontal ? "50%" : "30vh", "important");
    host.style.setProperty("transform", horizontal ? "translateX(-50%)" : "none", "important");
    if (historyPage) document.documentElement.dataset.rail = edge;
  }
  positionRail(railPosition);
  root.append(style, nav);
  document.documentElement.append(host);
  function onChange(changes, area) {
    if (area !== "local") return;
    if (changes.railPosition) positionRail(changes.railPosition.newValue);
    if (!changes.railHome || changes.railHome.newValue === railHome) return;
    host.remove();
    browser.storage.onChanged.removeListener(onChange);
  }
  browser.storage.onChanged.addListener(onChange);
})();
