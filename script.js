document.getElementById("year").textContent = new Date().getFullYear();

(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;
  var label = btn.querySelector(".theme-label");
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function current() {
    return root.dataset.theme || (systemDark.matches ? "dark" : "light");
  }
  function render() {
    var dark = current() === "dark";
    label.textContent = dark ? "LIGHT" : "DARK";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    render();
  });
  // Follow the system until the visitor makes a choice of their own.
  systemDark.addEventListener("change", function () { if (!root.dataset.theme) render(); });
  render();
})();
