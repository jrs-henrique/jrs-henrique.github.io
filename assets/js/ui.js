(function () {
  var script = document.currentScript || document.querySelector("script[data-search]");
  var src = script && script.getAttribute("data-search");
  var body = document.body;

  var menu = document.querySelector(".tb-menu");
  if (menu) {
    menu.addEventListener("click", function () {
      var open = body.classList.toggle("menu-open");
      menu.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", function (e) {
      if (body.classList.contains("menu-open") && !e.target.closest(".side") && !e.target.closest(".tb-menu")) {
        body.classList.remove("menu-open");
      }
    });
  }

  var data = null, box, input, list, hits = [], sel = 0;

  function build() {
    box = document.createElement("div");
    box.className = "sr";
    box.innerHTML = '<div class="sr-box" role="dialog" aria-label="Search"><input type="search" placeholder="Search pages, books, courses..." autocomplete="off"><ul class="sr-list"></ul><div class="sr-hint"><kbd>\u2191</kbd> <kbd>\u2193</kbd> to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close</div></div>';
    document.body.appendChild(box);
    input = box.querySelector("input");
    list = box.querySelector("ul");
    box.addEventListener("mousedown", function (e) { if (e.target === box) close(); });
    input.addEventListener("input", run);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { move(1); e.preventDefault(); }
      else if (e.key === "ArrowUp") { move(-1); e.preventDefault(); }
      else if (e.key === "Enter" && hits[sel]) { location.href = hits[sel].u; }
    });
  }

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

  function load(cb) {
    if (data) return cb();
    fetch(src).then(function (r) { return r.json(); }).then(function (j) {
      data = j.map(function (p) { p.nt = norm(p.t); p.nd = norm(p.d); p.nx = norm(p.x); return p; });
      cb();
    });
  }

  function mark(text, words) {
    var out = esc(text);
    words.forEach(function (w) {
      if (w.length < 2) return;
      out = out.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    });
    return out;
  }

  function run() {
    var q = norm(input.value.trim());
    var words = q.split(/\s+/).filter(Boolean);
    hits = [];
    if (words.length) {
      data.forEach(function (p) {
        var score = 0;
        for (var i = 0; i < words.length; i++) {
          var w = words[i], s = 0;
          if (p.nt.indexOf(w) === 0) s += 12;
          else if (p.nt.indexOf(w) > -1) s += 8;
          if (p.nd.indexOf(w) > -1) s += 3;
          if (p.nx.indexOf(w) > -1) s += 1;
          if (!s) { score = 0; break; }
          score += s;
        }
        if (score) { p.score = score; hits.push(p); }
      });
      hits.sort(function (a, b) { return b.score - a.score; });
      hits = hits.slice(0, 12);
    }
    sel = 0;
    if (!words.length) { list.innerHTML = ""; return; }
    if (!hits.length) { list.innerHTML = '<li class="sr-empty">Nothing found.</li>'; return; }
    list.innerHTML = hits.map(function (p, i) {
      var snip = p.d;
      var at = p.nx.indexOf(words[0]);
      if (!snip || (at > -1 && p.nt.indexOf(words[0]) < 0 && p.nd.indexOf(words[0]) < 0)) {
        var from = Math.max(at - 40, 0);
        snip = (at > -1 ? p.x.substr(from, 130) : p.x.substr(0, 130));
      }
      return '<li' + (i ? "" : ' class="on"') + '><a href="' + p.u + '"><b>' + mark(p.t, words) + "</b><small>" + mark(snip, words) + "</small></a></li>";
    }).join("");
  }

  function move(d) {
    var items = list.querySelectorAll("li");
    if (!hits.length) return;
    items[sel].classList.remove("on");
    sel = (sel + d + hits.length) % hits.length;
    items[sel].classList.add("on");
    items[sel].scrollIntoView({ block: "nearest" });
  }

  function open() {
    if (!box) build();
    load(function () {
      box.classList.add("open");
      input.value = "";
      list.innerHTML = "";
      input.focus();
    });
  }
  function close() { if (box) box.classList.remove("open"); }

  var btn = document.querySelector(".tb-search");
  if (btn) btn.addEventListener("click", open);

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
    else if (e.key === "Escape") { close(); body.classList.remove("menu-open"); }
    else if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.key === "/") { e.preventDefault(); open(); }
      else if (e.key === "g") { var g = document.querySelector(".graph-expand"); if (g) g.click(); }
    }
  });
})();
