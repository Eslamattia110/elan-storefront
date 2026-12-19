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
      '<p class="bag-note">' + (t.total >= CONFIG.freeDeliveryFrom ? "Free delivery on this order." : "Delivery is free from " + money(CONFIG.freeDeliveryFrom) + ".") + ' ' + esc(CONFIG.previewNote) + '</p>' +
      '<button class="btn btn--solid" id="send-order" type="button" style="margin-top:14px">' + esc(CONFIG.previewButton) + '</button>';
    body.innerHTML = html;
    $("#send-order").addEventListener("click", sendOrder);
    $$("[data-remove]", body).forEach(function (b) {
      b.addEventListener("click", function () { removeRow(b.getAttribute("data-remove")); });
    });
  }
  function sendOrder() {
    if (!bag.length) { toast("Your bag is empty."); return; }
    if (!CONFIG.whatsapp) { toast("WhatsApp order contact is not configured."); return; }
    var pieces = bag.map(function (b) {
      var it = ITEMS[b.item];
      return "- " + it.name + " (" + it.ar + "), size " + b.size + ", quantity " + b.qty + ": " + money(it.price * b.qty);
    });
    var totals = bagTotals();
    var nl = String.fromCharCode(10);
    var message = [
      CONFIG.brand + " order",
      "",
      "Pieces:",
      pieces.join(nl),
      "",
      "Subtotal: " + money(totals.subtotal),
      "Complete-look discount (" + CONFIG.setDiscountPct + "%): - " + money(totals.discount),
      "Total: " + money(totals.total),
      "",
      "Name:",
      "Address:",
      "Phone:"
    ].join(nl);
    var url = "https://wa.me/" + encodeURIComponent(CONFIG.whatsapp) + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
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
    var fw = $("#foot-wa");
    if (fw) fw.innerHTML = '<a href="https://wa.me/' + encodeURIComponent(CONFIG.whatsapp) + '" target="_blank" rel="noopener">WhatsApp us</a>';
    paintCount();
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    document.body.classList.add("is-home");
    paintChrome(null);
    var choices = SECTIONS.map(function (sec) {
      var label = sec.id === "women" ? "حريمي" : (sec.id === "women-shoes" ? "أحذية حريمي" : (sec.arShort || sec.ar));
      var model = sec.gate || sec.looks[0].model;
      var mod = sec.kind === "shoes" ? " choice--product" : "";
      return '<a class="choice' + mod + '" href="#/' + sec.id + '" aria-label="' + esc(label) + '">' +
        '<img class="choice__image" src="' + model + '" alt="" draggable="false">' +
        '<span class="choice__label" dir="rtl">' + esc(label) + '</span>' +
      '</a>';
    }).join("");
    app.innerHTML = '<p class="preview-note" dir="rtl">نسخة تجريبية · المنتجات والأسعار المعروضة نماذج</p>' +
      '<section class="choices" aria-label="Choose a section">' + choices + '</section>';
    window.scrollTo(0, 0);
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

  /* ---------------- shoes (product only, no models) ---------------- */
  function renderShoeSection(sec) {
    document.body.classList.remove("is-home");
    paintChrome(sec.id);
    var chosen = {};
    var sizes = {};
    sec.looks.forEach(function (l) {
      var it = ITEMS[l.pins[0].item];
      sizes[it.name] = it.sizes[0];
    });

    var cards = sec.looks.map(function (l) {
      var id = l.pins[0].item, it = ITEMS[id];
      if (!sizes[id]) sizes[id] = it.sizes[0];
      var chips = it.sizes.map(function (size) {
        return '<button class="size" data-shoe="' + id + '" data-size="' + size + '"' + (sizes[id] === size ? ' aria-pressed="true"' : '') + '>' + size + '</button>';
      }).join("");
      return '<article class="shoe" data-shoe-card="' + id + '">' +
        '<div class="shoe__media"><img src="' + it.img + '" alt="' + esc(it.name) + '" draggable="false"></div>' +
        '<div class="shoe__body">' +
          '<p class="shoe__meta">' + esc(it.color) + ' · ' + esc(it.material) + '</p>' +
          '<h2 class="shoe__name">' + esc(it.name) + '</h2>' +
          '<p class="shoe__ar" dir="rtl">' + esc(it.ar) + '</p>' +
          '<p class="shoe__note">' + esc(l.note) + '</p>' +
          '<p class="shoe__price">' + money(it.price) + '</p>' +
          '<p class="shoe__sizeLabel">EU sizes</p>' +
          '<div class="sizes">' + chips + '</div>' +
          '<button class="shoe__add" data-add-shoe="' + id + '">Add to bag</button>' +
        '</div></article>';
    }).join("");

    app.innerHTML =
      '<section class="section-head">' +
        '<h1>Dress the whole story.</h1>' +
        '<p class="lede"><span class="section-label" dir="rtl">' + esc(sec.arShort || sec.ar) + '</span> · ' + sec.looks.length + ' pairs · Pick a size, add it to the bag.</p>' +
      '</section>' +
      '<section class="shoes" aria-label="' + esc(sec.title) + '">' + cards + '</section>' +
      '<section class="shoe-foot"><p>Free delivery from ' + money(CONFIG.freeDeliveryFrom) + ' · 30-day returns · Cash on delivery</p></section>';

    $$("[data-shoe]", app).forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-shoe");
        sizes[id] = b.getAttribute("data-size");
        $$('[data-shoe="' + id + '"]', app).forEach(function (x) {
          var on = x === b;
          x.classList.toggle("is-on", on);
          if (on) x.setAttribute("aria-pressed", "true"); else x.removeAttribute("aria-pressed");
        });
      });
    });
    $$("[data-add-shoe]", app).forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-add-shoe");
        addToBag(id, sizes[id]);
      });
    });
    window.scrollTo(0, 0);
  }

  function renderSection(sec) {
    if (sec.kind === "shoes") { renderShoeSection(sec); return; }
    document.body.classList.remove("is-home");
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
        '<h1>Dress the whole story.</h1>' +
        '<p class="lede"><span class="section-label" dir="rtl">' + esc(sec.arShort || sec.ar) + '</span> · ' + sec.looks.length + ' looks · Tap a numbered pin for details.</p>' +
      '</section>' +
      '<section class="stage-wrap" aria-label="' + esc(sec.title) + ' runway">' +
        '<div class="stage" id="stage">' +
          '<div class="stage__track" id="track">' + sec.looks.map(lookCard).join("") + '</div>' +
        '</div>' +
        '<aside class="panel" id="panel" aria-live="polite"></aside>' +
      '</section>' +
      '<section class="rail"><div class="rail__head"><h2>Every piece in ' + esc(sec.title) + '</h2><p>Tap a piece to open its look</p></div>' +
        '<div class="rail__arc" id="rail">' + rail + '</div></section>' +
      '<section class="gridsec"><div class="gridsec__head"><h2>All pieces</h2><button class="shuffle" id="shuffle">⤨ Shuffle</button></div>' +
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
    if (stageState) stageState.select(i);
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

  /* ---------------- runway (shared by home + section pages) ---------------- */
  function initRunway(stage, opts) {
    opts = opts || {};
    var track = $(".stage__track", stage);
    var cards = $$("[data-i]", track);
    var n = cards.length;
    var idx = 0, offset = 0, dragging = false, moved = false, startX = 0, startOffset = 0;
    var downCard = null, tapHandled = false;

    function centerFor(i) {
      var vw = stage.clientWidth;
      var c = cards[i];
      return vw / 2 - (c.offsetLeft + c.offsetWidth / 2);
    }
    function clampOff(o) {
      var hi = centerFor(0), lo = centerFor(n - 1);
      return Math.max(Math.min(lo, hi), Math.min(Math.max(lo, hi), o));
    }
    function nearest(off) {
      var best = 0, bd = Infinity;
      for (var i = 0; i < n; i++) {
        var d = Math.abs(off - centerFor(i));
        if (d < bd) { bd = d; best = i; }
      }
      return best;
    }
    function apply(off, animate) {
      offset = off;
      track.style.transition = animate ? "" : "none";
      track.style.transform = "translate3d(" + off + "px,0,0)";
      var vw = stage.clientWidth;
      cards.forEach(function (c, i) {
        var cx = off + c.offsetLeft + c.offsetWidth / 2;
        var d = (cx - vw / 2) / (vw * 0.6);
        d = Math.max(-1.4, Math.min(1.4, d));
        var ad = Math.abs(d);
        c.style.transform = "perspective(1500px) rotateY(" + (-d * 14).toFixed(2) + "deg) translateZ(" + (-ad * 60).toFixed(1) + "px) scale(" + (1 - ad * 0.2).toFixed(3) + ")";
        c.style.opacity = (1 - Math.min(ad * 0.3, 0.5)).toFixed(2);
        c.classList.toggle("is-active", i === idx);
      });
    }
    function select(i) {
      idx = Math.max(0, Math.min(n - 1, i));
      apply(centerFor(idx), true);
      if (opts.onSelect) opts.onSelect(idx);
    }

    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".pin")) return;
      dragging = true; moved = false; tapHandled = false;
      downCard = e.target.closest("[data-i]");
      startX = e.clientX; startOffset = offset;
      stage.classList.add("is-drag");
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      apply(clampOff(startOffset + dx), false);
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-drag");
      select(nearest(offset));
      if (!moved && downCard) {
        var ci = parseInt(downCard.getAttribute("data-i"), 10);
        tapHandled = true;
        if (opts.onTap) opts.onTap(ci); else select(ci);
      }
      downCard = null;
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    cards.forEach(function (c, i) {
      c.addEventListener("dragstart", function (e) { e.preventDefault(); });
      c.addEventListener("click", function (e) {
        if (tapHandled) { tapHandled = false; e.preventDefault(); return; }
        if (moved) { e.preventDefault(); e.stopPropagation(); return; }
        if (opts.onTap) { e.preventDefault(); opts.onTap(i); }
        else select(i);
      });
    });

    window.addEventListener("resize", function () { apply(centerFor(idx), false); });

    apply(centerFor(0), false);
    select(0);
    return { select: select, apply: apply, index: function () { return idx; } };
  }

  function initStage(sec) {
    var stage = $("#stage");
    var sizes = {};
    var rw = initRunway(stage, {
      onSelect: function (i) { renderPanel(sec, i, sizes); }
    });
    stageState = rw;
    if (sec.looks.length > 2) rw.select(1);
    $$(".pin", stage).forEach(function (p) {
      p.addEventListener("click", function (e) {
        e.stopPropagation();
        rw.select(parseInt(p.getAttribute("data-look"), 10));
        flashPiece(parseInt(p.getAttribute("data-piece"), 10));
      });
    });
  }

  /* ---------------- panel ---------------- */
  function renderPanel(sec, i, sizes) {
    var l = sec.looks[i];
    var panel = $("#panel");
    if (!panel) return;
    var rows = l.pins.map(function (p, j) {
      var it = ITEMS[p.item];
      if (!sizes[p.item]) sizes[p.item] = it.sizes[0];
      var chips = it.sizes.map(function (size) {
        return '<button class="size' + (sizes[p.item] === size ? " is-on" : "") + '" data-item="' + p.item + '" data-size="' + size + '">' + size + '</button>';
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
    var count = l.pins.length === 1 && sec.kind === "shoes" ? "1 PAIR" : l.pins.length + (l.pins.length === 1 ? " PIECE" : " PIECES");
    var progress = Math.round(((i + 1) / sec.looks.length) * 100);
    var current = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
    var total = sec.looks.length < 10 ? "0" + sec.looks.length : String(sec.looks.length);
    var foot = l.pins.length > 1
      ? '<div class="panel__foot"><p class="lbl">Complete the look · save ' + CONFIG.setDiscountPct + '%</p><p class="sum"><s>' + money(sum) + '</s><b>' + money(sum - disc) + '</b></p></div>'
      : '<div class="panel__foot"><p class="lbl">Pair total</p><p class="sum"><b>' + money(sum) + '</b></p></div>';

    panel.innerHTML =
      '<div class="look-sheet">' +
        '<div class="sheet__main">' +
          '<div class="sheet__title"><h2>' + esc(l.name) + '</h2><span>' + count + '</span></div>' +
          '<p class="sheet__note">' + esc(l.note) + '</p>' +
        '</div>' +
        '<div class="sheet__controls">' +
          '<button class="sheet__arrow" id="look-prev" aria-label="Previous look">‹</button>' +
          '<button class="sheet__arrow" id="look-next" aria-label="Next look">›</button>' +
          '<button class="sheet__plus" id="add-look" aria-label="Add ' + esc(l.name) + ' to bag">+</button>' +
        '</div>' +
        '<div class="sheet__progress" aria-label="Look ' + current + ' of ' + total + '"><span class="sheet__bar"><i style="width:' + progress + '%"></i></span><span class="sheet__step">' + current + ' / ' + total + '</span></div>' +
      '</div>' +
      '<div class="panel__details"><h3>Pieces in this look</h3><ol class="pieces">' + rows + '</ol>' + foot + '</div>';

    $("#look-prev", panel).addEventListener("click", function () { if (stageState) stageState.select(i - 1); });
    $("#look-next", panel).addEventListener("click", function () { if (stageState) stageState.select(i + 1); });
    $$(".size", panel).forEach(function (b) {
      b.addEventListener("click", function () {
        sizes[b.getAttribute("data-item")] = b.getAttribute("data-size");
        $$('.size[data-item="' + b.getAttribute("data-item") + '"]', panel).forEach(function (x) { x.classList.toggle("is-on", x === b); });
      });
    });
    $$('[data-add]', panel).forEach(function (b) {
      b.addEventListener("click", function () { addToBag(b.getAttribute("data-add"), sizes[b.getAttribute("data-add")]); });
    });
    $("#add-look", panel).addEventListener("click", function () {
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
