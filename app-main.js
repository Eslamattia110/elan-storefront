/* Eslam & Ahmed — app.js */
(function () {
  "use strict";

  var CONFIG = window.CONFIG, ITEMS = window.ITEMS, SECTIONS = window.SECTIONS;
  var app = document.getElementById("app");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function money(n) { return CONFIG.currency + " " + n.toLocaleString("en-US"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function uniqueItems(sec) {
    var seen = {}, out = [];
    sec.looks.forEach(function (l) {
      l.pins.forEach(function (p) { if (!seen[p.item]) { seen[p.item] = 1; out.push(p.item); } });
    });
    return out;
  }
  function findLookWithItem(sec, itemId) {
    for (var i = 0; i < sec.looks.length; i++) if (sec.looks[i].pins.some(function (p) { return p.item === itemId; })) return i;
    return 0;
  }

  /* ---------------- bag ---------------- */
  var BAG_KEY = "elan-bag-v1";
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem(BAG_KEY) || "[]") || []; } catch (e) { bag = []; }
  function saveBag() { try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (e) {} paintCount(); }
  function paintCount() {
    var n = bag.reduce(function (a, b) { return a + b.qty; }, 0);
    $("#bag-count").textContent = n;
  }
  function addToBag(itemId, size) {
    var key = itemId + "|" + size;
    var row = bag.filter(function (b) { return b.key === key; })[0];
    if (row) row.qty += 1; else bag.push({ key: key, item: itemId, size: size, qty: 1 });
    saveBag();
    toast(ITEMS[itemId].name + " added");
  }
  function removeRow(key) { bag = bag.filter(function (b) { return b.key !== key; }); saveBag(); renderBag(); }

  function bagTotals() {
    var subtotal = 0;
    bag.forEach(function (b) { subtotal += (ITEMS[b.item].price || 0) * b.qty; });
    var discount = 0;
    SECTIONS.forEach(function (sec) {
      sec.looks.forEach(function (l) {
        if (l.pins.length < 2) return;
        var ids = l.pins.map(function (p) { return p.item; });
        var all = ids.every(function (id) { return bag.some(function (b) { return b.item === id; }); });
        if (!all) return;
        var sum = 0;
        ids.forEach(function (id) { sum += ITEMS[id].price; });
        discount += Math.round(sum * CONFIG.setDiscountPct / 100);
      });
    });
    return { subtotal: subtotal, discount: discount, total: Math.max(0, subtotal - discount) };
  }

  /* ---------------- toast ---------------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200);
  }

  /* ---------------- bag dialog ---------------- */
  var dlg = $("#bag-dialog");
  function renderBag() {
    var body = $("#bag-body");
    if (!bag.length) {
      body.innerHTML = '<p class="bag-empty">Your bag is empty. Walk a runway and tap a number.</p>';
      return;
    }
    var rows = bag.map(function (b) {
      var it = ITEMS[b.item];
      return '<div class="bag-row">' +
        '<img src="' + it.img + '" alt="">' +
        '<div><h3>' + esc(it.name) + '</h3><p>' + esc(it.ar) + ' · ' + esc(b.size) + ' · ×' + b.qty + '</p><p>' + money(it.price * b.qty) + '</p></div>' +
        '<button data-remove="' + b.key + '" aria-label="Remove">×</button>' +
        '</div>';
    }).join("");
    var t = bagTotals();
    var html = rows + '<div class="bag-totals">' +
      '<div><span>Subtotal</span><span>' + money(t.subtotal) + '</span></div>' +
      (t.discount ? '<div class="disc"><span>Complete-look discount</span><span>− ' + money(t.discount) + '</span></div>' : '') +
      '<div class="tot"><span>Total</span><span>' + money(t.total) + '</span></div>' +
      '</div>' +
      '<p class="bag-note">' + (t.total >= CONFIG.freeDeliveryFrom ? "Free delivery on this order." : "Delivery is free from " + money(CONFIG.freeDeliveryFrom) + ".") + ' Cash on delivery. Your order opens in WhatsApp so you can send it with your address.</p>' +
      '<button class="btn btn--solid" id="send-order" style="margin-top:14px">Send order on WhatsApp</button>';
    body.innerHTML = html;
    $("#send-order").addEventListener("click", sendOrder);
    $$("[data-remove]", body).forEach(function (b) {
      b.addEventListener("click", function () { removeRow(b.getAttribute("data-remove")); });
    });
  }
  function sendOrder() {
    var t = bagTotals();
    var lines = ["طلب جديد من " + CONFIG.brand, ""];
    bag.forEach(function (b) {
      var it = ITEMS[b.item];
      lines.push(b.qty + "× " + it.name + " (" + b.size + ") — " + money(it.price * b.qty));
    });
    lines.push("");
    if (t.discount) lines.push("خصم اللوك الكامل: − " + money(t.discount));
    lines.push("الإجمالي: " + money(t.total));
    lines.push("");
    lines.push("الاسم:");
    lines.push("العنوان:");
    lines.push("التليفون:");
    var url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank");
  }
  $("#open-bag").addEventListener("click", function () {
    renderBag();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  $("#close-bag").addEventListener("click", function () { dlg.close ? dlg.close() : dlg.removeAttribute("open"); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------------- chrome ---------------- */
  function paintChrome(activeId) {
    $("#brand-name").textContent = CONFIG.brand;
    $("#foot-brand").textContent = CONFIG.brand;
    $("#announce-text").textContent = CONFIG.announcement;
    $("#year").textContent = new Date().getFullYear();
    $("#site-nav").innerHTML = SECTIONS.map(function (s) {
      return '<a href="#/' + s.id + '" class="' + (s.id === activeId ? "is-active" : "") + '">' + esc(s.title) + '</a>';
    }).join("");
    $("#foot-nav").innerHTML = SECTIONS.map(function (s) {
      return '<a href="#/' + s.id + '">' + esc(s.title) + ' — ' + esc(s.ar) + '</a>';
    }).join("");
    $("#foot-wa").href = "https://wa.me/" + CONFIG.whatsapp;
    paintCount();
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    paintChrome(null);
    var cards = SECTIONS.map(function (s, i) {
      var look = s.looks[i % s.looks.length];
      return '<a class="cat" href="#/' + s.id + '">' +
        '<span class="cat__go">↗</span>' +
        '<span class="cat__img"><img src="' + look.model + '" alt="' + esc(s.title) + '"></span>' +
        '<span class="cat__txt"><h2>' + esc(s.title) + ' <span>' + esc(s.ar) + '</span></h2>' +
        '<p>' + s.looks.length + ' looks · ' + uniqueItems(s).length + ' pieces</p></span>' +
        '</a>';
    }).join("");

    app.innerHTML =
      '<section class="home-hero">' +
        '<p class="eyebrow">Fall / Winter 26 · القاهرة</p>' +
        '<h1>Dress the <em>whole</em> story.</h1>' +
        '<p class="lede">أربع أقسام، وكل قسم رول كامل. اسحب الاستيج، دوس على الرقم اللي على الموديل، وشوف القطعة وسعرها ومقاساتها. اختار اللوك كله وخد ١٥٪.</p>' +
      '</section>' +
      '<section class="cats" aria-label="Sections">' + cards + '</section>' +
      '<section class="how">' +
        '<h2>Three taps from look to bag.</h2>' +
        '<div class="how-grid">' +
          '<div class="how-step"><span>01</span><h3>Pick a section</h3><p>رجالي، حريمي، أحذية رجالي، أحذية حريمي. كل قسم له رول لوحده.</p></div>' +
          '<div class="how-step"><span>02</span><h3>Walk the runway</h3><p>اسحب الاستيج يمين وشمال. الرقم على الموديل بيفتح القطعة: اللون، الخامة، السعر، والمقاسات.</p></div>' +
          '<div class="how-step"><span>03</span><h3>Build your bag</h3><p>ضيف القطعة أو اللوك كله — اللوك الكامل عليه ١٥٪، والأوردر بيوصلك على واتساب.</p></div>' +
        '</div>' +
      '</section>';
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* ---------------- section ---------------- */
  var stageState = null;

  function lookCard(l, i) {
    var pins = l.pins.map(function (p, j) {
      return '<button class="pin" data-look="' + i + '" data-piece="' + j + '" style="--x:' + p.x + '%;--y:' + p.y + '%" aria-label="Piece ' + (j + 1) + '">' + (j + 1) + '</button>';
    }).join("");
    return '<div class="look" data-i="' + i + '">' +
      '<img class="look__model" src="' + l.model + '" alt="' + esc(l.name) + '">' +
      pins +
      '<div class="look__tag"><b>' + esc(l.name) + '</b><i>' + esc(l.ar) + '</i></div>' +
      '</div>';
  }

  function renderSection(sec) {
    paintChrome(sec.id);
    var items = uniqueItems(sec);
    var rail = items.map(function (id) {
      return '<button class="rail__item" data-item="' + id + '"><img src="' + ITEMS[id].img + '" alt=""><span>' + esc(ITEMS[id].name) + '</span></button>';
    }).join("");
    var grid = items.map(function (id) {
      var it = ITEMS[id];
      return '<button class="card" data-item="' + id + '">' +
        '<img src="' + it.img + '" alt="">' +
        '<span class="card__body"><p class="card__name">' + esc(it.name) + '</p>' +
        '<p class="card__meta">' + esc(it.color) + ' · ' + esc(it.material) + '</p>' +
        '<p class="card__price">' + money(it.price) + '</p></span></button>';
    }).join("");

    app.innerHTML =
      '<section class="section-head">' +
        '<nav class="crumbs"><a href="#/">Home</a><span>/</span><span>' + esc(sec.title) + '</span></nav>' +
        '<p class="eyebrow">' + (sec.kind === "clothing" ? "Clothing" : "Shoes") + ' · ' + sec.looks.length + ' looks · ' + items.length + ' pieces</p>' +
        '<h1>' + esc(sec.title) + ' <span class="ar">' + esc(sec.ar) + '</span></h1>' +
        '<p class="lede">' + esc(sec.blurb) + '</p>' +
      '</section>' +
      '<section class="stage-wrap">' +
        '<div class="stage" id="stage">' +
          '<div class="stage__track" id="track">' + sec.looks.map(lookCard).join("") + '</div>' +
          '<div class="stage__foot"><span>← Drag to walk →</span>' +
            '<div class="stage__dots" id="dots">' + sec.looks.map(function (_, i) { return '<i class="' + (i === 0 ? "is-on" : "") + '"></i>'; }).join("") + '</div>' +
            '<span>' + sec.looks.length + ' looks</span></div>' +
        '</div>' +
        '<aside class="panel" id="panel" aria-live="polite"></aside>' +
      '</section>' +
      '<section class="rail"><div class="rail__head"><h2>Every piece in ' + esc(sec.title) + '</h2><p>Hover to spotlight · tap to open</p></div>' +
        '<div class="rail__arc" id="rail">' + rail + '</div></section>' +
      '<section class="gridsec"><div class="gridsec__head"><h2>Shuffle the rail</h2><button class="shuffle" id="shuffle">⤨ Shuffle</button></div>' +
        '<div class="grid" id="grid">' + grid + '</div></section>';

    initStage(sec);
    initRail(sec);
    $$("#grid [data-item]").forEach(function (b) { b.addEventListener("click", function () { focusItem(sec, b.getAttribute("data-item")); }); });
    $$("#rail [data-item]").forEach(function (b) { b.addEventListener("click", function () { focusItem(sec, b.getAttribute("data-item")); }); });
    $("#shuffle").addEventListener("click", function () {
      var g = $("#grid"), kids = $$(".card", g);
      for (var i = kids.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = kids[i]; kids[i] = kids[j]; kids[j] = t; }
      kids.forEach(function (k) { k.style.animation = "none"; g.appendChild(k); void k.offsetWidth; k.style.animation = ""; });
    });
    window.scrollTo(0, 0);
  }

  function focusItem(sec, itemId) {
    var i = findLookWithItem(sec, itemId);
    selectLook(sec, i);
    var pj = sec.looks[i].pins.findIndex(function (p) { return p.item === itemId; });
    if (pj >= 0) flashPiece(pj);
    var panel = $("#panel");
    if (panel && window.innerWidth <= 900) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function flashPiece(j) {
    var el = $('.piece[data-piece="' + j + '"]');
    if (!el) return;
    el.classList.add("is-flash");
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(function () { el.classList.remove("is-flash"); }, 1400);
  }

  /* ---------------- stage ---------------- */
  function initStage(sec) {
    var stage = $("#stage"), track = $("#track");
    var cards = $$(".look", track);
    var n = cards.length;
    var sizes = {};      // per-look selected sizes
    var idx = 0, offset = 0, dragging = false, moved = false, startX = 0, startOffset = 0;

    function metrics() {
      var w = cards[0].getBoundingClientRect().width;
      var cs = getComputedStyle(track);
      var gap = parseFloat(cs.columnGap || cs.gap) || 0;
      return { w: w, gap: gap };
    }
    function centerFor(i) {
      var m = metrics(), vw = stage.clientWidth;
      return (vw - m.w) / 2 - i * (m.w + m.gap);
    }
    function clampOff(o) {
      var hi = centerFor(0), lo = centerFor(n - 1);
      return Math.max(lo, Math.min(hi, o));
    }
    function apply(off, animate) {
      offset = off;
      track.style.transition = animate ? "" : "none";
      track.style.transform = "translate3d(" + off + "px,0,0)";
      var m = metrics(), vw = stage.clientWidth;
      cards.forEach(function (c, i) {
        var cx = off + i * (m.w + m.gap) + m.w / 2;
        var d = (cx - vw / 2) / (vw * 0.6);
        d = Math.max(-1.4, Math.min(1.4, d));
        var ad = Math.abs(d);
        c.style.transform = "perspective(1500px) rotateY(" + (-d * 16).toFixed(2) + "deg) translateZ(" + (-ad * 70).toFixed(1) + "px) scale(" + (1 - ad * 0.07).toFixed(3) + ")";
        c.style.opacity = (1 - Math.min(ad * 0.32, 0.5)).toFixed(2);
        c.classList.toggle("is-active", i === idx);
      });
    }
    function select(i) {
      idx = Math.max(0, Math.min(n - 1, i));
      apply(centerFor(idx), true);
      $$("#dots i").forEach(function (d, k) { d.classList.toggle("is-on", k === idx); });
      renderPanel(sec, idx, sizes);
    }
    stageState = { select: select };

    /* drag */
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".pin")) return;
      dragging = true; moved = false;
      startX = e.clientX; startOffset = offset;
      stage.classList.add("is-drag");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      apply(clampOff(startOffset + dx), false);
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-drag");
      var m = metrics();
      var i = Math.round((stage.clientWidth / 2 - m.w / 2 - offset) / (m.w + m.gap));
      select(i);
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    cards.forEach(function (c, i) {
      c.addEventListener("click", function () { if (!moved) select(i); });
    });
    $$(".pin", stage).forEach(function (p) {
      p.addEventListener("click", function (e) {
        e.stopPropagation();
        select(parseInt(p.getAttribute("data-look"), 10));
        flashPiece(parseInt(p.getAttribute("data-piece"), 10));
      });
    });

    window.addEventListener("resize", function () { apply(centerFor(idx), false); });

    apply(centerFor(0), false);
    select(0);
  }

  /* ---------------- panel ---------------- */
  function renderPanel(sec, i, sizes) {
    var l = sec.looks[i];
    var panel = $("#panel");
    if (!panel) return;
    var rows = l.pins.map(function (p, j) {
      var it = ITEMS[p.item];
      if (!sizes[p.item]) sizes[p.item] = it.sizes[0];
      var chips = it.sizes.map(function (s) {
        return '<button class="size' + (sizes[p.item] === s ? " is-on" : "") + '" data-item="' + p.item + '" data-size="' + s + '">' + s + '</button>';
      }).join("");
      return '<li class="piece" data-piece="' + j + '">' +
        '<div class="piece__thumb"><img src="' + it.img + '" alt=""><span class="piece__num">' + (j + 1) + '</span></div>' +
        '<div>' +
          '<p class="piece__meta">' + esc(it.color) + ' · ' + esc(it.material) + '</p>' +
          '<h3 class="piece__name">' + esc(it.name) + '</h3>' +
          '<p class="piece__ar">' + esc(it.ar) + '</p>' +
          '<p class="piece__price">' + money(it.price) + '</p>' +
          '<div class="sizes">' + chips + '</div>' +
          '<button class="piece__add" data-add="' + p.item + '">Add to bag</button>' +
        '</div></li>';
    }).join("");

    var sum = l.pins.reduce(function (a, p) { return a + ITEMS[p.item].price; }, 0);
    var disc = Math.round(sum * CONFIG.setDiscountPct / 100);
    var foot = l.pins.length > 1
      ? '<div class="panel__foot"><p class="lbl">Complete the look · save ' + CONFIG.setDiscountPct + '%</p>' +
        '<p class="sum"><s>' + money(sum) + '</s><b>' + money(sum - disc) + '</b></p>' +
        '<button class="btn btn--solid" id="add-look">Add all ' + l.pins.length + ' pieces</button></div>'
      : '<div class="panel__foot"><p class="lbl">' + esc(l.note) + '</p></div>';

    panel.innerHTML =
      '<div class="panel__head"><h2>' + esc(l.name) + '</h2><p>' + esc(l.ar) + ' · ' + l.pins.length + (l.pins.length > 1 ? ' pieces' : ' pair') + '</p></div>' +
      (l.pins.length > 1 ? '<p class="panel__note">' + esc(l.note) + '</p>' : '') +
      '<ol class="pieces">' + rows + '</ol>' + foot;

    $$(".size", panel).forEach(function (b) {
      b.addEventListener("click", function () {
        sizes[b.getAttribute("data-item")] = b.getAttribute("data-size");
        $$('.size[data-item="' + b.getAttribute("data-item") + '"]', panel).forEach(function (x) { x.classList.toggle("is-on", x === b); });
      });
    });
    $$("[data-add]", panel).forEach(function (b) {
      b.addEventListener("click", function () { addToBag(b.getAttribute("data-add"), sizes[b.getAttribute("data-add")]); });
    });
    var all = $("#add-look");
    if (all) all.addEventListener("click", function () {
      l.pins.forEach(function (p) { addToBag(p.item, sizes[p.item]); });
    });
  }

  /* ---------------- rail ---------------- */
  function initRail(sec) {
    var arc = $("#rail");
    function layout() {
      var items = $$(".rail__item", arc);
      var W = arc.clientWidth, H = arc.clientHeight;
      if (!W) return;
      var R = W * 0.58, cx = W / 2, cy = H * 0.18 + R;
      var span = 46;
      items.forEach(function (el, i) {
        var t = items.length === 1 ? 0.5 : i / (items.length - 1);
        var a = (-span + 2 * span * t) * Math.PI / 180;
        el.style.left = (cx + R * Math.sin(a)) + "px";
        el.style.top = (cy - R * Math.cos(a)) + "px";
      });
    }
    layout();
    window.addEventListener("resize", layout);
  }

  /* ---------------- router ---------------- */
  function route() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var sec = SECTIONS.filter(function (s) { return s.id === h; })[0];
    if (sec) renderSection(sec); else renderHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
