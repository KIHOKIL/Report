/**
 * MyWiki / Report Hub — Enhanced OPIc Shadowing & Speaking Trainer Engine (v2.0)
 * Works 100% client-side on GitHub Pages HTTPS (Mobile & Desktop):
 *  1. Native English TTS with adjustable speed (0.75x ~ 1.15x) + Sentence/Chunk playback
 *  2. Hands-Free Echo Gap Loop (Listen -> Auto Silent Gap Countdown -> Repeat)
 *  3. Voice Recorder A/B Comparison (MediaRecorder API: Record & Compare vs Native TTS)
 *  4. Real-Time Speech-to-Text Accuracy Grader (Web Speech Recognition API: Word-by-Word Diff)
 *  5. 3-Stage Memorization Blur Mode (Full Text -> Keyword Hints -> Blind Korean-Only)
 *  6. Intonation (↘/↗) & Chunking (/) Guide + Daily Shadowing Rep Counter (localStorage)
 */
(function (global) {
  "use strict";

  var STORAGE_PREFIX = "opic_trainer_v2_";
  var state = {
    data: null,
    lessonId: "default",
    currentCombo: null,
    ttsRate: 0.95,
    blurMode: "full", // full | keywords | blind
    showKo: true,
    showIntonation: true,
    timerTotal: 75,
    timerLeft: 75,
    timerId: null,
    echoRunning: false,
    echoTimerId: null,
    mediaRecorder: null,
    recChunks: [],
    recordings: {}, // key -> objectURL
    activeRecKey: null,
    recognition: null,
    activeSttKey: null,
    quizAnswered: {},
    reps: {},
  };

  function loadReps(lessonId) {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PREFIX + lessonId) || "{}");
    } catch (e) {
      return {};
    }
  }
  function saveReps() {
    try {
      localStorage.setItem(STORAGE_PREFIX + state.lessonId, JSON.stringify(state.reps));
    } catch (e) {}
  }
  function incRep(key) {
    state.reps[key] = (state.reps[key] || 0) + 1;
    saveReps();
    var el = document.getElementById("rep-" + key);
    if (el) el.textContent = "🔥 " + state.reps[key] + "회";
    updateTotalReps();
  }
  function updateTotalReps() {
    var total = Object.values(state.reps).reduce(function (a, b) { return a + b; }, 0);
    var el = document.getElementById("stat-reps");
    if (el) el.textContent = total + "회";
  }

  function stripMarkup(text) {
    return (text || "")
      .replace(/\[([^\]]+)\]/g, "$1")
      .replace(/[\/↘↗]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatEnText(rawEn) {
    var txt = rawEn || "";
    if (state.blurMode === "blind") {
      return '<span class="blind-mask">🙈 Blind 모드 — 아래 한글 뜻을 보고 영어로 직접 말해보세요!</span>';
    }
    if (state.blurMode === "keywords") {
      // Keep bold/bracketed key expressions & content words, blur others
      var tokens = stripMarkup(txt).split(/\s+/);
      var stop = {
        "the":1,"a":1,"an":1,"is":1,"are":1,"was":1,"were":1,"to":1,"of":1,"in":1,"on":1,"at":1,"for":1,"with":1,"and":1,"but":1,"or":1,"so":1,"that":1,"this":1,"it":1,"my":1,"me":1,"i":1,"you":1,"we":1,"they":1,"as":1,"be":1,"do":1,"did":1,"have":1,"had":1,"has":1,"just":1,"very":1,"really":1,"like":1
      };
      return tokens.map(function (w, idx) {
        var clean = w.toLowerCase().replace(/[^a-z']/g, "");
        if (idx % 3 === 0 || (clean.length >= 6 && !stop[clean])) {
          return '<strong class="kw-hint">' + escapeHtml(w) + '</strong>';
        }
        return '<span class="blur-word" onclick="this.classList.toggle(\'revealed\')">' + escapeHtml(w) + '</span>';
      }).join(" ");
    }

    var safe = escapeHtml(txt);
    // Highlight [key phrase] in brackets
    safe = safe.replace(/\[([^\]]+)\]/g, '<mark class="al-mark">$1</mark>');
    if (state.showIntonation) {
      safe = safe
        .replace(/\s\/\s/g, ' <span class="chunk-slash">/</span> ')
        .replace(/([.])(\s|$)/g, '$1<span class="into-down" title="마침표: 끝을 확실히 내리기">↘</span>$2')
        .replace(/(,)(\s)/g, '$1<span class="into-up" title="콤마: 살짝 올리기">↗</span>$2');
    } else {
      safe = safe.replace(/\s\/\s/g, " ");
    }
    return safe;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------------- 1. TTS & Echo Gap ----------------
  function pickEnglishVoice() {
    var voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    var preferred = voices.find(function (v) { return /en[-_]US/i.test(v.lang) && /Google|Samantha|Aria|Jenny|Natural/i.test(v.name); });
    return preferred || voices.find(function (v) { return /en[-_]US/i.test(v.lang); }) || voices.find(function (v) { return /^en/i.test(v.lang); }) || null;
  }

  function speakText(text, onEnd) {
    if (!("speechSynthesis" in window)) {
      alert("이 브라우저는 Web Speech TTS를 지원하지 않습니다.");
      return;
    }
    stopAllAudio();
    var clean = stripMarkup(text);
    var u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-US";
    u.rate = state.ttsRate;
    var v = pickEnglishVoice();
    if (v) u.voice = v;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  }

  function stopAllAudio() {
    state.echoRunning = false;
    clearInterval(state.echoTimerId);
    clearTimeout(state.echoTimerId);
    state.echoTimerId = null;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    var st = document.getElementById("echo-status");
    if (st) st.style.display = "none";
  }

  function startEchoChunk(chunkIdx, repeatCount) {
    var c = getCurrentCombo();
    if (!c || !c.chunks[chunkIdx]) return;
    stopAllAudio();
    state.echoRunning = true;
    var key = c.id + "_" + chunkIdx;
    var rawText = stripMarkup(c.chunks[chunkIdx].en);
    var words = rawText.split(/\s+/).length;
    var gapSec = Math.max(4, Math.min(22, Math.round((words / 2.2) / state.ttsRate)));
    var leftLoops = repeatCount || 2;

    var st = document.getElementById("echo-status");
    var stText = document.getElementById("echo-text");

    function runRound(roundNum) {
      if (!state.echoRunning) return;
      if (st) st.style.display = "flex";
      if (stText) stText.textContent = "🔊 [" + roundNum + "/" + leftLoops + "회차] 원어민 듣기 중... (" + c.chunks[chunkIdx].label + ")";

      speakText(rawText, function () {
        if (!state.echoRunning) return;
        var remain = gapSec;
        if (stText) stText.textContent = "🗣️ 지금 소리 내어 따라 말하세요! (" + remain + "초 남음)";
        state.echoTimerId = setInterval(function () {
          if (!state.echoRunning) { clearInterval(state.echoTimerId); return; }
          remain--;
          if (remain > 0) {
            if (stText) stText.textContent = "🗣️ 지금 소리 내어 따라 말하세요! (" + remain + "초 남음)";
          } else {
            clearInterval(state.echoTimerId);
            incRep(key);
            if (roundNum < leftLoops) {
              runRound(roundNum + 1);
            } else {
              state.echoRunning = false;
              if (stText) stText.textContent = "✅ 에코 쉐도잉 " + leftLoops + "회 완료!";
              setTimeout(function () { if (st && !state.echoRunning) st.style.display = "none"; }, 2500);
            }
          }
        }, 1000);
      });
    }
    runRound(1);
  }

  // ---------------- 2. Voice Recorder (A/B Compare) ----------------
  function toggleRecord(chunkIdx) {
    var c = getCurrentCombo();
    var key = c.id + "_" + chunkIdx;
    var btn = document.getElementById("rec-btn-" + key);

    if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
      state.mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert("HTTPS 환경(GitHub Pages)의 최신 브라우저에서만 마이크 녹음이 지원됩니다.");
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      state.recChunks = [];
      state.activeRecKey = key;
      var mr = new MediaRecorder(stream);
      state.mediaRecorder = mr;

      mr.ondataavailable = function (e) { if (e.data.size > 0) state.recChunks.push(e.data); };
      mr.onstop = function () {
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        var blob = new Blob(state.recChunks, { type: mr.mimeType || "audio/webm" });
        if (state.recordings[key]) URL.revokeObjectURL(state.recordings[key]);
        state.recordings[key] = URL.createObjectURL(blob);
        if (btn) { btn.textContent = "🎙️ 다시 녹음"; btn.classList.remove("recording"); }
        var playWrap = document.getElementById("rec-play-" + key);
        if (playWrap) {
          playWrap.style.display = "inline-flex";
          var audioEl = document.getElementById("rec-audio-" + key);
          if (audioEl) audioEl.src = state.recordings[key];
        }
        incRep(key);
      };

      mr.start();
      if (btn) { btn.textContent = "⏹ 녹음 중지"; btn.classList.add("recording"); }
    }).catch(function (err) {
      alert("마이크 권한이 필요합니다: " + err.message);
    });
  }

  function playRecording(chunkIdx) {
    var c = getCurrentCombo();
    var key = c.id + "_" + chunkIdx;
    var audioEl = document.getElementById("rec-audio-" + key);
    if (audioEl && audioEl.src) {
      audioEl.currentTime = 0;
      audioEl.play();
    }
  }

  // ---------------- 3. Real-Time STT Pronunciation/Word Grader ----------------
  function normalizeWord(w) {
    return (w || "").toLowerCase().replace(/[^a-z0-9']/g, "");
  }

  function startSTTCheck(chunkIdx) {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert("실시간 음성인식 채점은 Chrome / Edge / Safari 브라우저에서 지원됩니다.");
      return;
    }
    var c = getCurrentCombo();
    var key = c.id + "_" + chunkIdx;
    var resEl = document.getElementById("stt-res-" + key);
    var btn = document.getElementById("stt-btn-" + key);

    if (state.recognition && state.activeSttKey === key) {
      state.recognition.stop();
      return;
    }
    if (state.recognition) {
      try { state.recognition.stop(); } catch (e) {}
    }

    var rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = true;
    state.recognition = rec;
    state.activeSttKey = key;

    var finalTranscript = "";
    if (btn) { btn.textContent = "⏹ 채점 종료"; btn.classList.add("recording"); }
    if (resEl) {
      resEl.style.display = "block";
      resEl.innerHTML = '<span style="color:var(--accent);font-weight:600;">🎤 듣고 있습니다... 영어로 문단을 말한 뒤 [채점 종료]를 누르세요.</span>';
    }

    rec.onresult = function (event) {
      var interim = "";
      finalTranscript = "";
      for (var i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript + " ";
        else interim += event.results[i][0].transcript;
      }
      renderSttDiff(c.chunks[chunkIdx].en, (finalTranscript + interim).trim(), resEl, false);
    };

    rec.onend = function () {
      if (btn) { btn.textContent = "🎯 AI 발음·문장 채점"; btn.classList.remove("recording"); }
      state.activeSttKey = null;
      if (finalTranscript.trim()) {
        renderSttDiff(c.chunks[chunkIdx].en, finalTranscript.trim(), resEl, true);
        incRep(key);
      }
    };

    rec.onerror = function (e) {
      if (resEl) resEl.innerHTML = '<span style="color:var(--warn-text);">⚠️ 음성 인식 오류: ' + escapeHtml(e.error) + '</span>';
    };

    rec.start();
  }

  function renderSttDiff(targetRaw, spokenText, resEl, isFinal) {
    if (!resEl) return;
    var targetWords = stripMarkup(targetRaw).split(/\s+/).filter(Boolean);
    var spokenSet = {};
    spokenText.split(/\s+/).forEach(function (w) {
      var nw = normalizeWord(w);
      if (nw) spokenSet[nw] = (spokenSet[nw] || 0) + 1;
    });
    var used = {};
    var matched = 0;
    var diffHtml = targetWords.map(function (orig) {
      var nw = normalizeWord(orig);
      if (nw && spokenSet[nw] && (used[nw] || 0) < spokenSet[nw]) {
        used[nw] = (used[nw] || 0) + 1;
        matched++;
        return '<span class="stt-ok">' + escapeHtml(orig) + '</span>';
      }
      return '<span class="stt-miss">' + escapeHtml(orig) + '</span>';
    }).join(" ");

    var score = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 0;
    var badge = score >= 85 ? "🏆 AL 쉐도잉 통과!" : score >= 65 ? "👍 IH 수준! 빨간 단어 집중 연습" : "🔁 빨간색 누락/발음 주의 단어를 다시 말해보세요";
    resEl.innerHTML =
      '<div class="stt-head"><strong>' + (isFinal ? "최종 정확도: " : "실시간 매칭: ") + score + '%</strong> (' + matched + '/' + targetWords.length + ' 단어) · <span>' + badge + '</span></div>' +
      '<div class="stt-diff">' + diffHtml + '</div>' +
      '<div class="stt-heard">인식된 내 발화: “' + escapeHtml(spokenText) + '”</div>';
  }

  // ---------------- 4. Timer & UI Rendering ----------------
  function updateTimerUI() {
    var m = String(Math.floor(state.timerLeft / 60)).padStart(2, "0");
    var s = String(state.timerLeft % 60).padStart(2, "0");
    var tEl = document.getElementById("timer");
    if (tEl) tEl.textContent = m + ":" + s;
    var bEl = document.getElementById("timer-bar");
    if (bEl) bEl.style.width = ((state.timerLeft / state.timerTotal) * 100) + "%";
  }
  function startTimer() {
    if (state.timerId) return;
    state.timerId = setInterval(function () {
      if (state.timerLeft > 0) { state.timerLeft--; updateTimerUI(); }
      else { pauseTimer(); }
    }, 1000);
  }
  function pauseTimer() { clearInterval(state.timerId); state.timerId = null; }
  function resetTimer(sec) { pauseTimer(); state.timerTotal = sec; state.timerLeft = sec; updateTimerUI(); }

  function getCurrentCombo() {
    if (!state.data || !state.data.combos) return null;
    return state.data.combos.find(function (x) { return x.id === state.currentCombo; }) || state.data.combos[0];
  }

  function renderComboTabs() {
    var box = document.getElementById("combo-tabs");
    if (!box || !state.data) return;
    box.innerHTML = state.data.combos.map(function (c) {
      var active = c.id === state.currentCombo ? "active" : "";
      return '<button class="' + active + '" onclick="OpicTrainer.selectCombo(\'' + c.id + '\')">' + escapeHtml(c.short_tab || c.badge) + '</button>';
    }).join("");
  }

  function renderCombo() {
    var c = getCurrentCombo();
    if (!c) return;
    renderComboTabs();
    var ytBtn = (state.data.youtube_id && c.yt_start != null)
      ? '<a class="btn-link" href="https://youtu.be/' + state.data.youtube_id + '?t=' + c.yt_start + '" target="_blank">🎬 원본 강의 구간 보기 (' + formatSec(c.yt_start) + ')</a>'
      : "";

    var html = '<div class="q-card">' +
      '<div class="q-top"><span class="q-badge">' + escapeHtml(c.badge) + '</span>' + ytBtn + '</div>' +
      '<p class="q-text">“' + escapeHtml(c.question) + '”</p>' +
      '<p class="q-tip">💡 ' + escapeHtml(c.tip) + '</p>' +
      '<div class="btn-group" style="margin-top:12px;">' +
        '<button onclick="OpicTrainer.speakQuestion()">🔊 에바 질문 듣기</button>' +
        '<button class="primary" onclick="OpicTrainer.speakCombo()">🔊 콤보 모범답변 전체 듣기</button>' +
      '</div></div>';

    c.chunks.forEach(function (ch, idx) {
      var key = c.id + "_" + idx;
      var reps = state.reps[key] || 0;
      var hasRec = !!state.recordings[key];
      html += '<div class="chunk-card">' +
        '<div class="chunk-top">' +
          '<span class="chunk-lbl">' + escapeHtml(ch.label) + ' <span class="rep-pill" id="rep-' + key + '">🔥 ' + reps + '회</span></span>' +
          '<div class="btn-group">' +
            '<button onclick="OpicTrainer.speakChunk(' + idx + ')">🔊 듣기</button>' +
            '<button class="accent-outline" onclick="OpicTrainer.startEchoChunk(' + idx + ', 2)">🔁 에코 2회</button>' +
            '<button id="rec-btn-' + key + '" onclick="OpicTrainer.toggleRecord(' + idx + ')">🎙️ 녹음</button>' +
            '<span id="rec-play-' + key + '" style="display:' + (hasRec ? 'inline-flex' : 'none') + ';align-items:center;gap:6px;">' +
              '<button onclick="OpicTrainer.playRecording(' + idx + ')">▶️ 내 녹음</button>' +
              '<audio id="rec-audio-' + key + '" src="' + (state.recordings[key] || '') + '" style="display:none;"></audio>' +
            '</span>' +
            '<button id="stt-btn-' + key + '" onclick="OpicTrainer.startSTTCheck(' + idx + ')">🎯 AI 발음·문장 채점</button>' +
          '</div>' +
        '</div>' +
        '<p class="chunk-en">' + formatEnText(ch.en) + '</p>' +
        (state.showKo ? '<p class="chunk-ko">' + escapeHtml(ch.ko) + '</p>' : '') +
        '<div class="stt-box" id="stt-res-' + key + '" style="display:none;"></div>' +
      '</div>';
    });

    document.getElementById("combo-container").innerHTML = html;
  }

  function formatSec(sec) {
    var m = Math.floor(sec / 60);
    var s = String(sec % 60).padStart(2, "0");
    return m + ":" + s;
  }

  function cleanForTts(expr) {
    return (expr || "")
      .replace(/\([^)]*\)/g, " ")      // remove Korean/parenthetical notes like (육체), (감정)
      .replace(/[~～]/g, " ")          // remove tilde placeholders
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitExpressions(goodStr) {
    return String(goodStr || "")
      .split(/\s*\/\s*/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

  function speakSequence(exprList) {
    if (!("speechSynthesis" in window)) {
      alert("이 브라우저는 Web Speech TTS를 지원하지 않습니다.");
      return;
    }
    stopAllAudio();
    var cleaned = exprList.map(cleanForTts).filter(Boolean);
    if (!cleaned.length) return;
    var idx = 0;
    function next() {
      if (idx >= cleaned.length) return;
      var u = new SpeechSynthesisUtterance(cleaned[idx]);
      u.lang = "en-US";
      u.rate = state.ttsRate;
      var v = pickEnglishVoice();
      if (v) u.voice = v;
      idx++;
      u.onend = function () {
        if (idx < cleaned.length) {
          state.echoTimerId = setTimeout(next, 420);
        }
      };
      window.speechSynthesis.speak(u);
    }
    next();
  }

  function renderCards() {
    var g = document.getElementById("card-grid");
    if (!g || !state.data) return;
    g.innerHTML = (state.data.cards || []).map(function (c, i) {
      var exprs = splitExpressions(c.good);
      var exprBtns = exprs.map(function (ex, ei) {
        return '<button class="expr-audio-btn" onclick="event.stopPropagation();OpicTrainer.speakCardExpr(' + i + ',' + ei + ')" title="이 표현 발음 듣기">🔊 ' + escapeHtml(ex) + '</button>';
      }).join("");
      var allBtn = exprs.length > 1
        ? '<button class="expr-audio-btn expr-all-btn" onclick="event.stopPropagation();OpicTrainer.speakCardAll(' + i + ')">🔊 전체 순서대로 듣기</button>'
        : "";
      return '<div class="flip-card" id="fc-' + i + '" onclick="OpicTrainer.flipCard(' + i + ')">' +
        '<div class="fc-tag">Tap to Reveal AL #' + (i + 1) + (exprs.length > 1 ? ' · ' + exprs.length + '개 표현' : '') + '</div>' +
        '<div class="fc-bad">' + escapeHtml(c.bad) + '</div>' +
        '<div class="fc-good">' +
          '<div class="expr-btn-wrap">' + exprBtns + allBtn + '</div>' +
        '</div>' +
        '<div class="fc-note">' + escapeHtml(c.note) + '</div></div>';
    }).join("");
  }

  function renderProns() {
    var g = document.getElementById("pron-grid");
    if (!g || !state.data) return;
    g.innerHTML = (state.data.pronunciations || []).map(function (p) {
      return '<div class="pron-card"><div>' +
        '<div class="pron-word">' + escapeHtml(p.word) + ' <span class="pron-ipa">' + escapeHtml(p.ipa || "") + '</span></div>' +
        '<div class="pron-tip">' + escapeHtml(p.tip) + '</div></div>' +
        '<button onclick="OpicTrainer.speakRaw(\'' + escapeHtml(p.word).replace(/'/g, "\\'") + '\')">🔊</button></div>';
    }).join("");
  }

  function renderQuiz() {
    var g = document.getElementById("quiz-container");
    if (!g || !state.data) return;
    g.innerHTML = (state.data.quiz || []).map(function (q, qi) {
      var opts = q.opts.map(function (o, oi) {
        return '<button onclick="OpicTrainer.answerQuiz(' + qi + ',' + oi + ')">' + escapeHtml(o) + '</button>';
      }).join("");
      return '<div class="quiz-item"><div class="quiz-q">' + escapeHtml(q.q) + '</div>' +
        '<div class="quiz-opts">' + opts + '</div>' +
        '<div class="quiz-exp" id="qexp-' + qi + '"></div></div>';
    }).join("");
  }

  function renderPenalties() {
    var g = document.getElementById("pen-list");
    if (!g || !state.data) return;
    g.innerHTML = (state.data.penalties || []).map(function (p, i) {
      return '<li><input type="checkbox" id="pen-' + i + '"><label for="pen-' + i + '"><strong>#' + (i + 1) + '.</strong> ' + escapeHtml(p) + '</label></li>';
    }).join("");
  }

  global.OpicTrainer = {
    init: function (data, lessonId) {
      state.data = data;
      state.lessonId = lessonId || data.slug || "default";
      state.reps = loadReps(state.lessonId);
      state.currentCombo = (data.combos && data.combos[0]) ? data.combos[0].id : null;
      if (window.speechSynthesis) { window.speechSynthesis.onvoiceschanged = pickEnglishVoice; }
      renderCombo();
      renderCards();
      renderProns();
      renderQuiz();
      renderPenalties();
      updateTimerUI();
      updateTotalReps();
    },
    selectCombo: function (id) { stopAllAudio(); state.currentCombo = id; renderCombo(); },
    setRate: function (r) {
      state.ttsRate = r;
      document.querySelectorAll("[data-rate]").forEach(function (b) {
        b.classList.toggle("active", parseFloat(b.getAttribute("data-rate")) === r);
      });
    },
    setBlurMode: function (m) {
      state.blurMode = m;
      document.querySelectorAll("[data-blur]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-blur") === m);
      });
      renderCombo();
    },
    toggleKo: function () {
      state.showKo = !state.showKo;
      var btn = document.getElementById("btn-ko");
      if (btn) btn.textContent = state.showKo ? "한글 숨기기" : "한글 보기";
      renderCombo();
    },
    toggleIntonation: function () {
      state.showIntonation = !state.showIntonation;
      var btn = document.getElementById("btn-into");
      if (btn) btn.classList.toggle("active", state.showIntonation);
      renderCombo();
    },
    speakRaw: function (txt) { speakText(cleanForTts(txt)); },
    speakCardExpr: function (cardIdx, exprIdx) {
      var c = (state.data && state.data.cards) ? state.data.cards[cardIdx] : null;
      if (!c) return;
      var exprs = splitExpressions(c.good);
      if (exprs[exprIdx]) speakText(cleanForTts(exprs[exprIdx]));
    },
    speakCardAll: function (cardIdx) {
      var c = (state.data && state.data.cards) ? state.data.cards[cardIdx] : null;
      if (!c) return;
      speakSequence(splitExpressions(c.good));
    },
    speakQuestion: function () { var c = getCurrentCombo(); if (c) speakText(c.question); },
    speakChunk: function (idx) {
      var c = getCurrentCombo();
      if (c && c.chunks[idx]) {
        speakText(c.chunks[idx].en, function () { incRep(c.id + "_" + idx); });
      }
    },
    speakCombo: function () {
      var c = getCurrentCombo();
      if (c) speakText(c.chunks.map(function (x) { return x.en; }).join(" "));
    },
    startEchoChunk: startEchoChunk,
    stopAllAudio: stopAllAudio,
    toggleRecord: toggleRecord,
    playRecording: playRecording,
    startSTTCheck: startSTTCheck,
    startTimer: startTimer,
    pauseTimer: pauseTimer,
    resetTimer: resetTimer,
    flipCard: function (i) { var el = document.getElementById("fc-" + i); if (el) el.classList.toggle("flipped"); },
    flipAll: function (open) {
      (state.data.cards || []).forEach(function (_, i) {
        var el = document.getElementById("fc-" + i);
        if (el) el.classList.toggle("flipped", open);
      });
    },
    answerQuiz: function (qi, oi) {
      var q = state.data.quiz[qi];
      var ok = (oi === q.ans);
      state.quizAnswered[qi] = ok;
      var el = document.getElementById("qexp-" + qi);
      el.className = "quiz-exp show " + (ok ? "ok" : "no");
      el.textContent = (ok ? "✅ 정답! " : "❌ 오답! 정답은 \"" + q.opts[q.ans] + "\". ") + q.exp;
      var solved = Object.keys(state.quizAnswered).length;
      var right = Object.values(state.quizAnswered).filter(Boolean).length;
      var sc = document.getElementById("quiz-score");
      if (sc) sc.textContent = solved + " / " + state.data.quiz.length + " 풀이 (정답 " + right + "개)";
    },
  };
})(window);
