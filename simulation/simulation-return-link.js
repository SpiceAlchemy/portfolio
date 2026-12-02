/* ==================================================================
   Return-to-portfolio link for the Executive Operating Simulation
   ------------------------------------------------------------------
   A single discreet control in the lower-left corner. It adds one
   anchor and a small scoped <style> block — it does not touch the
   simulation's markup, styles, calculations or state.

   Usage, in the simulation's index.html, before </body>:

     <script src="simulation-return-link.js"
             data-portfolio="https://<owner>.github.io/executive-portfolio/"
             defer></script>

   If data-portfolio is absent the script does nothing.
   ================================================================== */
(function () {
  "use strict";

  var script = document.currentScript;
  var url = script ? script.getAttribute("data-portfolio") : "";
  if (!url) return;

  var CSS =
    "#portfolio-return{position:fixed;right:16px;bottom:16px;z-index:2147483000;" +
    "display:inline-flex;align-items:center;gap:9px;padding:10px 14px;" +
    "font:500 10.5px/1 'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;" +
    "letter-spacing:.13em;text-transform:uppercase;text-decoration:none;" +
    "color:#F5F1E8;background:rgba(10,23,48,.88);border:1px solid rgba(245,241,232,.22);" +
    "border-radius:2px;box-shadow:0 10px 24px -14px rgba(10,23,48,.65);" +
    "transition:background .2s,border-color .2s,transform .2s;opacity:.92}" +
    "#portfolio-return:hover,#portfolio-return:focus-visible{background:#2B55E0;" +
    "border-color:#2B55E0;opacity:1;transform:translateY(-1px);outline:none}" +
    "#portfolio-return:focus-visible{box-shadow:0 0 0 3px rgba(43,85,224,.45)}" +
    "#portfolio-return .pr-arrow{font-size:12px;line-height:1}" +
    "@media(max-width:520px){#portfolio-return{right:10px;bottom:10px;width:38px;height:38px;" +
    "padding:0;justify-content:center;border-radius:50%;font-size:13px}" +
    "#portfolio-return .pr-text{display:none}}" +
    "@media print{#portfolio-return{display:none!important}}";

  function mount() {
    if (document.getElementById("portfolio-return")) return;
    if (!document.body) return;

    var style = document.createElement("style");
    style.setAttribute("data-portfolio-return", "");
    style.textContent = CSS;
    document.head.appendChild(style);

    var a = document.createElement("a");
    a.id = "portfolio-return";
    a.href = url;
    a.setAttribute("aria-label", "Return to the executive portfolio");
    a.innerHTML = '<span class="pr-arrow" aria-hidden="true">\u2190</span>' +
      '<span class="pr-text">Executive portfolio</span>';
    document.body.appendChild(a);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
