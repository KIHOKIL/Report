/**
 * KIHOKIL Lab — PWA Service Worker + Mobile Bottom 5-Tab Bar + 1-Second Direct GitHub Issue Publisher
 * Supports zero-GitHub-UI publishing when user stores a repo-scoped Fine-Grained PAT (Issues:Write)
 * locally in browser localStorage, with automatic prefilled GitHub Issue URL fallback.
 */
(function () {
  "use strict";

  var PAT_KEY = "kihokil_report_issue_pat_v1";
  var REPO_OWNER = "KIHOKIL";
  var REPO_NAME = "Report";

  // Determine base prefix relative to /Report/
  var path = window.location.pathname || "";
  var base = "";
  if (path.indexOf("/study/opic/lessons/") !== -1) base = "../../../../";
  else if (path.indexOf("/study/opic/my-story/") !== -1) base = "../../../";
  else if (path.indexOf("/study/opic/") !== -1 || path.indexOf("/study/opic-my-story/") !== -1 || path.indexOf("/tech-research/modem-cpu-opt/") !== -1 || path.indexOf("/tech-research/pre6g-mimo/") !== -1) base = "../../";
  else if (path.indexOf("/tech-research/studies/") !== -1) base = "../../../";
  else if (path.indexOf("/tech-research/") !== -1) base = "../";
  else base = "";

  // Register Service Worker on HTTPS/localhost (bypass SW script HTTP cache so updates apply immediately)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register(base + "sw.js", { updateViaCache: "none" })
      .then(function (reg) { try { reg.update(); } catch (e) {} })
      .catch(function () {});
  }

  window.forceRefreshApp = function () {
    var tasks = [];
    if ("caches" in window) {
      tasks.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }));
    }
    if ("serviceWorker" in navigator) {
      tasks.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
        return Promise.all(regs.map(function (r) { return r.unregister(); }));
      }));
    }
    Promise.all(tasks).finally(function () {
      var u = new URL(window.location.href);
      u.searchParams.set("v", String(Date.now()));
      window.location.replace(u.toString());
    });
  };

  // Inject Bottom 5-Tab Navigation Bar
  var isHome = path.endsWith("/Report/") || path.endsWith("/Report/index.html") || path === "/" || path.endsWith("/index.html") && base === "";
  var isLecture = path.indexOf("/study/opic/") !== -1 && path.indexOf("overall.html") === -1 && path.indexOf("/my-story/") === -1;
  var isOverall = path.indexOf("overall.html") !== -1;
  var isMyStory = path.indexOf("/study/opic/my-story/") !== -1 || path.indexOf("/study/opic-my-story/") !== -1;

  var nav = document.createElement("nav");
  nav.className = "pwa-bottom-nav";
  nav.setAttribute("aria-label", "KIHOKIL Lab Quick Navigation");
  nav.innerHTML =
    '<a class="pwa-nav-item ' + (isHome ? "active" : "") + '" href="' + base + 'index.html"><span class="ico">🏠</span><span>홈</span></a>' +
    '<a class="pwa-nav-item ' + (isLecture ? "active" : "") + '" href="' + base + 'study/opic/index.html"><span class="ico">🎙️</span><span>강의</span></a>' +
    '<a class="pwa-nav-item ' + (isOverall ? "active" : "") + '" href="' + base + 'study/opic/overall.html"><span class="ico">📚</span><span>표현</span></a>' +
    '<a class="pwa-nav-item ' + (isMyStory ? "active" : "") + '" href="' + base + 'study/opic/my-story/index.html"><span class="ico">📖</span><span>내 스토리</span></a>' +
    '<button type="button" class="pwa-nav-item cta" onclick="openQuickCapture(\'opic\')"><span class="ico">➕</span><span>빠른 입력</span></button>';
  document.body.appendChild(nav);

  // Inject Unified 1-Line Quick Capture Modal
  var modal = document.createElement("div");
  modal.id = "qc-modal";
  modal.innerHTML =
    '<div class="qc-sheet">' +
      '<div class="qc-head"><h3>⚡ 1초 빠른 등록 (웹에서 바로 Issue 발행)</h3><div style="display:flex;gap:6px;"><button type="button" class="qc-close" style="background:#eff6ff;color:#1d4ed8;" onclick="forceRefreshApp()">🔄 앱 최신화</button><button type="button" class="qc-close" onclick="closeQuickCapture()">✕</button></div></div>' +
      '<div class="qc-tabs">' +
        '<button type="button" class="qc-tab active" data-qtab="opic" onclick="switchQcTab(\'opic\')">🎙️ OPIc 강의</button>' +
        '<button type="button" class="qc-tab" data-qtab="mystory" onclick="switchQcTab(\'mystory\')">📖 내 스토리</button>' +
        '<button type="button" class="qc-tab" data-qtab="tech" onclick="switchQcTab(\'tech\')">🖥️ Tech 질문</button>' +
      '</div>' +
      '<div class="qc-field" id="qc-url-wrap">' +
        '<label id="qc-url-label">YouTube 강의 링크 (중복 영상 자동 차단)</label>' +
        '<input type="url" id="qc-url" placeholder="https://youtu.be/... 링크만 붙여넣기">' +
      '</div>' +
      '<div class="qc-field">' +
        '<label id="qc-text-label">메모 / 추가할 생각 (선택)</label>' +
        '<textarea id="qc-text" rows="3" placeholder="예: 카페 주제에 어제 앱 주문 실수한 썰 추가해줘"></textarea>' +
      '</div>' +
      '<button type="button" class="qc-submit" id="qc-submit-btn" onclick="submitQuickCapture()">🚀 바로 등록하기</button>' +
      '<div class="qc-status" id="qc-status"></div>' +
      '<div class="qc-pat-box">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span id="qc-pat-state"></span>' +
          '<button type="button" style="border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:4px 8px;font-size:11.5px;cursor:pointer;" onclick="togglePatEditor()">⚙️ 1초 자동발행 토큰 설정</button>' +
        '</div>' +
        '<div id="qc-pat-editor" style="display:none;margin-top:8px;">' +
          '<p style="margin:0 0 6px;font-size:11.5px;color:#475569;">GitHub Fine-Grained PAT (<code>KIHOKIL/Report</code> · <code>Issues: Write</code> 권한 1개만)를 입력하면 GitHub 창 없이 1초 만에 자동 발행됩니다. 토큰은 이 기기 브라우저(<code>localStorage</code>)에만 저장됩니다.</p>' +
          '<div style="display:flex;gap:6px;">' +
            '<input type="password" id="qc-pat-input" placeholder="github_pat_..." style="flex:1;padding:7px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:12.5px;">' +
            '<button type="button" onclick="saveQcPat()" style="background:#047857;color:#fff;border:none;border-radius:6px;padding:7px 12px;font-weight:700;font-size:12px;cursor:pointer;">저장</button>' +
            '<button type="button" onclick="clearQcPat()" style="background:#fee2e2;color:#be123c;border:none;border-radius:6px;padding:7px 10px;font-weight:700;font-size:12px;cursor:pointer;">삭제</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  var currentTab = "opic";

  function updatePatState() {
    var hasPat = !!(localStorage.getItem(PAT_KEY) || "").trim();
    var el = document.getElementById("qc-pat-state");
    if (el) {
      el.innerHTML = hasPat
        ? '<strong style="color:#047857;">✅ 1초 자동발행 ON</strong> (GitHub 창 없이 즉시 API 발행)'
        : '<span>🔗 기본 모드 (버튼 클릭 시 완성된 GitHub Issue 화면 열림)</span>';
    }
  }

  window.togglePatEditor = function () {
    var ed = document.getElementById("qc-pat-editor");
    ed.style.display = ed.style.display === "block" ? "none" : "block";
  };
  window.saveQcPat = function () {
    var v = (document.getElementById("qc-pat-input").value || "").trim();
    if (!v) return;
    localStorage.setItem(PAT_KEY, v);
    document.getElementById("qc-pat-input").value = "";
    document.getElementById("qc-pat-editor").style.display = "none";
    updatePatState();
  };
  window.clearQcPat = function () {
    localStorage.removeItem(PAT_KEY);
    updatePatState();
  };

  window.switchQcTab = function (tab) {
    currentTab = tab;
    document.querySelectorAll(".qc-tab").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-qtab") === tab);
    });
    var urlWrap = document.getElementById("qc-url-wrap");
    var txtLbl = document.getElementById("qc-text-label");
    var txtEl = document.getElementById("qc-text");
    if (tab === "opic") {
      urlWrap.style.display = "block";
      txtLbl.textContent = "추가 메모 (선택 — 강제 재생성은 [강제재생성] 입력)";
      txtEl.placeholder = "비워두셔도 링크만으로 자동 정리됩니다.";
    } else if (tab === "mystory") {
      urlWrap.style.display = "none";
      txtLbl.textContent = "주제 + 추가할 단편 생각 / 강의 AL 표현";
      txtEl.placeholder = "예: [카페] 어제 아이스라떼 쏟았는데 직원이 새로 만들어줘서 감동받은 썰 추가해줘";
    } else {
      urlWrap.style.display = "none";
      txtLbl.textContent = "공부하고 싶은 모뎀/CPU/6G 질문 1줄";
      txtEl.placeholder = "예: ARM CMN-700 NoC와 DSU 캐시 일관성 구조 정리해줘";
    }
  };

  window.openQuickCapture = function (tab, prefillText) {
    window.switchQcTab(tab || "opic");
    if (prefillText) document.getElementById("qc-text").value = prefillText;
    var st = document.getElementById("qc-status");
    st.className = "qc-status"; st.textContent = "";
    updatePatState();
    modal.classList.add("open");
  };
  window.closeQuickCapture = function () { modal.classList.remove("open"); };
  modal.addEventListener("click", function (e) { if (e.target === modal) window.closeQuickCapture(); });

  window.submitQuickCapture = function () {
    var urlVal = (document.getElementById("qc-url").value || "").trim();
    var txtVal = (document.getElementById("qc-text").value || "").trim();
    var st = document.getElementById("qc-status");
    var btn = document.getElementById("qc-submit-btn");

    var title = "", body = "", labels = [];
    if (currentTab === "opic") {
      if (!urlVal) { st.className = "qc-status err"; st.textContent = "YouTube 링크를 입력해 주세요."; return; }
      title = "[OPIc] YouTube 강의 자동 정리";
      body = urlVal + (txtVal ? "\n\n" + txtVal : "");
      labels = ["opic"];
    } else if (currentTab === "mystory") {
      if (!txtVal) { st.className = "qc-status err"; st.textContent = "추가할 생각이나 표현을 입력해 주세요."; return; }
      title = "[MyStory] " + txtVal.split("\n")[0].slice(0, 48);
      body = txtVal;
      labels = ["my-story"];
    } else {
      if (!txtVal) { st.className = "qc-status err"; st.textContent = "질문이나 스터디 주제를 입력해 주세요."; return; }
      title = "[TechStudy] " + txtVal.split("\n")[0].slice(0, 56);
      body = txtVal;
      labels = ["tech-study"];
    }

    var pat = (localStorage.getItem(PAT_KEY) || "").trim();
    if (!pat) {
      var ghUrl = "https://github.com/" + REPO_OWNER + "/" + REPO_NAME + "/issues/new" +
        "?title=" + encodeURIComponent(title) +
        "&body=" + encodeURIComponent(body) +
        "&labels=" + encodeURIComponent(labels.join(","));
      window.open(ghUrl, "_blank");
      st.className = "qc-status ok";
      st.textContent = "🔗 완성된 GitHub Issue 창을 열었습니다. [Create] 버튼만 누르면 자동 실행됩니다!";
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ Issue 자동 발행 중...";
    fetch("https://api.github.com/repos/" + REPO_OWNER + "/" + REPO_NAME + "/issues", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + pat,
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title: title, body: body, labels: labels })
    })
    .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, status: r.status, data: d }; }); })
    .then(function (res) {
      btn.disabled = false;
      btn.textContent = "🚀 바로 등록하기";
      if (res.ok && res.data && res.data.html_url) {
        st.className = "qc-status ok";
        st.innerHTML = '✅ <strong>Issue #' + res.data.number + ' 자동 발행 완료!</strong> 약 1분 뒤 웹앱에 자동 반영됩니다. <a href="' + res.data.html_url + '" target="_blank" style="text-decoration:underline;">진행 확인 ↗</a>';
        document.getElementById("qc-url").value = "";
        document.getElementById("qc-text").value = "";
      } else {
        st.className = "qc-status err";
        st.textContent = "❌ 발행 실패 (HTTP " + res.status + "): " + ((res.data && res.data.message) || "토큰 권한(Issues: Write)을 확인해 주세요.");
      }
    })
    .catch(function (err) {
      btn.disabled = false;
      btn.textContent = "🚀 바로 등록하기";
      st.className = "qc-status err";
      st.textContent = "❌ 네트워크 오류: " + err.message;
    });
  };
})();
