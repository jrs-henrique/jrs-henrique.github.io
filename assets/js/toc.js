document.addEventListener("DOMContentLoaded", function () {
  var box = document.querySelector(".toc");
  var art = document.querySelector(".article");
  if (!box || !art) return;
  var heads = art.querySelectorAll("h2[id]");
  if (heads.length < 3) { box.remove(); return; }
  var html = "<p>On this page</p><ol>";
  heads.forEach(function (h) {
    html += '<li><a href="#' + h.id + '">' + h.textContent + "</a></li>";
  });
  box.innerHTML = html + "</ol>";
  var links = box.querySelectorAll("a");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
      }
    });
  }, { rootMargin: "0px 0px -70% 0px" });
  heads.forEach(function (h) { io.observe(h); });
});
