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
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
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

  /* ---------- skills ---------- */
  var groupsEl = document.getElementById("wheel-groups");
  var data = window.SKILL_WHEELS || [];
  var uid = 0;

  function el(tag, attrs, ns) {
    var n = ns ? document.createElementNS(SVGNS, tag) : document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  // One gold scale for every wheel: low ratings read as muted bronze, high ratings as bright warm gold.
  var GOLD_STOPS = [ // rating 1..10, deep bronze to bright warm gold
    [94, 65, 34], [104, 71, 36], [116, 78, 38], [128, 86, 40], [142, 95, 44],
    [176, 116, 49], [204, 141, 54], [227, 166, 62], [253, 191, 74], [255, 212, 108]];
  function gaugeColor(score) {
    var c = GOLD_STOPS[Math.max(1, Math.min(10, score)) - 1];
    return "rgb(" + c.join(" ") + ")";
  }

  var R = 38; // ring radius in the 120 x 120 wheel
  function polar(r, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return [60 + r * Math.cos(a), 60 + r * Math.sin(a)];
  }

  function setWheel(st, v) {
    // v is the animated value, 0..score
    var len = Math.max(0, v * 10);
    st.fill.setAttribute("stroke-dasharray", len.toFixed(2) + " 200");
    st.fill.style.opacity = len > 0.05 ? "1" : "0";
    var tip = polar(R, v * 36);
    st.tip.setAttribute("cx", tip[0].toFixed(2)); st.tip.setAttribute("cy", tip[1].toFixed(2));
    st.tip.style.opacity = len > 0.05 ? "1" : "0";
    st.ticks.forEach(function (tk) { tk.el.classList.toggle("on", tk.v <= v + 0.001); });
    st.nums.forEach(function (n, i) { n.classList.toggle("on", i + 1 <= v + 0.001); });
    st.num.textContent = String(Math.round(v));
  }

  function buildWheel(skill) {
    var score = Math.max(1, Math.min(10, Math.round(skill.score)));
    var color = gaugeColor(score);
    var b = el("button", { type: "button", class: "wheel", "aria-pressed": "false", "data-score": score,
      "aria-label": skill.name + ": " + score + " out of 10" });
    b.style.setProperty("--g", color);
    if (score >= 9) b.classList.add("is-top");
    var svg = el("svg", { viewBox: "-1 -1 122 122", "aria-hidden": "true", focusable: "false" }, true);
    // bezel: a major tick at every whole rating, a minor tick halfway between
    var ticks = [], gTicks = el("g", { class: "ticks" }, true);
    for (var i = 1; i <= 20; i++) {
      var v = i / 2, major = i % 2 === 0;
      var p1 = polar(49, v * 36), p2 = polar(major ? 45 : 46.8, v * 36);
      var ln = el("line", { x1: p1[0].toFixed(2), y1: p1[1].toFixed(2), x2: p2[0].toFixed(2), y2: p2[1].toFixed(2),
        class: major ? "tk tk-major" : "tk tk-minor" }, true);
      gTicks.appendChild(ln); ticks.push({ el: ln, v: v });
    }
    // speedometer numerals 1-10 outside the ticks; they light up as the fill passes them
    var nums = [], gNums = el("g", { class: "tnums" }, true);
    for (var n = 1; n <= 10; n++) {
      var q = polar(55.5, n * 36);
      var tn = el("text", { x: q[0].toFixed(2), y: q[1].toFixed(2), "text-anchor": "middle", "dominant-baseline": "central", class: "tn" }, true);
      tn.textContent = String(n); gNums.appendChild(tn); nums.push(tn);
    }
    var track = el("circle", { cx: 60, cy: 60, r: R, class: "track" }, true);
    var fill = el("circle", { cx: 60, cy: 60, r: R, class: "fill", pathLength: 100,
      "stroke-dasharray": "0 200", transform: "rotate(-90 60 60)" }, true);
    var tip = el("circle", { cx: 60, cy: 60 - R, r: 1.5, class: "tip" }, true);
    var num = el("text", { x: 60, y: 57, "text-anchor": "middle", "dominant-baseline": "middle", class: "num" }, true);
    var den = el("text", { x: 60, y: 77, "text-anchor": "middle", class: "den" }, true);
    den.textContent = "/ 10";
    svg.appendChild(gNums); svg.appendChild(gTicks); svg.appendChild(track); svg.appendChild(fill); svg.appendChild(tip);
    svg.appendChild(num); svg.appendChild(den);
    var name = el("span", { class: "wheel-name" });
    name.textContent = skill.name;
    b.appendChild(svg); b.appendChild(name);
    b._wheel = { score: score, fill: fill, tip: tip, num: num, ticks: ticks, nums: nums, skill: skill, color: color };
    setWheel(b._wheel, reduce ? score : 0);
    return b;
  }

  function animateWheel(w, delay) {
    if (w._started) return;
    w._started = true;
    var st = w._wheel, dur = 1300, start = null;
    function frame(t) {
      if (start === null) start = t + delay;
      var p = Math.max(0, Math.min(1, (t - start) / dur));
      var e = 1 - Math.pow(1 - p, 3);
      setWheel(st, st.score * e);
      if (p < 1) requestAnimationFrame(frame);
      else w.setAttribute("data-done", "true");
    }
    requestAnimationFrame(frame);
  }

  var detail = el("div", { class: "wdetail", id: "wdetail", "aria-live": "polite" });
  var hint = el("p", { class: "wdetail-hint" });
  hint.textContent = "Hover, tap or focus a skill to see where the rating comes from.";
  detail.appendChild(hint);
  var list = el("ul", { class: "wheels" });
  data.forEach(function (s) {
    var li = el("li");
    var w = buildWheel(s);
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
      detail.style.setProperty("--hue", w._wheel.color);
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
  // Charge-up: the whole grid charges together, the first time any of it is on screen
  // (straight away on load if it is already visible), with a short stagger.
  function chargeAll() {
    Array.prototype.forEach.call(wheels, function (w, i) { animateWheel(w, i * 70); });
  }
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); chargeAll(); }
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
    io.observe(list);
  } else {
    Array.prototype.forEach.call(wheels, function (w) {
      var st = w._wheel;
      setWheel(st, st.score);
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
