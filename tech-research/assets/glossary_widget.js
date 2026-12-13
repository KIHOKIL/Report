(function () {
  "use strict";

  var glossary = window.TECH_GLOSSARY || [];
  if (!glossary.length) return;

  var aliasMap = Object.create(null);
  var matchKeys = [];
  glossary.forEach(function (item) {
    var list = item.aliases && item.aliases.length ? item.aliases : [item.term];
    list.forEach(function (alias) {
      var k = alias.trim();
      if (k.length < 2) return;
      aliasMap[k] = item;
      matchKeys.push(k);
    });
  });

  // Longest-first to avoid partial matches (e.g., L2TCM before TCM, NB-NTN before NTN)
  matchKeys.sort(function (a, b) {
    return b.length - a.length;
  });

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  var pattern = new RegExp(
    "(?<![A-Za-z0-9_])(" + matchKeys.map(escapeRegex).join("|") + ")(?![A-Za-z0-9_])",
    "g"
  );

  // 1. Auto-annotate text nodes inside content containers
  var SKIP_TAGS = {
    SCRIPT: 1, STYLE: 1, A: 1, BUTTON: 1, INPUT: 1, TEXTAREA: 1, H1: 1, TITLE: 1, PRE: 1, SVG: 1
  };

  function annotateNode(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || SKIP_TAGS[p.tagName]) return NodeFilter.FILTER_REJECT;
        if (p.closest(".gl-term, #gl-tooltip, #gl-drawer, header, footer, pre, svg, .mermaid, .mermaid-box")) {
          return NodeFilter.FILTER_REJECT;
        }
        return pattern.test(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });

    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(function (textNode) {
      var txt = textNode.nodeValue;
      pattern.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var last = 0;
      var m;
      while ((m = pattern.exec(txt)) !== null) {
        if (m.index > last) {
          frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        }
        var span = document.createElement("span");
        span.className = "gl-term";
        span.tabIndex = 0;
        span.setAttribute("data-gl-key", m[1]);
        span.textContent = m[1];
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (last < txt.length) {
        frag.appendChild(document.createTextNode(txt.slice(last)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  // 2. Build Tooltip + Floating Button + Slide-Over Drawer
  var tip = document.createElement("div");
  tip.id = "gl-tooltip";
  tip.setAttribute("role", "tooltip");
  document.body.appendChild(tip);

  function showTip(el) {
    var key = el.getAttribute("data-gl-key");
    var item = aliasMap[key];
    if (!item) return;
    tip.innerHTML =
      '<div class="gl-tt-head">' +
        '<span class="gl-tt-term">' + item.term + '</span>' +
        '<span class="gl-tt-cat">' + item.cat + '</span>' +
      '</div>' +
      '<div class="gl-tt-full">' + item.full + '</div>' +
      '<div class="gl-tt-desc">' + item.desc + '</div>';

    tip.classList.add("visible");
    var rect = el.getBoundingClientRect();
    var tw = tip.offsetWidth || 320;
    var th = tip.offsetHeight || 110;
    var left = Math.min(Math.max(12, rect.left), window.innerWidth - tw - 12);
    var top = rect.top - th - 10;
    if (top < 12) top = rect.bottom + 10;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }

  function hideTip() {
    tip.classList.remove("visible");
  }

  document.addEventListener("mouseover", function (e) {
    var t = e.target.closest && e.target.closest(".gl-term");
    if (t) showTip(t);
  });
  document.addEventListener("mouseout", function (e) {
    var t = e.target.closest && e.target.closest(".gl-term");
    if (t) hideTip();
  });
  document.addEventListener("focusin", function (e) {
    var t = e.target.closest && e.target.closest(".gl-term");
    if (t) showTip(t);
  });
  document.addEventListener("focusout", function (e) {
    var t = e.target.closest && e.target.closest(".gl-term");
    if (t) hideTip();
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".gl-term");
    if (t) {
      e.stopPropagation();
      showTip(t);
    } else if (!e.target.closest("#gl-tooltip")) {
      hideTip();
    }
  });

  // Build Drawer UI
  var fab = document.createElement("button");
  fab.id = "gl-fab";
  fab.type = "button";
  fab.textContent = "📖 용어 사전 (" + glossary.length + ")";
  document.body.appendChild(fab);

  var backdrop = document.createElement("div");
  backdrop.id = "gl-drawer-backdrop";
  document.body.appendChild(backdrop);

  var drawer = document.createElement("aside");
  drawer.id = "gl-drawer";
  drawer.innerHTML =
    '<div class="gl-dr-head">' +
      '<h3>📖 모뎀 · PHY 핵심 약어 사전 (' + glossary.length + '종)</h3>' +
      '<button type="button" class="gl-dr-close" id="gl-close">✕</button>' +
    '</div>' +
    '<div class="gl-dr-controls">' +
      '<input id="gl-search" type="search" placeholder="약어·원어·설명 검색 (예: VLIW, TCM, DPMAIF, PQC)..." />' +
      '<div class="gl-cat-row" id="gl-cats"></div>' +
    '</div>' +
    '<div id="gl-list"></div>';
  document.body.appendChild(drawer);

  var activeCat = "전체";
  var cats = ["전체"];
  glossary.forEach(function (g) {
    if (cats.indexOf(g.cat) === -1) cats.push(g.cat);
  });

  var catsEl = document.getElementById("gl-cats");
  cats.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "gl-cat-btn" + (c === "전체" ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", function () {
      activeCat = c;
      catsEl.querySelectorAll(".gl-cat-btn").forEach(function (x) {
        x.classList.toggle("active", x === b);
      });
      renderList();
    });
    catsEl.appendChild(b);
  });

  var searchEl = document.getElementById("gl-search");
  var listEl = document.getElementById("gl-list");

  function renderList() {
    var q = (searchEl.value || "").trim().toLowerCase();
    var html = "";
    glossary.forEach(function (g) {
      if (activeCat !== "전체" && g.cat !== activeCat) return;
      var hay = (g.term + " " + g.full + " " + g.desc + " " + g.vendor).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;
      html +=
        '<div class="gl-item">' +
          '<div class="gl-item-top">' +
            '<span class="gl-item-term">' + g.term + '</span>' +
            '<span class="gl-item-cat">' + g.cat + '</span>' +
          '</div>' +
          '<div class="gl-item-full">' + g.full + (g.vendor ? " · " + g.vendor : "") + '</div>' +
          '<div class="gl-item-desc">' + g.desc + '</div>' +
        '</div>';
    });
    listEl.innerHTML = html || '<div style="color:#94a3b8;font-size:13px;padding:12px;">검색 결과가 없습니다.</div>';
  }

  searchEl.addEventListener("input", renderList);

  function setDrawer(open) {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    if (open) {
      hideTip();
      renderList();
      setTimeout(function () { searchEl.focus(); }, 180);
    }
  }

  fab.addEventListener("click", function () { setDrawer(true); });
  backdrop.addEventListener("click", function () { setDrawer(false); });
  document.getElementById("gl-close").addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });

  // Run annotation once DOM is ready
  annotateNode(document.body);
})();
