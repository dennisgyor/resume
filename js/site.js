(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
  }
  btn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); btn.focus(); }
  });

  /* ---------- current section in nav ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) {
      var t = document.querySelector(a.getAttribute("href"));
      if (t) navIO.observe(t);
    });
  }

  /* ---------- open a role when linked to it ---------- */
  function openRole(id) {
    var li = document.getElementById(id);
    var d = li && li.querySelector("details");
    if (d) d.open = true;
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-open]"), function (a) {
    a.addEventListener("click", function () { openRole(a.getAttribute("data-open")); });
  });
  if (location.hash.length > 1) openRole(location.hash.slice(1));

  /* ---------- skill wheels ---------- */
  var groupsEl = document.getElementById("wheel-groups");
  var data = window.SKILL_WHEELS || [];
  var uid = 0;

  function el(tag, attrs, ns) {
    var n = ns ? document.createElementNS(SVGNS, tag) : document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function buildWheel(skill) {
    var id = "wm" + (uid++);
    var score = Math.max(1, Math.min(10, Math.round(skill.score)));
    var b = el("button", { type: "button", class: "wheel", "aria-pressed": "false", "data-score": score,
      "aria-label": skill.name + ": " + score + " out of 10" });
    var svg = el("svg", { viewBox: "0 0 120 120", "aria-hidden": "true", focusable: "false" }, true);
    var defs = el("defs", {}, true);
    var mask = el("mask", { id: id }, true);
    var mc = el("circle", { cx: 60, cy: 60, r: 50, fill: "none", stroke: "#fff", "stroke-width": 16,
      pathLength: 100, "stroke-dasharray": "100 100", "stroke-dashoffset": 100 }, true);
    // mask content lives in the fill circle's rotated user space, so it needs no rotation of its own
    mask.appendChild(mc); defs.appendChild(mask); svg.appendChild(defs);
    var segs = { cx: 60, cy: 60, r: 50, fill: "none", "stroke-width": 10, pathLength: 100,
      "stroke-dasharray": "8.4 1.6", "stroke-dashoffset": "-0.8", transform: "rotate(-90 60 60)" };
    var track = el("circle", segs, true); track.setAttribute("class", "track");
    var fill = el("circle", segs, true); fill.setAttribute("class", "fill"); fill.setAttribute("mask", "url(#" + id + ")");
    var num = el("text", { x: 60, y: 63, "text-anchor": "middle", "dominant-baseline": "middle", class: "num" }, true);
    num.textContent = reduce ? String(score) : "0";
    var den = el("text", { x: 60, y: 89, "text-anchor": "middle", class: "den" }, true);
    den.textContent = "/ 10";
    svg.appendChild(track); svg.appendChild(fill); svg.appendChild(num); svg.appendChild(den);
    var name = el("span", { class: "wheel-name" });
    name.textContent = skill.name;
    b.appendChild(svg); b.appendChild(name);
    if (reduce) mc.setAttribute("stroke-dashoffset", 100 - score * 10);
    b._wheel = { score: score, mask: mc, num: num, skill: skill };
    return b;
  }

  function animateWheel(w, delay) {
    if (w._started) return;
    w._started = true;
    var st = w._wheel, dur = 1200, start = null;
    function frame(t) {
      if (start === null) start = t + delay;
      var p = Math.max(0, Math.min(1, (t - start) / dur));
      var e = 1 - Math.pow(1 - p, 3);
      st.mask.setAttribute("stroke-dashoffset", (100 - st.score * 10 * e).toFixed(2));
      st.num.textContent = String(Math.round(st.score * e));
      if (p < 1) requestAnimationFrame(frame);
      else w.setAttribute("data-done", "true");
    }
    requestAnimationFrame(frame);
  }

  var detail = el("div", { class: "wdetail", id: "wdetail", "aria-live": "polite" });
  var hint = el("p", { class: "wdetail-hint" });
  hint.textContent = "Hover, tap or focus a wheel to see where the rating comes from.";
  detail.appendChild(hint);
  var list = el("ul", { class: "wheels" });
  data.forEach(function (s) {
    var li = el("li");
    var w = buildWheel(s);
    w.style.setProperty("--hue", "var(--hue-" + (s.hue || "amber") + ")");
    w.setAttribute("aria-controls", "wdetail");
    function show() {
      detail.innerHTML = "";
      var h = el("p", { class: "wdetail-title" });
      var st = el("strong"); st.textContent = s.name;
      var sc = el("span", { class: "wdetail-score" }); sc.textContent = w._wheel.score + " / 10";
      h.appendChild(st); h.appendChild(sc);
      var d = el("p", { class: "wdetail-text" }); d.textContent = s.detail || "";
      detail.appendChild(h); detail.appendChild(d);
      if (s.tools && s.tools.length) {
        var ul = el("ul", { class: "wdetail-tools", "aria-label": "Tools and languages" });
        s.tools.forEach(function (t) { var c = el("li"); c.textContent = t; ul.appendChild(c); });
        detail.appendChild(ul);
      }
      detail.style.setProperty("--hue", "var(--hue-" + (s.hue || "amber") + ")");
    }
    w.addEventListener("pointerenter", show);
    w.addEventListener("focus", show);
    w.addEventListener("click", function () {
      Array.prototype.forEach.call(list.querySelectorAll(".wheel"), function (o) {
        o.setAttribute("aria-pressed", String(o === w));
      });
      show();
    });
    li.appendChild(w); list.appendChild(li);
  });
  var group = el("div", { class: "wgroup" });
  group.appendChild(list); group.appendChild(detail);
  groupsEl.appendChild(group);

  var wheels = groupsEl.querySelectorAll(".wheel");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      var batch = 0;
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateWheel(en.target, batch++ * 120); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(wheels, function (w) { io.observe(w); });
  } else {
    Array.prototype.forEach.call(wheels, function (w) {
      var st = w._wheel;
      st.mask.setAttribute("stroke-dashoffset", 100 - st.score * 10);
      st.num.textContent = String(st.score);
      w.setAttribute("data-done", "true");
    });
  }

  /* ---------- print / PDF: full skill list and every role open ---------- */
  var pl = el("ol", { class: "skills-print" });
  data.forEach(function (sk) {
    var li = el("li");
    var h = el("p", { class: "sp-head" });
    var n = el("strong"); n.textContent = sk.name;
    var sc = el("span"); sc.textContent = " " + sk.score + " / 10";
    h.appendChild(n); h.appendChild(sc);
    var d = el("p", { class: "sp-detail" }); d.textContent = sk.detail || "";
    var t = el("p", { class: "sp-tools" }); t.textContent = (sk.tools || []).join(", ");
    li.appendChild(h); li.appendChild(d); li.appendChild(t); pl.appendChild(li);
  });
  groupsEl.appendChild(pl);
  window.addEventListener("beforeprint", function () {
    Array.prototype.forEach.call(document.querySelectorAll(".job details"), function (d) { d.open = true; });
  });

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
