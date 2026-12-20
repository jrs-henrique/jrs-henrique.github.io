(function () {
  var root = document.documentElement;
  var btn = document.createElement("button");
  btn.className = "theme-toggle";
  btn.type = "button";
  function label() {
    var dark = root.getAttribute("data-theme") === "dark";
    btn.textContent = dark ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  label();
  document.body.appendChild(btn);
})();
