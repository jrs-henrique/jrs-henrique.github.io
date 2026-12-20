(function () {
  var side = document.querySelector(".side");
  if (!side) return;
  var root = document.documentElement;
  var folders = side.querySelectorAll("details");
  var state = {};
  try { state = JSON.parse(localStorage.getItem("nav-state")) || {}; } catch (e) {}

  function id(d) { return d.querySelector("summary a").getAttribute("href"); }
  function save() {
    try { localStorage.setItem("nav-state", JSON.stringify(state)); } catch (e) {}
  }

  folders.forEach(function (d) {
    if (state[id(d)] !== undefined) d.open = state[id(d)];
    d.addEventListener("toggle", function () {
      state[id(d)] = d.open;
      save();
    });
    d.querySelector("summary a").addEventListener("click", function () {
      state[id(d)] = true;
      save();
    });
  });

  try { side.scrollTop = parseInt(localStorage.getItem("nav-scroll"), 10) || 0; } catch (e) {}
  side.addEventListener("scroll", function () {
    try { localStorage.setItem("nav-scroll", side.scrollTop); } catch (e) {}
  });

  var handle = document.querySelector(".resizer");
  if (!handle) return;
  try {
    var width = parseInt(localStorage.getItem("nav-width"), 10);
    if (width) root.style.setProperty("--side-w", width + "px");
  } catch (e) {}

  handle.addEventListener("pointerdown", function (e) {
    handle.setPointerCapture(e.pointerId);
    root.classList.add("resizing");
  });
  handle.addEventListener("pointermove", function (e) {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    var w = Math.min(Math.max(e.clientX, 180), 560);
    root.style.setProperty("--side-w", w + "px");
  });
  handle.addEventListener("pointerup", function () {
    root.classList.remove("resizing");
    try { localStorage.setItem("nav-width", Math.round(side.getBoundingClientRect().width)); } catch (e) {}
  });
  handle.addEventListener("dblclick", function () {
    root.style.removeProperty("--side-w");
    try { localStorage.removeItem("nav-width"); } catch (e) {}
  });
})();
