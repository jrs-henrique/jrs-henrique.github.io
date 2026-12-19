document.addEventListener("DOMContentLoaded", function () {
  if (typeof katex === "undefined") return;
  document.querySelectorAll('script[type^="math/tex"]').forEach(function (el) {
    var display = el.type.indexOf("display") > -1;
    var out = document.createElement(display ? "div" : "span");
    katex.render(el.textContent, out, { displayMode: display, throwOnError: false });
    el.replaceWith(out);
  });
  if (typeof renderMathInElement === "undefined") return;
  renderMathInElement(document.querySelector(".main"), {
    delimiters: [
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false
  });
});
