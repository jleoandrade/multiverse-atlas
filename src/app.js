/* Multiverse Atlas — client app (no dependencies).
   Works in two modes: "site" (multi-page static site) and "preview" (single-file SPA with #hash views).
   The home page offers six ways to read the map ("models"). First-time visitors pick one; the choice is remembered. */
(function () {
  "use strict";
  // Page configuration comes from a non-executable JSON block, so the site can run under a strict Content-Security-Policy.
  var A = null;
  try { var cfgEl = document.getElementById("atlas-config"); if (cfgEl) A = JSON.parse(cfgEl.textContent); } catch (e) { A = null; }
  if (!A) return;
  var L = A.lang, MODE = A.mode, S = A.s, U = A.ui || {};
  var STORE = "atlas:v1:";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function get(k, d) { try { var v = localStorage.getItem(STORE + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(STORE + k, JSON.stringify(v)); } catch (e) {} }
  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var REDUCE = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var titles = [], byId = Object.create(null), release = [], HUBT = null;
  var status = get("status", {});
  var spoilers = get("spoilers", true);
  var CH = null, chById = Object.create(null), chByTitle = Object.create(null), charsP = null;
  var fol = null, folSet = null;

  function turl(id) { return MODE === "preview" ? "#t-" + id : A.paths.title + id + "/"; }
  function curl(id) { return MODE === "preview" ? "#c-" + id : A.paths.character + id + "/"; }
  function impLabel(k) { return A.imp[k].label; }
  function laneOf(t) { return A.lanes[t.lane]; }
  function earthLabel(t) { return t.earthTxt || A.lanes[t.lane].sub; }
  function impDot(t) { return '<i class="dot' + (t.imp === "q" ? " hollow" : "") + '" style="--c:' + A.imp[t.imp].color + '"></i>'; }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  // ───────────── eras (seven from the data, plus Doomsday and "next") ─────────────
  var ERA9 = [], ERA_BY = {};
  function buildEraList() {
    A.eras.forEach(function (e, i) {
      var p = e.label.split(" · ");
      ERA9.push({ k: "e" + i, a: e.from, b: e.to, yrs: p[0], n: p.slice(1).join(" · ") || p[0] });
    });
    ERA9.push({ k: "hub", yrs: U.hub_date || "", n: U.hub_short || "Doomsday" });
    var nx = A.nextLabel.split(" · ");
    ERA9.push({ k: "next", a: 2027, b: 2100, yrs: nx[0], n: nx.slice(1).join(" · ") || nx[0] });
    ERA9.forEach(function (e, i) { e.i = i; ERA_BY[e.k] = e; });
    titles.forEach(function (t) {
      if (t.hub) { t.e = "hub"; return; }
      t.e = "next";
      for (var i = 0; i < ERA9.length; i++) { var e = ERA9[i]; if (e.a != null && e.k !== "next" && t.y >= e.a && t.y <= e.b) { t.e = e.k; break; } }
    });
  }

  // ───────────── data ─────────────
  function boot(data) {
    titles = data.titles;
    titles.forEach(function (t) { byId[t.id] = t; if (t.hub) HUBT = t; });
    release = titles.slice().sort(function (a, b) { return a.ri - b.ri; });
    buildEraList();
    if (data.chars) setChars(data.chars);
    initHeader();
    initLangBanner();
    initCountdowns();
    initProgressChip();
    if ($("#atlas")) initAtlas();
    else if ($("#map-frame")) initMetro($("#map-frame"));
    if ($("#cards")) initIndex();
    if ($(".route")) paintRoutes();
    if ($("#clist")) initChecklist();
    if ($("#chars")) initCharIndex();
    $$(".tpage [data-sid]").forEach(function (row) {
      var id = row.getAttribute("data-sid");
      $$("[data-s]", row).forEach(function (b) {
        b.setAttribute("aria-pressed", status[id] === b.getAttribute("data-s") ? "true" : "false");
        b.addEventListener("click", function () { setStatus(id, b.getAttribute("data-s")); });
      });
    });
    initDrawer();
    if (MODE === "preview") initViews();
    else {
      var q = new URLSearchParams(location.search);
      if (q.get("t") && byId[q.get("t")]) openDrawer(q.get("t"), true);
      if (q.get("q") && $("#q")) { $("#q").value = q.get("q"); $("#q").dispatchEvent(new Event("input")); }
      if (q.get("follow") && $("#follow")) setFollow(q.get("follow"));
    }
  }
  function setChars(list) {
    CH = list; chById = Object.create(null); chByTitle = Object.create(null);
    list.forEach(function (c) {
      chById[c.id] = c;
      c.apps.forEach(function (a) { (chByTitle[a[0]] = chByTitle[a[0]] || []).push(c.id); });
    });
  }
  function loadChars() {
    if (CH) return Promise.resolve(CH);
    if (!A.charsUrl) return Promise.resolve(null);
    if (!charsP) charsP = fetch(A.charsUrl).then(function (r) { return r.json(); }).then(function (d) { setChars(d.chars); return CH; }).catch(function () { charsP = null; return null; });
    return charsP;
  }

  // ───────────── header ─────────────
  function initHeader() {
    var b = $(".menu-btn"), n = $(".nav");
    if (b && n) b.addEventListener("click", function () {
      var o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o ? "true" : "false");
    });
  }
  function initLangBanner() {
    var bar = $("#lang-banner"); if (!bar || MODE === "preview") return;
    if (get("langDismissed", false)) return;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (nav === L || !A.alts[nav]) return;
    var link = $("a", bar);
    link.href = A.alts[nav];
    link.textContent = A.langNames[nav];
    $("span", bar).textContent = A.bannerText[nav];
    link.setAttribute("hreflang", nav);
    bar.hidden = false;
    $("button", bar).addEventListener("click", function () { set("langDismissed", true); bar.hidden = true; });
  }

  // ───────────── countdown ─────────────
  var cdTarget = new Date(A.doomsday).getTime();
  function tickCd() {
    var ms = cdTarget - Date.now();
    $$("[data-cd]").forEach(function (el) {
      if (ms <= 0) { el.setAttribute("data-out", "1"); var t = $(".cd-title", el); if (t) t.textContent = S.countdown_out; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
      var D = $("[data-d]", el), H = $("[data-h]", el), M = $("[data-m]", el);
      if (D) D.textContent = d; if (H) H.textContent = h; if (M) M.textContent = m;
    });
    $$("[data-cd-inline]").forEach(function (el) {
      el.textContent = ms <= 0 ? S.countdown_out : Math.floor(ms / 864e5) + " " + S.days;
    });
  }
  function initCountdowns() { tickCd(); setInterval(tickCd, 30000); }

  // ───────────── progress ─────────────
  function counts() {
    var seen = 0, ess = 0, essSeen = 0;
    titles.forEach(function (t) {
      if (status[t.id] === "seen") seen++;
      if (A.short.indexOf(t.id) > -1) { ess++; if (status[t.id] === "seen") essSeen++; }
    });
    return { seen: seen, total: titles.length, ess: ess, essSeen: essSeen };
  }
  function initProgressChip() {
    var c = $(".progress-chip"); if (!c) return;
    var n = counts();
    if (n.seen > 0) { c.classList.add("on"); $("span", c).textContent = n.seen + "/" + n.total + " " + S.watched_of; }
    else c.classList.remove("on");
  }
  function setStatus(id, k) {
    if (status[id] === k) delete status[id]; else status[id] = k;
    set("status", status);
    refreshStatusUI(id);
    initProgressChip();
  }
  function refreshStatusUI(id) {
    var s = status[id];
    $$('[data-sid="' + id + '"] [data-s]').forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-s") === s ? "true" : "false"); });
    $$('.st[data-id="' + id + '"]').forEach(function (el) { var ok = $(".st-ok", el); if (ok) ok.hidden = s !== "seen"; });
    $$('.card[data-id="' + id + '"], .route a[data-id="' + id + '"], .mdl [data-id="' + id + '"]').forEach(function (el) { el.classList.toggle("is-seen", s === "seen"); });
    if ($("#clist")) paintMeters();
  }

  // ═════════════ the atlas: chooser, tabs and six models ═════════════
  var MODELS = ["vertical", "metro", "lanes", "orbit", "story", "eras"];
  var BUILD = {
    vertical: buildVertical,
    metro: function () { initMetro($("#map-frame")); },
    lanes: buildLanes, orbit: buildOrbit, story: buildStory, eras: function (p) { renderEras(p); }
  };
  var built = {}, model = null;
  function initAtlas() {
    var at = $("#atlas");
    $$("[data-model]", at).forEach(function (b) { b.addEventListener("click", function () { setModel(b.getAttribute("data-model"), true); }); });
    var tl = $(".mtabs", at);
    if (tl) tl.addEventListener("keydown", function (e) {
      var tabs = $$("[data-model]", tl), i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (j == null) return;
      e.preventDefault(); j = (j + tabs.length) % tabs.length;
      tabs[j].focus(); setModel(tabs[j].getAttribute("data-model"), true);
    });
    $$("[data-pick]", at).forEach(function (b) { b.addEventListener("click", function () { setModel(b.getAttribute("data-pick"), true, true); }); });
    var again = $("[data-choose]", at);
    if (again) again.addEventListener("click", function () {
      at.setAttribute("data-state", "choose");
      var c = $("#chooser"); if (c) { c.scrollIntoView({ block: "start" }); var f = $("[data-pick]", c); if (f) f.focus({ preventScroll: true }); }
    });
    initFollowUI();
    var want = null;
    if (MODE !== "preview") { var q = new URLSearchParams(location.search); if (MODELS.indexOf(q.get("view")) > -1) want = q.get("view"); }
    if (!want) { var s = get("model", null); if (MODELS.indexOf(s) > -1) want = s; }
    if (want) setModel(want, false); else at.setAttribute("data-state", "choose");
  }
  function setModel(m, user, fromChooser) {
    var at = $("#atlas"); if (!at || MODELS.indexOf(m) < 0) return;
    at.setAttribute("data-state", "view");
    if (user) set("model", m);
    model = m;
    $$("[data-model]", at).forEach(function (b) {
      var on = b.getAttribute("data-model") === m;
      b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1;
    });
    $$(".mdl", at).forEach(function (p) { p.hidden = p.getAttribute("data-m") !== m; });
    if (!built[m]) { built[m] = true; BUILD[m]($("#m-" + m)); tickCd(); }
    paintStage();
    if (m === "metro") metroRefresh();
    if (m === "story") storyRefresh();
    if (fromChooser) { var top = $("#atlas-top"); if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: "start" }); }
    if (MODE !== "preview" && user && A.page === "home") {
      try { var u = new URL(location.href); u.searchParams.set("view", m); history.replaceState(history.state, "", u); } catch (e) {}
    }
  }
  // Filters, the followed character and "watched" marks, applied to whatever model is on screen.
  function paintStage() {
    var st = $("#stage") || $("#map-frame"); if (!st) return;
    $$("[data-id]", st).forEach(function (el) {
      var t = byId[el.getAttribute("data-id")]; if (!t) return;
      var ok = match(t);
      el.classList.toggle("dim", !ok);
      el.classList.toggle("hit", !!F.q && ok);
      el.classList.toggle("fol", !!folSet && !!folSet[t.id]);
      el.classList.toggle("is-seen", status[t.id] === "seen");
    });
    st.classList.toggle("following", !!folSet);
    drawTrail();
  }
  function laneColor(t) { return A.lanes[t.lane].color; }
  function itemMeta(t) { return impDot(t) + "<span>" + esc(impLabel(t.imp)) + " · " + esc(A.lanes[t.lane].label) + "</span>"; }
  function shortT(t) { var s = t.t; if (s.length > 18 && s.indexOf(": ") > 0) s = s.slice(s.indexOf(": ") + 2); return s; }

  // ───────────── model 1 · vertical timeline ─────────────
  var VG = [["mcu", ["mcu"], "#E8B647"], ["tv", ["mcus", "anim"], "#2EC4D6"], ["spider", ["raimi", "webb", "sony", "sv"], "#E5484D"], ["fox", ["xmen", "ff", "dp"], "#4F7CFF"]];
  function buildVertical(p) {
    var years = [];
    titles.forEach(function (t) { if (!t.hub && years.indexOf(t.y) < 0) years.push(t.y); });
    years.sort(function (a, b) { return a - b; });
    var span = {};
    VG.forEach(function (g) {
      var ys = titles.filter(function (t) { return !t.hub && g[1].indexOf(t.lane) > -1; }).map(function (t) { return t.y; });
      span[g[0]] = [Math.min.apply(0, ys), Math.max.apply(0, ys)];
    });
    var jumps = ERA9.map(function (e) { return '<button type="button" data-vj="' + e.k + '">' + esc(e.n) + "</button>"; }).join("");
    var h = '<div class="wrap"><div class="mjump" role="group" aria-label="' + esc(U.go_to) + '"><span>' + esc(U.go_to) + "</span>" + jumps + "</div></div>";
    h += '<div class="wrap"><div class="v-wrap"><div class="v-head" data-all="' + esc(U.all_lines || "") + '"><span class="v-yh">' + esc(S.year) + "</span>" +
      VG.map(function (g) { return '<span style="--gc:' + g[2] + '">' + esc(A.vcols[g[0]]) + "</span>"; }).join("") + "</div>";
    var hubDone = false;
    years.forEach(function (y) {
      h += '<div class="v-row" data-y="' + y + '"><div class="v-yr"><span>' + y + '</span></div><div class="v-cells">';
      VG.forEach(function (g) {
        var on = y >= span[g[0]][0] && y <= span[g[0]][1];
        var items = release.filter(function (t) { return !t.hub && t.y === y && g[1].indexOf(t.lane) > -1; });
        h += '<div class="v-cell' + (on ? "" : " off") + '" style="--gc:' + g[2] + '">' + items.map(function (t) {
          return '<a class="v-card" href="' + turl(t.id) + '" data-id="' + t.id + '" style="--lc:' + laneColor(t) + ";order:" + t.ri + '"><span class="v-t">' + esc(t.t) + '</span><span class="v-m">' + itemMeta(t) + '</span><b class="v-ok" aria-hidden="true">' + ICON_CHECK + "</b></a>";
        }).join("") + "</div>";
      });
      h += "</div></div>";
      if (y === HUBT.y && !hubDone) { hubDone = true; h += hubRow(); }
    });
    if (!hubDone) h += hubRow();
    h += "</div></div>";
    p.innerHTML = h;
    $$("[data-vj]", p).forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-vj"), el = null;
        if (k === "hub") el = $(".v-hub", p);
        else { var e = ERA_BY[k]; el = $$(".v-row", p).filter(function (r) { return +r.getAttribute("data-y") >= e.a; })[0]; }
        if (el) el.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
      });
    });
  }
  function hubRow() {
    return '<a class="v-hub" href="' + turl(HUBT.id) + '" data-id="' + HUBT.id + '"><span class="v-hub-t"><small>' + esc(U.hub_kicker) + "</small><strong>" + esc(HUBT.t) + "</strong><span>" + esc(A.hubText) + '</span></span><span class="v-cd"><b data-cd-inline></b><span>' + esc(U.hub_date) + "</span></span></a>";
  }

  // ───────────── model 2 · transit map (preview on the page, full screen to explore) ─────────────
  var LANES = ["raimi", "webb", "sony", "sv", "mcu", "mcus", "anim", "ff", "xmen", "dp"];
  var G = { U: 160, SW: 144, SH: 100, LH: 128, LEFT: 40, LBLW: 224, TOP: 150, PAD: 28 };
  var view = { x: 0, y: 0, k: 1 }, world, vp, frameEl, WORLD = { w: 0, h: 0 }, POS = {}, HUB = null, CONV = null, live = false, metroReady = false;
  function laneY(i) { return G.TOP + 48 + i * G.LH; }
  function dkey(t) { return t.d || (t.y + "-06-30"); }
  function layout() {
    var eras = A.eras, cols = [], x = G.LEFT + G.LBLW + 80;
    eras.forEach(function (e, ei) {
      var per = {}, n = 1;
      LANES.forEach(function (l) {
        var arr = titles.filter(function (t) { return t.lane === l && !t.hub && t.y >= e.from && t.y <= e.to; })
          .sort(function (a, b) { return dkey(a) < dkey(b) ? -1 : 1; });
        per[l] = arr; n = Math.max(n, arr.length);
      });
      var w = n * G.U - (G.U - G.SW) + 2 * G.PAD;
      cols.push({ e: e, ei: ei, x: x, w: w, per: per }); x += w;
    });
    CONV = { x: x, w: 440 }; x += CONV.w;
    var per = {}, n = 1;
    LANES.forEach(function (l) {
      var arr = titles.filter(function (t) { return t.lane === l && !t.hub && t.y >= 2027; }).sort(function (a, b) { return dkey(a) < dkey(b) ? -1 : 1; });
      per[l] = arr; n = Math.max(n, arr.length);
    });
    var next = { e: { label: A.nextLabel }, ei: eras.length + 1, x: x, w: n * G.U - (G.U - G.SW) + 2 * G.PAD, per: per, next: true };
    cols.push(next); x += next.w + 60;
    cols.forEach(function (c) {
      LANES.forEach(function (l, li) {
        (c.per[l] || []).forEach(function (t, i) {
          var px = c.x + G.PAD + i * G.U, py = laneY(li) - G.SH / 2;
          POS[t.id] = { x: px, y: py, cx: px + G.SW / 2, cy: laneY(li), ei: c.ei, li: li, ce: c.x + c.w };
        });
      });
    });
    var top = laneY(4) - G.SH / 2 - 30, bot = laneY(8) + G.SH / 2 + 30;
    HUB = { x: CONV.x + 60, y: top, w: 320, h: bot - top };
    WORLD = { w: x, h: laneY(LANES.length - 1) + G.SH / 2 + 80 };
    return cols;
  }
  function line(x1, y1, x2, y2, c, w, dash, op) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + w + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : "") + (op ? ' opacity="' + op + '"' : "") + ' stroke-linecap="round"/>';
  }
  function buildMap() {
    var cols = layout(), svg = [], html = [];
    var CONVERGE = { mcu: 1, mcus: 1, ff: 1, xmen: 1 };
    cols.forEach(function (c, i) {
      html.push('<div class="era-band' + (i % 2 ? " alt" : "") + '" style="left:' + c.x + "px;width:" + c.w + "px;height:" + WORLD.h + 'px"></div>');
      html.push('<div class="era-lbl" style="left:' + (c.x + G.PAD) + 'px">' + esc(c.e.label) + "</div>");
    });
    html.push('<div class="era-band" style="left:' + CONV.x + "px;width:" + CONV.w + "px;height:" + WORLD.h + 'px;background:rgba(63,207,126,.07)"></div>');
    html.push('<div class="era-lbl" style="left:' + (CONV.x + 60) + 'px;color:#8fe3b4">' + esc(A.convLabel) + "</div>");
    var p1 = cols[1], p3 = cols[3], p4 = cols[4];
    html.push('<div class="saga-lbl" style="left:' + (p1.x + G.PAD) + 'px;color:#e8b647">' + esc(A.saga.infinity) + "</div>");
    html.push('<div class="saga-lbl" style="left:' + (p4.x + G.PAD) + 'px;color:#2ec4d6">' + esc(A.saga.multiverse) + "</div>");
    svg.push(line(p1.x + G.PAD, 52, p3.x + p3.w - 12, 52, "#e8b647", 3));
    svg.push(line(p4.x + G.PAD, 52, CONV.x + CONV.w - 12, 52, "#2ec4d6", 3));

    LANES.forEach(function (l, li) {
      var lane = A.lanes[l], y = laneY(li), c = lane.color;
      var arr = titles.filter(function (t) { return t.lane === l && POS[t.id]; }).sort(function (a, b) { return POS[a.id].x - POS[b.id].x; });
      html.push('<div class="lane-lbl" style="left:' + G.LEFT + "px;top:" + (y - 38) + "px;--c:" + c + '"><b>' + esc(lane.label) + "</b><span>" + esc(lane.sub) + "</span></div>");
      var startX = G.LEFT + G.LBLW;
      if (!arr.length) return;
      var pre = arr.filter(function (t) { return POS[t.id].ei <= A.eras.length - 1; });
      var post = arr.filter(function (t) { return POS[t.id].ei > A.eras.length - 1; });
      svg.push(line(startX, y, POS[arr[0].id].cx, y, c, 4, "14 12", .55));
      for (var i = 1; i < pre.length; i++) {
        var a = POS[pre[i - 1].id], b = POS[pre[i].id];
        var gap = b.ei - a.ei >= 2;
        svg.push(line(a.cx, y, b.cx, y, c, gap ? 5 : (l === "mcu" ? 12 : 9), gap ? "16 12" : null, gap ? .75 : null));
      }
      var last = pre.length ? POS[pre[pre.length - 1].id] : null;
      if (CONVERGE[l] && last) svg.push(line(last.cx, y, HUB.x, y, l === "mcu" ? "#2ec4d6" : c, l === "mcu" ? 12 : 9));
      if (post.length) {
        var from = CONVERGE[l] ? HUB.x + HUB.w : (last ? last.cx : startX);
        svg.push(line(from, y, POS[post[post.length - 1].id].cx, y, c, 5, "16 12", .8));
      }
    });
    var eg = POS["avengers-endgame"], bw = POS["black-widow"];
    if (eg && bw) svg.push(line(eg.cx, laneY(4), bw.cx, laneY(4), "#2ec4d6", 12));
    if (bw) {
      var mcuMulti = titles.filter(function (t) { return t.lane === "mcu" && POS[t.id] && POS[t.id].ei >= 4 && POS[t.id].ei <= A.eras.length - 1; }).sort(function (a, b) { return POS[a.id].x - POS[b.id].x; });
      for (var j = 1; j < mcuMulti.length; j++) svg.push(line(POS[mcuMulti[j - 1].id].cx, laneY(4), POS[mcuMulti[j].id].cx, laneY(4), "#2ec4d6", 12));
    }
    var nwh = POS["spider-man-no-way-home"];
    if (nwh) {
      [["raimi", 0], ["webb", 1]].forEach(function (p) {
        var arr = titles.filter(function (t) { return t.lane === p[0] && POS[t.id]; }).sort(function (a, b) { return POS[a.id].x - POS[b.id].x; });
        if (!arr.length) return;
        var y = laneY(p[1]);
        svg.push(line(POS[arr[arr.length - 1].id].cx, y, nwh.cx, y, "#e5484d", 4, "12 10", .8));
      });
      svg.push(line(nwh.cx, laneY(0), nwh.cx, nwh.y, "#e5484d", 4, "12 10", .9));
      html.push('<div class="tag" style="left:' + (nwh.cx + 14) + "px;top:" + (laneY(3) - 66) + 'px;color:#ff8a8e">' + esc(A.tags.spiders) + "</div>");
    }
    var dw = POS["deadpool-and-wolverine"];
    if (dw) {
      var bx = dw.ce, yy = dw.cy;
      svg.push(line(dw.x + G.SW, yy, bx, yy, "#e2559b", 6, "12 10", .9));
      svg.push(line(bx, yy, bx, laneY(4), "#e2559b", 6, "12 10", .9));
      svg.push('<circle cx="' + bx + '" cy="' + laneY(4) + '" r="11" fill="#070912" stroke="#e2559b" stroke-width="5"/>');
      html.push('<div class="tag" style="left:' + (bx + 12) + "px;top:" + (laneY(9) - 70) + 'px;color:#f28fbe">' + esc(A.tags.joins) + "</div>");
    }
    titles.forEach(function (t) {
      var p = POS[t.id]; if (!p) return;
      var lane = A.lanes[t.lane], ess = t.imp === "e", fut = t.imp === "q" || t.y >= 2027;
      var col = t.id === "deadpool-and-wolverine" ? "#e2559b" : (t.lane === "mcu" && p.ei >= 4 ? "#2ec4d6" : lane.color);
      html.push('<a class="st' + (ess ? " ess" : "") + (fut ? " fut" : "") + '" href="' + turl(t.id) + '" data-id="' + t.id + '" style="left:' + p.x + "px;top:" + p.y + "px;--c:" + col + '">' +
        '<span class="st-t">' + esc(t.t) + '</span><span class="st-y"><i class="dot imp-' + t.imp + '" style="--c:' + A.imp[t.imp].color + '"></i>' + (t.d && t.y >= 2026 ? esc(t.dshort) : t.y) + "</span>" +
        '<b class="st-ok" hidden>' + ICON_CHECK + '<span class="sr-only">' + esc(S.watched_of) + "</span></b></a>");
    });
    if (HUBT) {
      html.push('<a class="hub" href="' + turl(HUBT.id) + '" data-id="' + HUBT.id + '" style="left:' + HUB.x + "px;top:" + HUB.y + "px;width:" + HUB.w + "px;height:" + HUB.h + 'px">' +
        '<span class="kicker">' + esc(A.convLabel) + "</span><b>" + esc(HUBT.t) + '</b><span class="hub-date">' + esc(S.date_us) + '</span><span class="hub-cd" data-cd-inline></span>' +
        "<p>" + esc(A.hubText) + "</p></a>");
    }
    world.innerHTML = '<svg width="' + WORLD.w + '" height="' + WORLD.h + '" viewBox="0 0 ' + WORLD.w + " " + WORLD.h + '" aria-hidden="true">' + svg.join("") + "</svg>" + html.join("");
    world.style.width = WORLD.w + "px"; world.style.height = WORLD.h + "px";
    titles.forEach(function (t) { if (status[t.id] === "seen") refreshStatusUI(t.id); });
  }
  function apply() { world.style.transform = "translate(" + view.x + "px," + view.y + "px) scale(" + view.k + ")"; }
  function clamp() {
    var r = vp.getBoundingClientRect(), w = WORLD.w * view.k, h = WORLD.h * view.k, m = 80;
    view.x = Math.min(m, Math.max(r.width - w - m, view.x));
    if (h < r.height) view.y = (r.height - h) / 2; else view.y = Math.min(m, Math.max(r.height - h - m, view.y));
  }
  function kMin() { var r = vp.getBoundingClientRect(); return Math.min(r.width / WORLD.w, r.height / WORLD.h) * 0.95; }
  function zoomAt(f, cx, cy) {
    var k = Math.min(2.4, Math.max(kMin(), view.k * f));
    var f2 = k / view.k;
    view.x = cx - (cx - view.x) * f2; view.y = cy - (cy - view.y) * f2; view.k = k;
    clamp(); apply();
  }
  function focusOn(x, y, k) {
    var r = vp.getBoundingClientRect();
    view.k = Math.min(2.4, Math.max(kMin(), k));
    view.x = r.width / 2 - x * view.k; view.y = r.height / 2 - y * view.k;
    clamp(); apply();
  }
  function startK() {
    var r = vp.getBoundingClientRect();
    return Math.max(0.5, Math.min(0.9, r.height / (laneY(8) - laneY(3) + 260)));
  }
  function home() {
    if (!vp) return;
    var r = vp.getBoundingClientRect(); if (!r.width) return;
    var k = startK();
    focusOn(HUB.x + HUB.w / 2 - (r.width * 0.26) / k, (laneY(3) + laneY(8)) / 2, k);
  }
  function metroRefresh() { if (metroReady && !live) requestAnimationFrame(home); }
  function openFs(cx, cy) {
    if (live || !frameEl) return;
    var r = vp.getBoundingClientRect(), wx = null, wy = null;
    if (cx != null && cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom) { wx = (cx - r.left - view.x) / view.k; wy = (cy - r.top - view.y) / view.k; }
    live = true; frameEl.classList.add("fs"); document.documentElement.classList.add("fs-lock");
    try { history.pushState({ atlasFs: 1 }, ""); } catch (e) {}
    requestAnimationFrame(function () {
      if (wx != null) focusOn(wx, wy, Math.max(view.k, startK(), 0.8)); else home();
      var b = $("[data-fs-close]", frameEl); if (b) b.focus();
    });
  }
  function closeFs(fromHistory) {
    if (!live) return;
    live = false; frameEl.classList.remove("fs"); document.documentElement.classList.remove("fs-lock");
    if (!fromHistory) { try { if (history.state && history.state.atlasFs) history.back(); } catch (e) {} }
    requestAnimationFrame(home);
    var c = $(".map-cover", frameEl); if (c) c.focus({ preventScroll: true });
  }
  function initMetro(frame) {
    if (!frame || metroReady) return;
    frameEl = frame; vp = $("#map", frame); world = $(".map-world", vp);
    buildMap(); metroReady = true;
    requestAnimationFrame(home);
    var cover = $(".map-cover", frame);
    if (cover) cover.addEventListener("click", function (e) { openFs(e.detail ? e.clientX : null, e.detail ? e.clientY : null); });
    var cl = $("[data-fs-close]", frame); if (cl) cl.addEventListener("click", function () { closeFs(); });
    window.addEventListener("popstate", function () { if (live) closeFs(true); });
    document.addEventListener("keydown", function (e) {
      var dr = $("#drawer");
      if (e.key === "Escape" && live && !(dr && dr.classList.contains("on"))) { e.preventDefault(); closeFs(); }
    }, true);
    var pts = {}, start = null, moved = false, pinch = null;
    vp.addEventListener("pointerdown", function (e) {
      if (!live) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 1) { start = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }; moved = false; }
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: view.k }; }
      hint();
    });
    window.addEventListener("pointermove", function (e) {
      if (!live || !pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts), r = vp.getBoundingClientRect();
      if (ids.length >= 2 && pinch) {
        var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt((pinch.k * d / pinch.d) / view.k, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        moved = true; return;
      }
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true; vp.classList.add("dragging");
      view.x = start.vx + dx; view.y = start.vy + dy; clamp(); apply();
    });
    function up(e) {
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) pinch = null;
      if (!Object.keys(pts).length) { start = null; vp.classList.remove("dragging"); }
    }
    window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    vp.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    // The wheel only zooms in full screen; on the page it scrolls the page.
    vp.addEventListener("wheel", function (e) {
      if (!live) return;
      e.preventDefault(); var r = vp.getBoundingClientRect();
      if (e.ctrlKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
      else if (e.deltaMode === 0 && (Math.abs(e.deltaX) > 0.5 || e.deltaY % 1 !== 0)) { view.x -= e.deltaX; view.y -= e.deltaY; clamp(); apply(); }
      else zoomAt(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0016)), e.clientX - r.left, e.clientY - r.top);
      hint();
    }, { passive: false });
    vp.addEventListener("keydown", function (e) {
      if (!live) return;
      var r = vp.getBoundingClientRect(), step = 80;
      if (e.key === "ArrowLeft") view.x += step; else if (e.key === "ArrowRight") view.x -= step;
      else if (e.key === "ArrowUp") view.y += step; else if (e.key === "ArrowDown") view.y -= step;
      else if (e.key === "+" || e.key === "=") return zoomAt(1.25, r.width / 2, r.height / 2);
      else if (e.key === "-") return zoomAt(0.8, r.width / 2, r.height / 2);
      else return;
      e.preventDefault(); clamp(); apply();
    });
    $("[data-zoom=in]", frame).addEventListener("click", function () { var r = vp.getBoundingClientRect(); zoomAt(1.3, r.width / 2, r.height / 2); });
    $("[data-zoom=out]", frame).addEventListener("click", function () { var r = vp.getBoundingClientRect(); zoomAt(0.77, r.width / 2, r.height / 2); });
    $("[data-zoom=fit]", frame).addEventListener("click", function () { view.k = kMin(); view.x = 0; view.y = 0; clamp(); apply(); });
    $$("[data-jump]", frame).forEach(function (b) {
      b.addEventListener("click", function () {
        var j = b.getAttribute("data-jump"), r = vp.getBoundingClientRect(), k = startK();
        if (j === "start") focusOn(G.LEFT + (r.width * 0.5) / k, (laneY(3) + laneY(8)) / 2, k);
        else if (j === "doomsday") home();
        else if (POS[j]) focusOn(POS[j].cx, POS[j].cy, Math.max(k, 0.8));
      });
    });
    window.addEventListener("resize", function () { if (live) { clamp(); apply(); } else home(); });
    var hinted = false;
    function hint() { if (hinted) return; hinted = true; var h = $(".map-hint", frame); if (h) setTimeout(function () { h.classList.add("gone"); }, 1800); }
    paintStage();
  }

  // ───────────── model 3 · lanes (native horizontal scroll) ─────────────
  var LANE_ROWS = ["mcu", "mcus", "anim", "ff", "xmen", "dp", "raimi", "webb", "sony", "sv"];
  var CONV_L = { mcu: 1, mcus: 1, ff: 1, xmen: 1 };
  function buildLanes(p) {
    var nav = '<div class="wrap"><div class="mjump" role="group" aria-label="' + esc(U.go_to) + '"><button type="button" data-dir="-1" aria-label="' + esc(S.prev) + '">‹</button>' +
      ERA9.map(function (e) { return '<button type="button" data-era="' + e.k + '">' + esc(e.n) + "</button>"; }).join("") +
      '<button type="button" data-dir="1" aria-label="' + esc(S.next) + '">›</button></div></div>';
    var h = '<div class="sw-grid" style="grid-template-columns:var(--lw) repeat(' + ERA9.length + ',max-content)">';
    h += '<div class="sw-corner">' + esc(U.franchise) + "</div>" + ERA9.map(function (e) { return '<div class="sw-eh' + (e.k === "hub" ? " is-hub" : "") + '" data-eh="' + e.k + '"><b>' + esc(e.n) + "</b><span>" + esc(e.yrs) + "</span></div>"; }).join("");
    LANE_ROWS.forEach(function (l) {
      var mine = titles.filter(function (t) { return t.lane === l && !t.hub; });
      var idx = mine.map(function (t) { return ERA_BY[t.e].i; });
      var first = Math.min.apply(0, idx), last = Math.max.apply(0, idx);
      if (CONV_L[l]) last = Math.max(last, ERA_BY.hub.i);
      if (l === "mcu") last = ERA9.length - 1;
      var lane = A.lanes[l];
      h += '<div class="sw-lane" style="--lc:' + lane.color + '"><b>' + esc(lane.label) + "</b><span>" + esc(lane.sub) + "</span></div>";
      ERA9.forEach(function (e) {
        var items = release.filter(function (t) { return t.e === e.k && (t.lane === l || (t.hub && l === "mcu")); });
        var ln = e.i >= first && e.i <= last;
        var cls = "sw-cell" + (ln ? " ln" : "") + (ln && e.i === first ? " start" : "") + (ln && e.i === last && e.k !== "hub" && e.i !== ERA9.length - 1 ? " end" : "");
        h += '<div class="' + cls + '" style="--lc:' + lane.color + '">' + items.map(function (t) {
          if (t.hub) return '<a class="sw-card is-hub" href="' + turl(t.id) + '" data-id="' + t.id + '"><b>' + esc(t.t) + "</b><span>" + esc(U.hub_date) + "</span></a>";
          return '<a class="sw-card" href="' + turl(t.id) + '" data-id="' + t.id + '" style="--lc:' + laneColor(t) + '"><b>' + esc(t.t) + "</b><span>" + impDot(t) + esc(t.d && t.y >= 2026 ? t.dshort : String(t.y)) + " · " + esc(A.types[t.type]) + '</span><i class="sw-ok" aria-hidden="true">' + ICON_CHECK + "</i></a>";
        }).join("") + (e.k === "hub" && CONV_L[l] && l !== "mcu" ? '<span class="sw-conv">→ ' + esc(U.hub_short) + "</span>" : "") + "</div>";
      });
    });
    h += "</div>";
    p.innerHTML = nav + '<div class="sw"><div class="sw-scroll" tabindex="0" aria-label="' + esc(U.lanes_aria) + '">' + h + "</div></div>";
    var sc = $(".sw-scroll", p);
    function lw() { return $(".sw-corner", sc).offsetWidth; }
    function goEra(k) { var eh = $('[data-eh="' + k + '"]', sc); sc.scrollTo({ left: eh.offsetLeft - lw(), behavior: REDUCE ? "auto" : "smooth" }); }
    function curEra() { var x = sc.scrollLeft + lw() + 4, cur = 0; ERA9.forEach(function (e, i) { if ($('[data-eh="' + e.k + '"]', sc).offsetLeft <= x) cur = i; }); return cur; }
    $$(".mjump button", p).forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.hasAttribute("data-era")) goEra(b.getAttribute("data-era"));
        else { var i = Math.min(ERA9.length - 1, Math.max(0, curEra() + (+b.getAttribute("data-dir")))); goEra(ERA9[i].k); }
      });
    });
    // mouse drag scrolls sideways; touch uses the browser's own swipe, so vertical swipes still scroll the page
    var drag = null, dmoved = 0;
    sc.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = { x: e.clientX, l: sc.scrollLeft }; dmoved = 0; });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return; var dx = e.clientX - drag.x; dmoved = Math.abs(dx);
      if (dmoved > 5) { sc.classList.add("dragging"); sc.scrollLeft = drag.l - dx; }
    });
    window.addEventListener("pointerup", function () { if (drag) { drag = null; setTimeout(function () { sc.classList.remove("dragging"); }, 0); } });
    sc.addEventListener("click", function (e) { if (dmoved > 5) { e.preventDefault(); e.stopPropagation(); dmoved = 0; } }, true);
    requestAnimationFrame(function () { goEraInstant(sc, ERA_BY.e6 ? "e6" : ERA9[ERA9.length - 3].k); });
  }
  function goEraInstant(sc, k) { var eh = $('[data-eh="' + k + '"]', sc), c = $(".sw-corner", sc); if (eh && c) sc.scrollLeft = eh.offsetLeft - c.offsetWidth; }

  // ───────────── model 4 · orbit ─────────────
  var ORB = { P: {} };
  function buildOrbit(p) {
    var G4 = [
      { k: "mcu", lanes: ["mcu"], c: A.lanes.mcu.color }, { k: "mcus", lanes: ["mcus"], c: A.lanes.mcus.color }, { k: "anim", lanes: ["anim"], c: A.lanes.anim.color },
      { k: "spider", lanes: ["raimi", "webb", "sony", "sv"], c: A.lanes.raimi.color }, { k: "fox", lanes: ["xmen", "ff", "dp"], c: A.lanes.xmen.color }
    ];
    function tms(t) { var s = dkey(t).split("-"); return +new Date(+s[0], +s[1] - 1, +s[2]); }
    var T0 = +new Date(2000, 0, 1), TD = tms(HUBT);
    function rad(t) { return t.y >= 2027 ? 112 : 150 + (TD - tms(t)) / (TD - T0) * 330; }
    var GAP = 7, groups = G4.map(function (g) { return release.filter(function (t) { return !t.hub && g.lanes.indexOf(t.lane) > -1; }); });
    var total = groups.reduce(function (a, g) { return a + g.length; }, 0), avail = 360 - GAP * G4.length;
    var widths = groups.map(function (g) { return 20 + (avail - 20 * G4.length) * g.length / total; });
    var s = "", a0 = -90 + GAP / 2, DY = { "the-fantastic-four-first-steps": 22, "deadpool-and-wolverine": -10 };
    [2000, 2008, 2013, 2016, 2021, 2023, 2025].forEach(function (y) {
      var r = 150 + (TD - +new Date(y, 0, 1)) / (TD - T0) * 330;
      s += '<circle cx="0" cy="0" r="' + r.toFixed(1) + '" fill="none" stroke="#323b60" stroke-width="1.5" stroke-dasharray="2 6"/>';
      s += '<text x="0" y="' + (-r + 5).toFixed(1) + '" text-anchor="middle" fill="#9198b8" class="o-yr">' + y + "</text>";
    });
    s += '<circle cx="0" cy="0" r="112" fill="none" stroke="#e8b647" stroke-width="1.5" stroke-dasharray="3 7" opacity=".7"/>';
    var arms = "", dots = "", labels = "";
    G4.forEach(function (g, gi) {
      var list = groups[gi], w = widths[gi], pts = [];
      list.forEach(function (t, i) {
        var ang = (a0 + w * (i + 0.5) / list.length) * Math.PI / 180, r = rad(t);
        var x = Math.cos(ang) * r, y = Math.sin(ang) * r; ORB.P[t.id] = [x, y];
        if (t.y < 2027) pts.push(x.toFixed(1) + "," + y.toFixed(1));
        var rr = { e: 10, m: 8, r: 7, c: 6, o: 5, u: 6, q: 6 }[t.imp] || 6, hol = t.imp === "q";
        dots += '<a href="' + turl(t.id) + '" data-id="' + t.id + '"><title>' + esc(t.t) + " (" + t.y + ")</title>" +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="18" fill="transparent"/>' +
          '<circle class="o-dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rr + '" fill="' + (hol ? "#10152a" : laneColor(t)) + '" stroke="' + (hol ? laneColor(t) : "#10152a") + '" stroke-width="' + (hol ? 2.5 : 2) + '"/></a>';
        if (t.imp === "e") {
          var lx = Math.cos(ang) * (r + 16), ly = Math.sin(ang) * (r + 16) + (DY[t.id] || 0), anchor = Math.cos(ang) >= 0 ? "start" : "end";
          labels += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 5).toFixed(1) + '" text-anchor="' + anchor + '" class="o-lbl">' + esc(shortT(t)) + "</text>";
        }
      });
      arms += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + g.c + '" stroke-width="2.5" opacity=".45" stroke-linejoin="round"/>';
      var mid = (a0 + w / 2) * Math.PI / 180, lr = 505, an = Math.abs(Math.cos(mid)) < 0.25 ? "middle" : Math.cos(mid) > 0 ? "start" : "end";
      labels += '<text x="' + (Math.cos(mid) * lr).toFixed(1) + '" y="' + (Math.sin(mid) * lr + 5).toFixed(1) + '" text-anchor="' + an + '" fill="' + g.c + '" class="o-sec">' + esc(A.orbit[g.k]) + "</text>";
      a0 += w + GAP;
    });
    s += arms + '<path class="o-trail" d="" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="6 7" stroke-linejoin="round"/>' + dots + labels;
    s += '<a href="' + turl(HUBT.id) + '" data-id="' + HUBT.id + '"><circle cx="0" cy="0" r="86" fill="#11261b" stroke="#3fcf7e" stroke-width="3"/>' +
      '<text x="0" y="-14" text-anchor="middle" class="o-c1">' + esc(U.orbit_center_k) + "</text>" +
      '<text x="0" y="24" text-anchor="middle" class="o-c2" style="font-size:' + Math.min(34, Math.floor(230 / Math.max(1, U.hub_short.length))) + 'px">' + esc(U.hub_short) + "</text>" +
      '<text x="0" y="48" text-anchor="middle" class="o-c3" style="font-size:' + Math.min(13, Math.floor(215 / Math.max(1, U.hub_date.length))) + 'px">' + esc(U.hub_date) + "</text></a>";
    var legend = "<p><b>" + esc(U.orbit_l1h) + "</b> " + esc(U.orbit_l1) + "</p><p><b>" + esc(U.orbit_l2h) + "</b> " + esc(U.orbit_l2) + "</p><p><b>" + esc(U.orbit_l3h) + "</b> " + esc(U.orbit_l3) + "</p>" +
      '<ul class="o-keys">' + G4.map(function (g) { return '<li><i style="--c:' + g.c + '"></i>' + esc(A.orbit[g.k]) + "</li>"; }).join("") + "</ul><p class=\"o-note\">" + esc(U.orbit_note) + "</p>";
    p.innerHTML = '<div class="wrap"><div class="orbit"><div class="orbit-svg"><svg viewBox="-720 -560 1440 1120" role="img" aria-label="' + esc(U.orbit_aria) + '">' + s + '</svg></div><div class="orbit-legend">' + legend + "</div></div></div>";
    drawTrail();
  }
  function drawTrail() {
    var path = $(".o-trail"); if (!path) return;
    if (!folSet) { path.setAttribute("d", ""); return; }
    var pts = release.filter(function (t) { return folSet[t.id]; }).map(function (t) { return t.hub ? [0, 0] : ORB.P[t.id]; }).filter(Boolean);
    path.setAttribute("d", pts.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" "));
  }

  // ───────────── model 5 · story (scroll drives the chapters) ─────────────
  var STO = { svg: null, g: null, vb: null, anim: 0, k: null, M: null };
  function storyLayout() {
    var LG = 104, TOP = 100, STEP = 176, SW = 160, PADX = 26, pos = {}, cols = [], x = 210;
    var order = ["raimi", "webb", "sony", "sv", "mcu", "mcus", "anim", "ff", "xmen", "dp"];
    function ly(l) { return TOP + order.indexOf(l) * LG + LG / 2; }
    function addCol(key, items) {
      var per = {}; items.forEach(function (t) { (per[t.lane] = per[t.lane] || []).push(t); });
      var maxC = 1; Object.keys(per).forEach(function (k) { maxC = Math.max(maxC, per[k].length); });
      var w = maxC * STEP - (STEP - SW) + PADX * 2;
      Object.keys(per).forEach(function (k) { per[k].forEach(function (t, i) { pos[t.id] = { x: x + PADX + i * STEP + SW / 2, y: ly(t.lane) }; }); });
      cols.push({ key: key, x: x, w: w }); x += w;
    }
    var years = []; titles.forEach(function (t) { if (!t.hub && years.indexOf(t.y) < 0) years.push(t.y); }); years.sort(function (a, b) { return a - b; });
    years.forEach(function (y) { if (y <= HUBT.y) addCol(y, release.filter(function (t) { return !t.hub && t.y === y; })); });
    var hy0 = TOP + 4 * LG + 8, hy1 = TOP + 9 * LG - 8;
    pos[HUBT.id] = { x: x + 150, y: (hy0 + hy1) / 2, hub: { x: x + 40, y: hy0, w: 220, h: hy1 - hy0 } };
    cols.push({ key: "hub", x: x, w: 300 }); x += 300;
    years.forEach(function (y) { if (y > HUBT.y) addCol(y, release.filter(function (t) { return !t.hub && t.y === y; })); });
    var eraR = {};
    cols.forEach(function (c) {
      var k = c.key === "hub" ? "hub" : (function () { var t = release.filter(function (t) { return t.y === c.key && !t.hub; })[0]; return t ? t.e : "next"; })();
      var r = eraR[k] || (eraR[k] = { x0: c.x, x1: c.x + c.w }); r.x0 = Math.min(r.x0, c.x); r.x1 = Math.max(r.x1, c.x + c.w);
    });
    return { pos: pos, W: x + 60, H: TOP + order.length * LG + 24, LG: LG, STEP: STEP, ly: ly, order: order, eraR: eraR, TOP: TOP };
  }
  function buildStory(p) {
    var M = STO.M = storyLayout(), s = "";
    ERA9.forEach(function (e, i) {
      var r = M.eraR[e.k]; if (!r) return;
      s += '<rect x="' + r.x0 + '" y="0" width="' + (r.x1 - r.x0) + '" height="' + M.H + '" fill="' + (e.k === "hub" ? "rgba(63,207,126,.10)" : i % 2 ? "rgba(255,255,255,.025)" : "rgba(255,255,255,0)") + '"/>';
      s += '<text x="' + (r.x0 + 16) + '" y="44" class="s-era' + (e.k === "hub" ? " is-hub" : "") + '">' + esc(e.n) + "</text>";
    });
    M.order.forEach(function (l) {
      var y = M.ly(l), st = release.filter(function (t) { return t.lane === l && !t.hub; });
      var pre = st.filter(function (t) { return t.ri < HUBT.ri; }), post = st.filter(function (t) { return t.ri > HUBT.ri; });
      var hb = M.pos[HUBT.id].hub, conv = CONV_L[l];
      if (pre.length) {
        s += '<line x1="' + M.pos[pre[0].id].x + '" y1="' + y + '" x2="' + M.pos[pre[pre.length - 1].id].x + '" y2="' + y + '" stroke="' + A.lanes[l].color + '" stroke-width="7" stroke-linecap="round"/>';
        if (conv) s += '<line x1="' + M.pos[pre[pre.length - 1].id].x + '" y1="' + y + '" x2="' + hb.x + '" y2="' + y + '" stroke="' + A.lanes[l].color + '" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/>';
      }
      if (post.length) {
        var from = conv ? hb.x + hb.w : (pre.length ? M.pos[pre[pre.length - 1].id].x : M.pos[post[0].id].x);
        s += '<line x1="' + from + '" y1="' + y + '" x2="' + M.pos[post[post.length - 1].id].x + '" y2="' + y + '" stroke="' + A.lanes[l].color + '" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/>';
      }
    });
    var hb = M.pos[HUBT.id].hub;
    s += '<a href="' + turl(HUBT.id) + '" data-id="' + HUBT.id + '" data-era="hub"><rect class="s-hub" x="' + hb.x + '" y="' + hb.y + '" width="' + hb.w + '" height="' + hb.h + '" rx="18"/>' +
      '<text x="' + (hb.x + hb.w / 2) + '" y="' + (hb.y + hb.h / 2 - 10) + '" text-anchor="middle" class="s-hubt">' + esc(U.hub_short) + '</text><text x="' + (hb.x + hb.w / 2) + '" y="' + (hb.y + hb.h / 2 + 24) + '" text-anchor="middle" class="s-hubd">' + esc(U.hub_date) + "</text></a>";
    release.forEach(function (t) {
      if (t.hub) return; var q = M.pos[t.id], hol = t.imp === "q";
      s += '<a href="' + turl(t.id) + '" data-id="' + t.id + '" data-era="' + t.e + '"><title>' + esc(t.t) + "</title>" +
        '<circle class="s-dot" cx="' + q.x + '" cy="' + q.y + '" r="15" fill="' + (hol ? "#10152a" : laneColor(t)) + '" stroke="' + (hol ? laneColor(t) : "#10152a") + '" stroke-width="4"/></a>';
    });
    release.forEach(function (t) { if (!t.hub) s += '<text class="lb" data-i="' + t.imp + '" data-era="' + t.e + '" data-full="' + esc(t.t) + '" x="' + M.pos[t.id].x + '" y="' + (M.pos[t.id].y - 26) + '" text-anchor="middle"></text>'; });
    var steps = A.story.map(function (st, i) {
      var e = ERA9[i]; if (!e) return "";
      var items = release.filter(function (t) { return t.e === e.k; });
      return '<article class="s-step" data-k="' + e.k + '"><span class="kicker">' + esc(U.chapter.replace("{i}", i + 1).replace("{n}", A.story.length)) + " · " + esc(e.yrs) + "</span><h3>" + esc(st.h) + "</h3><p>" + esc(st.p) + '</p><div class="s-chips">' +
        items.map(function (t) { return '<a href="' + turl(t.id) + '" data-id="' + t.id + '" style="--lc:' + laneColor(t) + '">' + esc(t.t) + "</a>"; }).join("") + "</div></article>";
    }).join("");
    p.innerHTML = '<div class="wrap"><div class="story"><div class="s-g"><div class="s-cap"><span data-cap1></span><span data-cap2></span></div><svg viewBox="0 0 ' + M.W + " " + M.H + '" preserveAspectRatio="xMidYMid meet" aria-label="' + esc(U.story_aria) + '">' + s + '</svg></div><div class="s-steps">' + steps + "</div></div></div>";
    STO.svg = $("svg", p); STO.g = $(".s-g", p); STO.vb = [0, 0, M.W, M.H];
    storyGo(ERA9[0].k, true);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { var k = x.target.getAttribute("data-k"); if (k !== STO.k) storyGo(k); } });
      }, { rootMargin: window.innerWidth < 860 ? "-62% 0px -22% 0px" : "-45% 0px -45% 0px" });
      $$(".s-step", p).forEach(function (st) { io.observe(st); });
    }
    window.addEventListener("resize", function () { if (model === "story" && STO.k) storyGo(STO.k, true); });
  }
  function storyTarget(k) {
    var M = STO.M, r = M.eraR[k], b = STO.svg.getBoundingClientRect(), a = b.width / Math.max(1, b.height) || 1.5;
    var x0 = r.x0 - 30, w = r.x1 - r.x0 + 60, y0 = 0, hh = M.H;
    if (w / hh > a) { var nh = w / a; y0 -= (nh - hh) / 2; hh = nh; } else { var nw = hh * a; x0 -= (nw - w) / 2; w = nw; }
    return [x0, y0, w, hh];
  }
  function storyLabels(k, vb) {
    var M = STO.M, b = STO.svg.getBoundingClientRect(); if (!b.width) return;
    var s = b.width / vb[2];
    STO.g.classList.toggle("nolb", s * M.LG < 24);
    STO.svg.style.setProperty("--fs", (12.5 / s).toFixed(1) + "px");
    var RANK = { e: 0, m: 1, r: 2, c: 3, u: 4, o: 5, q: 6 }, placed = {}, cw = 12.5 * 0.56 / s, pad = 10 / s;
    var cand = $$("text.lb", STO.svg).filter(function (t) { t.classList.remove("on"); return t.getAttribute("data-era") === k; });
    cand.sort(function (a, b2) { return RANK[a.getAttribute("data-i")] - RANK[b2.getAttribute("data-i")]; });
    cand.forEach(function (t) {
      var f = t.getAttribute("data-full"), txt = f.length > 24 ? f.slice(0, 23) + "…" : f;
      var w = txt.length * cw, x = +t.getAttribute("x"), y = t.getAttribute("y"), a = x - w / 2, b2 = x + w / 2;
      var row = placed[y] || (placed[y] = []);
      if (row.some(function (q) { return a < q[1] + pad && b2 > q[0] - pad; })) {
        var sh = f.split(/[:—(]/)[0].trim(); if (sh.length > 16) sh = sh.slice(0, 15) + "…";
        w = sh.length * cw; a = x - w / 2; b2 = x + w / 2;
        if (row.some(function (q) { return a < q[1] + pad && b2 > q[0] - pad; })) return;
        txt = sh;
      }
      row.push([a, b2]); t.textContent = txt; t.setAttribute("dy", (-6 / s).toFixed(1)); t.classList.add("on");
    });
    $$("a[data-era]", STO.svg).forEach(function (c) { c.classList.toggle("s-off", c.getAttribute("data-era") !== k); });
  }
  function storyGo(k, instant) {
    if (!STO.svg) return;
    STO.k = k;
    var tg = storyTarget(k), from = STO.vb.slice(), t0 = 0, dur = instant || REDUCE ? 0 : 750;
    cancelAnimationFrame(STO.anim);
    storyLabels(k, tg);
    var e = ERA_BY[k];
    $("[data-cap1]", STO.g).textContent = e.n; $("[data-cap2]", STO.g).textContent = e.yrs;
    $$(".s-step").forEach(function (st) { st.classList.toggle("active", st.getAttribute("data-k") === k); });
    function step(now) {
      if (!t0) t0 = now; var p = dur ? Math.min(1, (now - t0) / dur) : 1, q = 1 - Math.pow(1 - p, 3);
      STO.vb = from.map(function (v, i) { return v + (tg[i] - v) * q; });
      STO.svg.setAttribute("viewBox", STO.vb.map(function (v) { return v.toFixed(1); }).join(" "));
      if (p < 1) STO.anim = requestAnimationFrame(step);
    }
    STO.anim = requestAnimationFrame(step);
  }
  function storyRefresh() { if (STO.k) requestAnimationFrame(function () { storyGo(STO.k, true); }); }

  // ───────────── model 6 · eras in blocks ─────────────
  var eraOpen = null;
  var IMPR = { e: 0, m: 1, r: 2, c: 3, u: 4, o: 5, q: 6 };
  var LANE_ORDER6 = ["mcu", "mcus", "anim", "ff", "xmen", "dp", "raimi", "webb", "sony", "sv"];
  function renderEras(p) {
    p = p || $("#m-eras"); if (!p) return;
    var h = "";
    if (eraOpen === null) {
      h = '<div class="tiles">' + ERA9.map(function (e) {
        var items = release.filter(function (t) { return t.e === e.k; });
        var per = {}; items.forEach(function (t) { per[t.lane] = (per[t.lane] || 0) + 1; });
        var bar = LANE_ORDER6.filter(function (l) { return per[l]; }).map(function (l) { return '<i style="--c:' + A.lanes[l].color + ";flex:" + per[l] + '" title="' + esc(A.lanes[l].label) + ": " + per[l] + '"></i>'; }).join("");
        var top = items.slice().sort(function (a, b) { return IMPR[a.imp] - IMPR[b.imp] || a.ri - b.ri; }).slice(0, 3).map(function (t) { return esc(t.t); }).join(" · ");
        var hits = folSet ? items.filter(function (t) { return folSet[t.id]; }).length : 0;
        var c = fol && chById[fol];
        return '<button type="button" class="tile' + (e.k === "hub" ? " is-hub" : "") + '" data-era="' + e.k + '"><span class="ty">' + esc(e.yrs) + '</span><span class="tn">' + esc(e.n) + '</span><span class="tc">' + items.length + " " + esc(items.length === 1 ? U.title_one : S.results) + '</span><span class="bar6">' + bar + '</span><span class="tt">' + top + "</span>" +
          (c ? '<span class="th">' + esc(c.n) + ": " + (hits ? hits + " " + esc(hits === 1 ? U.title_one : S.results) : esc(U.none_here)) + "</span>" : "") + '<span class="go">' + esc(U.open) + " →</span></button>";
      }).join("") + "</div>";
    } else {
      var e = ERA_BY[eraOpen], prev = ERA9[e.i - 1], next = ERA9[e.i + 1];
      var items = release.filter(function (t) { return t.e === e.k; });
      h = '<div class="fadein"><div class="d6-h"><button type="button" class="btn" data-back>← ' + esc(U.all_eras) + '</button><div class="d6-t"><span class="kicker">' + esc(e.yrs) + "</span><h3>" + esc(e.n) + '</h3></div><div class="d6-nav">' +
        (prev ? '<button type="button" class="btn" data-era="' + prev.k + '">‹ ' + esc(prev.n) + "</button>" : "") + (next ? '<button type="button" class="btn" data-era="' + next.k + '">' + esc(next.n) + " ›</button>" : "") + "</div></div>";
      LANE_ORDER6.forEach(function (l) {
        var li = items.filter(function (t) { return t.lane === l; }); if (!li.length) return;
        h += '<div class="d6-lane" style="--lc:' + A.lanes[l].color + '"><p>' + esc(A.lanes[l].label) + '</p><div class="d6-cards">' + li.map(function (t) {
          return '<a class="d6-card" href="' + turl(t.id) + '" data-id="' + t.id + '" style="--lc:' + laneColor(t) + '"><span class="kicker">' + esc(t.dlong) + " · " + esc(A.types[t.type]) + "</span><b>" + esc(t.t) + '</b><span class="d6-i">' + impDot(t) + esc(impLabel(t.imp)) + '</span><span class="d6-w">' + esc(t.why) + '</span><i class="d6-ok" aria-hidden="true">' + ICON_CHECK + "</i></a>";
        }).join("") + "</div></div>";
      });
      h += "</div>";
    }
    p.innerHTML = '<div class="wrap">' + h + "</div>";
    $$("[data-era],[data-back]", p).forEach(function (b) {
      b.addEventListener("click", function () {
        eraOpen = b.hasAttribute("data-back") ? null : b.getAttribute("data-era");
        renderEras(p);
        var top = p.getBoundingClientRect().top;
        if (top < 70) p.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
        var f = $(eraOpen === null ? '[data-era="' + b.getAttribute("data-era") + '"], .tile' : "[data-back]", p); if (f) f.focus({ preventScroll: true });
      });
    });
    paintStage();
  }

  // ───────────── follow a character ─────────────
  function initFollowUI() {
    var sel = $("#follow"); if (!sel) return;
    sel.addEventListener("change", function () { setFollow(sel.value || null); });
  }
  function setFollow(id) {
    if (!id) { fol = null; folSet = null; afterFollow(); return; }
    loadChars().then(function () {
      var c = chById[id]; if (!c) return;
      fol = id; folSet = {};
      c.apps.forEach(function (a) { folSet[a[0]] = 1; });
      if (c.dd && c.dd.s === "confirmed" && HUBT) folSet[HUBT.id] = 1;
      afterFollow();
    });
  }
  function afterFollow() {
    var sel = $("#follow"); if (sel) sel.value = fol || "";
    var bar = $("#follow-bar");
    if (bar) {
      if (!fol) { bar.hidden = true; bar.innerHTML = ""; }
      else {
        var c = chById[fol], n = Object.keys(folSet).length;
        bar.innerHTML = '<span class="fb-dot" aria-hidden="true"></span><span class="fb-t">' + esc(U.following) + " <b>" + esc(c.n) + "</b>" + (c.h ? " · " + esc(c.h) : "") + " · " + n + " " + esc(n === 1 ? U.title_one : S.results) + "</span>" +
          '<a href="' + curl(fol) + '" data-cid="' + fol + '">' + esc(U.see_profile) + '</a><button type="button" class="btn" data-unfollow>' + esc(U.stop) + "</button>";
        bar.hidden = false;
        $("[data-unfollow]", bar).addEventListener("click", function () { setFollow(null); });
      }
    }
    applyFilters();
    if (model === "eras" && eraOpen === null && built.eras) renderEras();
    if (MODE !== "preview" && A.page === "home") {
      try { var u = new URL(location.href); if (fol) u.searchParams.set("follow", fol); else u.searchParams.delete("follow"); history.replaceState(history.state, "", u); } catch (e) {}
    }
  }

  // ───────────── filters (models + index) ─────────────
  var F = { group: "all", ess: false, q: "", sort: "release" };
  var GROUPS = { all: null, mcu: ["mcu", "mcus"], xmen: ["xmen", "dp"], spider: ["raimi", "webb", "sony", "sv"], ff: ["ff"], anim: ["anim"] };
  function match(t) {
    if (F.group !== "all" && GROUPS[F.group].indexOf(t.lane) < 0) return false;
    if (F.ess && t.imp !== "e") return false;
    if (F.q) {
      var names = CH && chByTitle[t.id] ? chByTitle[t.id].map(function (id) { var c = chById[id]; return c.n + " " + (c.h || ""); }).join(" ") : "";
      var hay = norm([t.t, t.alt.join(" "), t.cast, t.foe, t.y, names].join(" "));
      if (hay.indexOf(norm(F.q)) < 0) return false;
    }
    return true;
  }
  function applyFilters() {
    var n = 0;
    paintStage();
    titles.forEach(function (t) {
      var ok = match(t);
      var listed = ok && !(F.sort === "chrono" && t.ci < 0) && (!folSet || !!folSet[t.id]);
      if (listed) n++;
      var card = $('#cards [data-id="' + t.id + '"]'); if (card) card.hidden = !listed;
    });
    var c = $("#count"); if (c) c.textContent = n + " " + S.results;
    var em = $("#empty"); if (em) em.hidden = n > 0;
  }
  function initIndex() {
    $$("[data-group]").forEach(function (b) {
      b.addEventListener("click", function () {
        F.group = b.getAttribute("data-group");
        $$("[data-group]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        applyFilters();
      });
    });
    var ess = $("#ess"); if (ess) ess.addEventListener("change", function () { F.ess = ess.checked; applyFilters(); });
    var q = $("#q"); if (q) q.addEventListener("input", function () { F.q = q.value.trim(); applyFilters(); if (F.q && !CH) loadChars().then(applyFilters); });
    var srt = $("#sort");
    if (srt) srt.addEventListener("change", function () {
      F.sort = srt.value;
      var wrap = $("#cards"), cards = $$(".card", wrap);
      cards.sort(function (a, b) {
        var ta = byId[a.getAttribute("data-id")], tb = byId[b.getAttribute("data-id")];
        if (F.sort === "chrono") { var ca = ta.ci < 0 ? 999 + ta.ri : ta.ci, cb = tb.ci < 0 ? 999 + tb.ri : tb.ci; return ca - cb; }
        return ta.ri - tb.ri;
      }).forEach(function (c) { wrap.appendChild(c); });
      applyFilters();
    });
    var sp = $("#spoil");
    if (sp) { sp.checked = spoilers; sp.addEventListener("change", function () { spoilers = sp.checked; set("spoilers", spoilers); }); }
    titles.forEach(function (t) { if (status[t.id] === "seen") refreshStatusUI(t.id); });
    applyFilters();
  }
  function paintRoutes() { titles.forEach(function (t) { if (status[t.id]) refreshStatusUI(t.id); }); }

  // ───────────── characters index page ─────────────
  function initCharIndex() {
    var box = $("#chars"), q = $("#cq"), dd = $("#cdd"), fam = "all";
    var cards = $$(".ccard", box);
    function run() {
      var s = norm(q ? q.value.trim() : ""), n = 0;
      cards.forEach(function (c) {
        var ok = (fam === "all" || c.getAttribute("data-fam") === fam) && (!dd || !dd.checked || c.getAttribute("data-dd") === "confirmed") && (!s || c.getAttribute("data-s").indexOf(s) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      var cn = $("#ccount"); if (cn) cn.textContent = n + " " + U.characters_n;
      var em = $("#cempty"); if (em) em.hidden = n > 0;
    }
    $$("[data-fam]", $(".cfilters") || document).forEach(function (b) {
      if (!b.matches("button")) return;
      b.addEventListener("click", function () {
        fam = b.getAttribute("data-fam");
        $$(".cfilters [data-fam]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        run();
      });
    });
    if (q) q.addEventListener("input", run);
    if (dd) dd.addEventListener("change", run);
    run();
  }

  // ───────────── drawer (titles and characters) ─────────────
  var lastFocus = null, current = null, currentChar = null;
  function initDrawer() {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      var inApp = MODE === "preview" || A.page === "home" || A.page === "watch";
      var c = e.target.closest && e.target.closest("a[data-cid]");
      if (c && (MODE === "preview" || A.page === "home")) { e.preventDefault(); openChar(c.getAttribute("data-cid")); return; }
      var a = e.target.closest && e.target.closest("a[data-id]");
      if (!a || !inApp) return;
      if (!byId[a.getAttribute("data-id")]) return;
      e.preventDefault(); openDrawer(a.getAttribute("data-id"));
    });
    var scrim = $("#scrim"), dr = $("#drawer"); if (!dr) return;
    scrim.addEventListener("click", closeDrawer);
    $("[data-close]", dr).addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr.classList.contains("on")) closeDrawer(); });
    $("[data-share]", dr).addEventListener("click", share);
  }
  function fact(k, v) { return v ? "<div><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>" : ""; }
  function showDrawer(dr) {
    dr.classList.add("on"); dr.setAttribute("aria-hidden", "false"); $("#scrim").classList.add("on");
    setTimeout(function () { $("[data-close]", dr).focus(); }, 30);
  }
  function openDrawer(id, silent) {
    var t = byId[id], dr = $("#drawer"); if (!t || !dr) return;
    if (!dr.classList.contains("on")) lastFocus = document.activeElement;
    current = id; currentChar = null;
    var i = release.indexOf(t), prev = release[i - 1], next = release[i + 1];
    var imp = A.imp[t.imp], lane = laneOf(t);
    var links = (t.links || []).map(function (l) { var x = byId[l]; return x ? '<a href="' + turl(x.id) + '" data-id="' + x.id + '"><i class="dot" style="--c:' + A.lanes[x.lane].color + '"></i>' + esc(x.t) + "</a>" : ""; }).join("");
    var post = t.post ? (spoilers
      ? '<div class="spoiler"><div class="veil"><span>' + esc(S.spoiler_hidden) + '</span><button type="button" data-reveal>' + esc(S.reveal) + '</button></div><p hidden>' + esc(t.post) + "</p></div>"
      : "<p>" + esc(t.post) + "</p>") : "";
    $(".drawer-body", dr).innerHTML =
      '<div><div class="kicker" style="color:' + lane.color + '">' + esc(lane.label) + " · " + esc(earthLabel(t)) + "</div>" +
      '<h2 id="drawer-title" style="margin-top:8px">' + esc(t.t) + "</h2>" +
      (t.alt.length ? '<div class="alt">' + esc(t.alt.join(" · ")) + "</div>" : "") + "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:8px"><span class="pill" style="--c:' + imp.color + '"><i class="dot ' + (t.imp === "q" ? "hollow" : "") + '" style="--c:' + imp.color + '"></i>' + esc(S.need) + " " + esc(imp.label) + "</span></div>" +
      '<dl class="facts">' + fact(S.release, t.dlong || String(t.y)) + fact(S.type, A.types[t.type]) + fact(S.studio, t.studio) + fact(S.phase, t.phase ? String(t.phase) : "") + "</dl>" +
      '<div class="blk"><h3>' + esc(S.synopsis) + "</h3><p>" + esc(t.syn) + "</p></div>" +
      '<div class="blk"><h3>' + esc(S.why) + "</h3><p>" + esc(t.why) + "</p></div>" +
      '<div class="blk"><h3>' + esc(S.heroes) + "</h3><p>" + esc(t.cast) + "</p>" + (t.foe && t.foe !== "—" ? '<h3 style="margin-top:12px">' + esc(S.foe) + "</h3><p>" + esc(t.foe) + "</p>" : "") + "</div>" +
      '<div class="blk" data-tchars hidden></div>' +
      (post ? '<div class="blk"><h3>' + esc(S.post) + "</h3>" + post + "</div>" : "") +
      (links ? '<div class="blk"><h3>' + esc(S.connections) + '</h3><div class="links">' + links + "</div></div>" : "") +
      '<div class="blk" data-sid="' + t.id + '"><h3>' + esc(S.status) + '</h3><div class="status">' +
      A.statuses.map(function (s) { return '<button type="button" data-s="' + s.k + '" aria-pressed="' + (status[t.id] === s.k) + '">' + esc(s.label) + "</button>"; }).join("") + "</div></div>" +
      '<div class="pager">' + (prev ? '<button type="button" data-go="' + prev.id + '"><span>' + esc(S.prev) + "</span>" + esc(prev.t) + "</button>" : "<span></span>") +
      (next ? '<button type="button" data-go="' + next.id + '"><span>' + esc(S.next) + "</span>" + esc(next.t) + "</button>" : "") + "</div>";
    var body = $(".drawer-body", dr);
    body.scrollTop = 0;
    $$("[data-s]", body).forEach(function (b) { b.addEventListener("click", function () { setStatus(t.id, b.getAttribute("data-s")); }); });
    $$("[data-go]", body).forEach(function (b) { b.addEventListener("click", function () { openDrawer(b.getAttribute("data-go")); }); });
    var rv = $("[data-reveal]", body); if (rv) rv.addEventListener("click", function () { rv.parentNode.hidden = true; rv.parentNode.nextElementSibling.hidden = false; });
    loadChars().then(function () {
      if (current !== id) return;
      var box = $("[data-tchars]", body), ids = chByTitle[id]; if (!box || !ids || !ids.length) return;
      var RR = { lead: 0, support: 1, cameo: 2, post: 3 };
      var list = ids.map(function (cid) { var c = chById[cid], a = c.apps.filter(function (x) { return x[0] === id; })[0]; return { c: c, r: RR[a[2]] == null ? 4 : RR[a[2]] }; })
        .sort(function (a, b) { return a.r - b.r || a.c.n.localeCompare(b.c.n); });
      box.innerHTML = "<h3>" + esc(U.characters_here) + '</h3><div class="links">' + list.map(function (x) {
        return '<a href="' + curl(x.c.id) + '" data-cid="' + x.c.id + '"><i class="dot" style="--c:' + (A.fam[x.c.g] ? A.fam[x.c.g].color : "#9198b8") + '"></i>' + esc(x.c.n) + "</a>";
      }).join("") + "</div>";
      box.hidden = false;
    });
    var full = $("[data-full]", dr);
    if (full) { if (MODE === "preview") full.hidden = true; else full.href = turl(t.id); }
    showDrawer(dr);
    if (MODE === "preview") { if (location.hash !== "#t-" + id) history.replaceState(history.state, "", "#t-" + id); }
    else if (A.page === "home" && !silent) { var u = new URL(location.href); u.searchParams.set("t", id); history.replaceState(history.state, "", u); }
    if (POS[id] && vp && live) focusOn(POS[id].cx + (innerWidth > 900 ? 240 / view.k : 0), POS[id].cy, Math.max(view.k, 0.75));
  }
  function openChar(id) {
    loadChars().then(function () {
      var c = chById[id], dr = $("#drawer"); if (!c || !dr) return;
      if (!dr.classList.contains("on")) lastFocus = document.activeElement;
      current = null; currentChar = id;
      var fam = A.fam[c.g] || { label: "", color: "#9198b8" };
      var apps = c.apps.filter(function (a) { return byId[a[0]]; }).sort(function (a, b) { return byId[a[0]].ri - byId[b[0]].ri; });
      var ddCls = { confirmed: "#3fcf7e", reported: "#ffd84a", none: "#8a8fa8" }[c.dd.s] || "#8a8fa8";
      var vers = c.v.map(function (v) { return "<li><b>" + esc(v[0] || "—") + "</b>" + (v[1] ? " · " + esc(A.earthWord + v[1]) : "") + (v[2] === "voice" && v[0] ? " · " + esc(U.voice) : "") + (v[3] ? '<span class="cnote">' + esc(v[3]) + "</span>" : "") + "</li>"; }).join("");
      var list = apps.map(function (a) {
        var t = byId[a[0]], v = c.v[a[1]];
        return '<li><a href="' + turl(t.id) + '" data-id="' + t.id + '">' + esc(t.t) + '</a><span class="cmeta">' + esc(t.y) + " · " + esc(U.roles[a[2]] || a[2]) + (c.v.length > 1 && v && v[0] ? " · " + esc(v[0]) : "") + (a[3] ? " · " + esc(a[3]) : "") + "</span></li>";
      }).join("");
      var isHome = $("#atlas") && $("#follow");
      $(".drawer-body", dr).innerHTML =
        '<div><div class="kicker" style="color:' + fam.color + '">' + esc(U.character) + " · " + esc(fam.label) + "</div>" +
        '<h2 id="drawer-title" style="margin-top:8px">' + esc(c.n) + "</h2>" + (c.h ? '<div class="alt">' + esc(c.h) + "</div>" : "") + "</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:8px"><span class="pill pwrap" style="--c:' + ddCls + '"><i class="dot" style="--c:' + ddCls + '"></i>' + esc(U.dd_label) + " " + esc(U.dd[c.dd.s] || "") + "</span>" +
        '<span class="pill" style="--c:#9198b8">' + apps.length + " " + esc(apps.length === 1 ? U.title_one : S.results) + "</span></div>" +
        (c.b ? '<div class="blk"><p>' + esc(c.b) + "</p></div>" : "") +
        (c.dd.note ? '<div class="blk"><h3>' + esc(U.dd_label) + "</h3><p>" + esc(c.dd.note) + "</p></div>" : "") +
        '<div class="blk"><h3>' + esc(U.actors) + '</h3><ul class="clist2">' + vers + "</ul></div>" +
        '<div class="blk"><h3>' + esc(U.appearances) + '</h3><ol class="clist2">' + list + "</ol></div>" +
        (c.deb || (c.tm && c.tm.length) ? '<dl class="facts">' + (c.deb ? fact(U.debut, c.deb) : "") + (c.tm && c.tm.length ? fact(U.teams, c.tm.join(", ")) : "") + "</dl>" : "") +
        (isHome ? '<button type="button" class="btn primary" data-follow-me>' + esc(U.follow_on_map) + "</button>" : "");
      var body = $(".drawer-body", dr); body.scrollTop = 0;
      var fb = $("[data-follow-me]", body);
      if (fb) fb.addEventListener("click", function () {
        setFollow(id); closeDrawer();
        var top = $("#atlas-top"); if (top) top.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
      });
      var full = $("[data-full]", dr);
      if (full) { if (MODE === "preview") full.hidden = true; else { full.hidden = false; full.href = curl(id); } }
      showDrawer(dr);
      if (MODE === "preview") { if (location.hash !== "#c-" + id) history.replaceState(history.state, "", "#c-" + id); }
    });
  }
  function closeDrawer() {
    var dr = $("#drawer"); dr.classList.remove("on"); dr.setAttribute("aria-hidden", "true"); $("#scrim").classList.remove("on");
    if (MODE === "preview") { if (/^#[tc]-/.test(location.hash)) history.replaceState(history.state, "", "#" + (A.viewNow || "home")); }
    else if (A.page === "home") { var u = new URL(location.href); u.searchParams.delete("t"); history.replaceState(history.state, "", u); }
    current = null; currentChar = null; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function toast(msg) { var t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, 2200); }
  function share() {
    var name, path;
    if (currentChar && chById[currentChar]) { name = chById[currentChar].n; path = A.paths.character + currentChar + "/"; }
    else { var t = byId[current]; if (!t) return; name = t.t; path = A.paths.title + t.id + "/"; }
    var url = MODE === "preview" ? A.siteUrl + path : location.origin + path;
    if (navigator.share && MODE !== "preview") { navigator.share({ title: name, url: url }).catch(function () {}); return; }
    var done = function () { toast(S.copied); };
    var fail = function () {
      var box = $(".drawer-body"); var inp = document.createElement("input");
      inp.className = "copybox"; inp.value = url; inp.readOnly = true; box.insertBefore(inp, box.firstChild); inp.select();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fail); else fail();
  }

  // ───────────── checklist ─────────────
  function paintMeters() {
    var n = counts();
    var a = $("#m-all"), e = $("#m-ess");
    if (a) { $("b", a).textContent = n.seen + "/" + n.total; $("i", a).style.width = (n.seen / n.total * 100) + "%"; }
    if (e) { $("b", e).textContent = n.essSeen + "/" + n.ess; $("i", e).style.width = (n.essSeen / n.ess * 100) + "%"; }
  }
  function initChecklist() {
    $$("#clist [data-sid]").forEach(function (row) {
      var id = row.getAttribute("data-sid");
      $$("[data-s]", row).forEach(function (b) {
        b.setAttribute("aria-pressed", status[id] === b.getAttribute("data-s") ? "true" : "false");
        b.addEventListener("click", function () { setStatus(id, b.getAttribute("data-s")); });
      });
    });
    var reset = $("#reset"), confirmBox = $("#reset-confirm");
    if (reset && confirmBox) {
      reset.addEventListener("click", function () { confirmBox.hidden = false; });
      $("[data-yes]", confirmBox).addEventListener("click", function () {
        status = {}; set("status", status); titles.forEach(function (t) { refreshStatusUI(t.id); }); initProgressChip(); confirmBox.hidden = true;
      });
      $("[data-no]", confirmBox).addEventListener("click", function () { confirmBox.hidden = true; });
    }
    paintMeters();
  }

  // ───────────── preview SPA views ─────────────
  function initViews() {
    function homeView() { if (!A.viewNow) { A.viewNow = "home"; $$("[data-view]").forEach(function (s) { s.hidden = s.getAttribute("data-view") !== "home"; }); } }
    function show() {
      var h = (location.hash || "#home").slice(1);
      if (!/^[A-Za-z0-9_-]*$/.test(h)) h = "home";
      if (/^t-/.test(h)) { homeView(); var id = h.slice(2); if (byId[id]) openDrawer(id, true); return; }
      if (/^c-/.test(h)) { homeView(); openChar(h.slice(2)); return; }
      if (!$('[data-view="' + h + '"]') && h && document.getElementById(h)) { homeView(); document.getElementById(h).scrollIntoView(); return; }
      var v = $('[data-view="' + h + '"]') ? h : "home";
      A.viewNow = v;
      $$("[data-view]").forEach(function (s) { s.hidden = s.getAttribute("data-view") !== v; });
      $$(".nav a").forEach(function (a) { if (a.getAttribute("href") === "#" + v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      var n = $(".nav"); if (n) n.classList.remove("open");
      window.scrollTo(0, 0);
      if (v === "home") { if (model === "metro") metroRefresh(); if (model === "story") storyRefresh(); }
    }
    window.addEventListener("hashchange", show);
    show();
  }

  // ───────────── start ─────────────
  if (A.data) boot(A.data);
  else fetch(A.dataUrl).then(function (r) { return r.json(); }).then(boot).catch(function () {});
})();
