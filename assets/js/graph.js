(function () {
  var box = document.getElementById("graph-box");
  if (!box) return;
  var root = document.documentElement;
  var cur = box.getAttribute("data-current");

  fetch(box.getAttribute("data-src"))
    .then(function (r) { return r.json(); })
    .then(init)
    .catch(function () { box.style.display = "none"; });

  function init(list) {
    var byId = {}, nodes = [], edges = [];
    list.forEach(function (p) {
      var n = { id: p.u, href: p.h, title: p.t, x: 0, y: 0, vx: 0, vy: 0, deg: 0, depth: 0, fixed: false };
      byId[p.u] = n; nodes.push(n);
    });
    nodes.forEach(function (n) {
      if (n.id === "/") return;
      var u = n.id;
      for (;;) {
        u = u.replace(/[^\/]+\/$/, "");
        if (byId[u]) { n.parent = byId[u]; break; }
        if (u === "/" || u === "") break;
      }
      if (n.parent) { edges.push([n.parent, n]); n.parent.deg++; n.deg++; }
    });
    nodes.forEach(function (n) {
      var d = 0, p = n.parent;
      while (p) { d++; p = p.parent; }
      n.depth = d;
      n.section = n.id.split("/")[1] || "";
    });
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    nodes.forEach(function (n) {
      var a = rnd() * 6.2832, r = 30 + n.depth * 45 + rnd() * 20;
      n.x = Math.cos(a) * r; n.y = Math.sin(a) * r;
    });
    var cn = byId[cur] || null;

    var alpha = 1;
    function tick() {
      var i, j, a, b, dx, dy, d2, f, d;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; d2 = dx * dx + dy * dy + 0.1;
          if (d2 < 22500) {
            f = 700 * alpha / d2; dx *= f; dy *= f;
            a.vx += dx; a.vy += dy; b.vx -= dx; b.vy -= dy;
          }
        }
      }
      edges.forEach(function (e) {
        a = e[0]; b = e[1]; dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy) + 0.01;
        f = (d - 26) * 0.05 * alpha / d; dx *= f; dy *= f;
        a.vx += dx; a.vy += dy; b.vx -= dx; b.vy -= dy;
      });
      nodes.forEach(function (n) {
        n.vx -= n.x * 0.004 * alpha; n.vy -= n.y * 0.004 * alpha;
        if (n.fixed) { n.vx = 0; n.vy = 0; return; }
        n.vx *= 0.6; n.vy *= 0.6; n.x += n.vx; n.y += n.vy;
      });
      alpha *= 0.985;
    }
    for (var k = 0; k < 300; k++) tick();
    alpha = 0.02;

    function palette() {
      var dark = root.getAttribute("data-theme") === "dark";
      return dark
        ? { academics: "#FF5252", hobbies: "#F2B66B", root: "#FFFFFF", other: "#9A9A9A", edge: "rgba(255,255,255,0.18)", text: "#EDEBEB", ring: "#FF2A2A", bg: "#0A0A0B" }
        : { academics: "#1565D8", hobbies: "#1FAE6B", root: "#0F2740", other: "#7A8FA6", edge: "rgba(15,39,64,0.2)", text: "#0F2740", ring: "#E0A100", bg: "#F5F9FD" };
    }
    function colour(n, p) {
      if (n.id === "/") return p.root;
      return n.section === "academics" ? p.academics : n.section === "hobbies" ? p.hobbies : p.other;
    }
    function radius(n) { return n.id === "/" ? 6 : 2.2 + Math.min(n.deg, 10) * 0.35; }

    function View(canvas, big) {
      this.c = canvas; this.big = big; this.s = 1; this.ox = 0; this.oy = 0; this.hover = null;
      this.fitted = false;
    }
    View.prototype.size = function () {
      var r = this.c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      this.w = r.width; this.h = r.height;
      this.c.width = Math.max(1, Math.round(r.width * dpr)); this.c.height = Math.max(1, Math.round(r.height * dpr));
      this.dpr = dpr;
      if (!r.width || !r.height) { this.fitted = false; return; }
      if (!this.fitted) this.fit();
    };
    View.prototype.fit = function () {
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      nodes.forEach(function (n) { x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); y0 = Math.min(y0, n.y); y1 = Math.max(y1, n.y); });
      var bw = x1 - x0 + 20, bh = y1 - y0 + 20;
      this.s = Math.min(this.w / bw, this.h / bh) * 0.95;
      this.ox = this.w / 2 - ((x0 + x1) / 2) * this.s;
      this.oy = this.h / 2 - ((y0 + y1) / 2) * this.s;
      this.fitted = true;
    };
    View.prototype.toScreen = function (n) { return [n.x * this.s + this.ox, n.y * this.s + this.oy]; };
    View.prototype.at = function (px, py) {
      var best = null, bd = 1e9, me = this;
      nodes.forEach(function (n) {
        var p = me.toScreen(n), dx = p[0] - px, dy = p[1] - py, d = Math.sqrt(dx * dx + dy * dy);
        var lim = radius(n) * Math.min(me.s, 3) + (me.big ? 6 : 4);
        if (d < lim && d < bd) { bd = d; best = n; }
      });
      return best;
    };
    View.prototype.draw = function () {
      if (!this.w) return;
      var ctx = this.c.getContext("2d"), p = palette(), me = this, hov = this.hover;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.w, this.h);
      var near = {};
      if (hov) { near[hov.id] = 1; edges.forEach(function (e) { if (e[0] === hov) near[e[1].id] = 1; if (e[1] === hov) near[e[0].id] = 1; }); }
      ctx.lineWidth = 1; ctx.strokeStyle = p.edge; ctx.beginPath();
      edges.forEach(function (e) {
        var a = me.toScreen(e[0]), b = me.toScreen(e[1]);
        ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
      });
      ctx.stroke();
      if (hov) {
        ctx.strokeStyle = p.ring; ctx.lineWidth = 1.5; ctx.beginPath();
        edges.forEach(function (e) {
          if (e[0] === hov || e[1] === hov) { var a = me.toScreen(e[0]), b = me.toScreen(e[1]); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
        });
        ctx.stroke();
      }
      nodes.forEach(function (n) {
        var q = me.toScreen(n), r = radius(n) * Math.min(me.s, me.big ? 3 : 1.6);
        r = Math.max(r, 1.6);
        ctx.fillStyle = colour(n, p);
        ctx.globalAlpha = hov && !near[n.id] ? 0.3 : 1;
        ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (cn) {
        var c = this.toScreen(cn);
        ctx.strokeStyle = p.ring; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(c[0], c[1], Math.max(radius(cn) * Math.min(this.s, 3), 2) + 3, 0, 6.2832); ctx.stroke();
      }
      ctx.font = (this.big ? "12px" : "11px") + " 'Bricolage Grotesque', Arial, sans-serif";
      ctx.textBaseline = "middle";
      var labelAll = this.big && this.s > 2.2;
      nodes.forEach(function (n) {
        var show = n === hov || n === cn && !me.big || near[n.id] || (me.big && (n.depth <= 1 || labelAll || n === cn));
        if (!show) return;
        var q = me.toScreen(n), r = Math.max(radius(n) * Math.min(me.s, 3), 2);
        ctx.fillStyle = p.text; ctx.textAlign = "left";
        var tx = q[0] + r + 4, tw = ctx.measureText(n.title).width;
        if (tx + tw > me.w - 2) { ctx.textAlign = "right"; tx = q[0] - r - 4; }
        if (ctx.textAlign === "right" && tx - tw < 2) { ctx.textAlign = "left"; tx = 2; }
        else if (ctx.textAlign === "left" && tx + tw > me.w - 2) tx = me.w - 2 - tw;
        ctx.fillText(n.title, tx, q[1]);
      });
    };

    var mini = new View(box.querySelector("canvas"), false);
    var views = [mini];
    function frame() {
      if (alpha > 0.005) tick();
      views.forEach(function (v) { v.draw(); });
      if (alpha > 0.005 || dirty) { dirty = false; requestAnimationFrame(frame); } else running = false;
    }
    var running = false, dirty = false;
    function kick() { dirty = true; if (!running) { running = true; requestAnimationFrame(frame); } }

    function attach(v) {
      var c = v.c, down = null, moved = 0, dragNode = null, last = null;
      function pos(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      c.addEventListener("pointermove", function (e) {
        var p = pos(e);
        if (down) {
          moved += Math.abs(e.movementX) + Math.abs(e.movementY);
          if (dragNode && v.big) {
            dragNode.x = (p[0] - v.ox) / v.s; dragNode.y = (p[1] - v.oy) / v.s; alpha = Math.max(alpha, 0.15);
          } else if (v.big) { v.ox += e.movementX; v.oy += e.movementY; }
          kick(); return;
        }
        var h = v.at(p[0], p[1]);
        if (h !== v.hover) { v.hover = h; c.style.cursor = h ? "pointer" : (v.big ? "grab" : "default"); kick(); }
      });
      c.addEventListener("pointerdown", function (e) {
        var p = pos(e); down = true; moved = 0; dragNode = v.at(p[0], p[1]);
        if (dragNode && v.big) dragNode.fixed = true;
        c.setPointerCapture(e.pointerId);
      });
      c.addEventListener("pointerup", function (e) {
        var p = pos(e), n = v.at(p[0], p[1]);
        if (dragNode) dragNode.fixed = false;
        if (moved < 5 && n) window.location.href = n.href;
        down = null; dragNode = null;
      });
      c.addEventListener("pointerleave", function () { if (!down) { v.hover = null; kick(); } });
      if (v.big) {
        c.addEventListener("wheel", function (e) {
          e.preventDefault();
          var p = pos(e), k = Math.exp(-e.deltaY * 0.0012), ns = Math.max(0.3, Math.min(12, v.s * k));
          v.ox = p[0] - (p[0] - v.ox) * (ns / v.s); v.oy = p[1] - (p[1] - v.oy) * (ns / v.s); v.s = ns; kick();
        }, { passive: false });
      }
    }
    attach(mini);
    function resizeMini() { mini.size(); kick(); }
    if (window.ResizeObserver) new ResizeObserver(resizeMini).observe(box); else window.addEventListener("resize", resizeMini);
    resizeMini();
    new MutationObserver(kick).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    var overlay = null, bigView = null;
    function openBig() {
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = "graph-overlay";
        overlay.innerHTML = '<canvas></canvas><button type="button" class="graph-close" aria-label="Close the graph">Close</button>' +
          '<p class="graph-hint"><span><i class="k1"></i> Academics</span><span><i class="k2"></i> Hobbies</span> · Drag the background to pan, scroll to zoom, drag a node to move it, click to open a page.</p>';
        document.body.appendChild(overlay);
        bigView = new View(overlay.querySelector("canvas"), true);
        views.push(bigView); attach(bigView);
        overlay.querySelector(".graph-close").addEventListener("click", closeBig);
        window.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBig(); });
        window.addEventListener("resize", function () { if (overlay.style.display !== "none") { bigView.fitted = false; bigView.size(); kick(); } });
      }
      overlay.style.display = "block";
      bigView.fitted = false; bigView.size(); alpha = Math.max(alpha, 0.05); kick();
    }
    function closeBig() { if (overlay) overlay.style.display = "none"; }
    box.querySelector(".graph-expand").addEventListener("click", openBig);
  }
})();
