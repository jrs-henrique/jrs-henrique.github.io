(function () {
  var key = "nav-open";
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
  var folders = document.querySelectorAll(".side details");
  folders.forEach(function (d) {
    if (saved.indexOf(d.querySelector("summary a").getAttribute("href")) > -1) d.open = true;
  });
  function save() {
    var open = [];
    folders.forEach(function (d) {
      if (d.open) open.push(d.querySelector("summary a").getAttribute("href"));
    });
    try { localStorage.setItem(key, JSON.stringify(open)); } catch (e) {}
  }
  folders.forEach(function (d) { d.addEventListener("toggle", save); });
})();