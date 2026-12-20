(function () {
  var root = document.documentElement;
  var saber = function (color, glow) {
    return '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">' +
      '<line x1="12" y1="20" x2="27" y2="5" stroke="' + glow + '" stroke-width="6" stroke-linecap="round" opacity=".35"/>' +
      '<line x1="12" y1="20" x2="27" y2="5" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="12" y1="20" x2="27" y2="5" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".9"/>' +
      '<rect x="3" y="19" width="12" height="5" rx="1.5" transform="rotate(-45 9 21.5)" fill="#8a929c"/>' +
      '<rect x="5.5" y="21.5" width="2.2" height="5" rx="1" transform="rotate(-45 6.6 24)" fill="#3a3f46"/>' +
      '</svg>';
  }
  var btn = document.createElement("button");
  btn.className = "theme-toggle";
  btn.type = "button";
  function render() {
    var dark = root.getAttribute("data-theme") === "dark";
    btn.innerHTML = (dark ? saber("#ff2a2a", "#ff0000") : saber("#3ba0ff", "#0080ff")) +
      '<span>' + (dark ? "Dark side" : "Light side") + '</span>';
    var t = dark ? "Switch to the light side" : "Switch to the dark side";
    btn.title = t;
    btn.setAttribute("aria-label", t);
  }
  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    render();
  });
  render();
  document.body.appendChild(btn);
})();
