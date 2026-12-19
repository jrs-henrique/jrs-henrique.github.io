(function () {
  var side = document.querySelector(".side");
  if (!side) return;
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
})();