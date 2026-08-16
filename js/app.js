/* ============================================================
   TypeStorm · app.js
   零依赖打字测速与训练核心逻辑
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 元素引用 ---------- */
  const $ = (id) => document.getElementById(id);
  const textPanel = $("textPanel");
  const promptText = $("promptText");
  const liveWpm = $("liveWpm");
  const liveAcc = $("liveAcc");
  const liveChars = $("liveChars");
  const liveLeft = $("liveLeft");
  const results = $("results");
  const timePicker = $("timePicker");

  const STORE_KEY = "typestorm_history";
  const SETTINGS_KEY = "typestorm_settings";

  /* ---------- 状态 ---------- */
  let mode = "words";     // words | quotes | text
  let duration = 30;      // 秒
  let target = "";        // 当前目标文本
  let typed = "";         // 已输入
  let startTime = null;
  let timer = null;
  let running = false;
  let finished = false;
  let errors = 0;
  let totalChars = 0;
  let perSecondErrors = [];   // 用于一致性计算
  let perSecondCorrect = [];
  let best = loadBest();

  /* ---------- 文本生成 ---------- */
  function generateText() {
    if (mode === "words") {
      const count = Math.max(20, Math.round(duration / 1.2));
      const words = [];
      for (let i = 0; i < count; i++) {
        words.push(TYPESTORM_WORDS[Math.floor(Math.random() * TYPESTORM_WORDS.length)]);
      }
      return words.join(" ");
    }
    if (mode === "quotes") {
      return TYPESTORM_QUOTES[Math.floor(Math.random() * TYPESTORM_QUOTES.length)];
    }
    // text 模式：拼接名言组成短文
    const shuffled = TYPESTORM_QUOTES.slice().sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4).join(" ");
  }

  function renderPrompt() {
    promptText.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (let i = 0; i < target.length; i++) {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = target[i] === " " ? "\u00A0" : target[i];
      span.dataset.i = i;
      frag.appendChild(span);
    }
    promptText.appendChild(frag);
  }

  function updateHighlight() {
    const chars = promptText.querySelectorAll(".char");
    for (let i = 0; i < chars.length; i++) {
      const el = chars[i];
      el.classList.remove("correct", "incorrect", "current", "space-incorrect");
      if (i < typed.length) {
        if (typed[i] === target[i]) el.classList.add("correct");
        else el.classList.add(target[i] === " " ? "space-incorrect" : "incorrect");
      } else if (i === typed.length) {
        el.classList.add("current");
      }
    }
  }

  /* ---------- 计时 ---------- */
  function startIfNeeded() {
    if (!running && typed.length === 1) {
      running = true;
      startTime = Date.now();
      timer = setInterval(tick, 1000);
    }
  }

  function tick() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const left = duration - elapsed;
    if (left < 0) { finish(); return; }
    liveLeft.textContent = left + "s";
    updateLive();
  }

  function updateLive() {
    const elapsed = (Date.now() - startTime) / 1000;
    const minutes = elapsed / 60 || 0.0001;
    const netChars = typed.length - errors;
    const wpm = Math.round((netChars / 5) / minutes);
    const acc = typed.length ? Math.round(((typed.length - errors) / typed.length) * 100) : 100;
    liveWpm.textContent = wpm;
    liveAcc.textContent = acc + "%";
    liveChars.textContent = typed.length;
  }

  /* ---------- 输入处理 ---------- */
  function onKey(e) {
    if (finished) return;
    if (e.key === "Escape") { resetSame(); return; }
    if (e.key.length === 1) {
      e.preventDefault();
      if (typed.length >= target.length) { finish(); return; }
      typed += e.key;
      if (e.key !== target[typed.length - 1]) errors++;
      totalChars++;
      if (running) {
        const sec = Math.floor((Date.now() - startTime) / 1000);
        perSecondErrors[sec] = (perSecondErrors[sec] || 0) + (e.key !== target[typed.length - 1] ? 1 : 0);
        perSecondCorrect[sec] = (perSecondCorrect[sec] || 0) + 1;
      }
      startIfNeeded();
      updateHighlight();
      updateLive();
      if (typed.length >= target.length) finish();
    }
  }

  /* ---------- 完成 ---------- */
  function finish() {
    clearInterval(timer);
    running = false;
    finished = true;
    const elapsed = (Date.now() - startTime) / 1000;
    const minutes = elapsed / 60 || 0.0001;
    const netChars = typed.length - errors;
    const wpm = Math.round((netChars / 5) / minutes);
    const cpm = Math.round(netChars / minutes);
    const acc = typed.length ? Math.round(((typed.length - errors) / typed.length) * 100) : 100;
    const consistency = calcConsistency();

    $("rWpm").textContent = wpm;
    $("rCpm").textContent = cpm;
    $("rAcc").textContent = acc + "%";
    $("rCons").textContent = consistency + "%";
    $("rErrors").textContent = errors;
    $("rBest").textContent = best;

    results.classList.remove("hidden");
    results.setAttribute("aria-hidden", "false");
    results.scrollIntoView({ behavior: "smooth", block: "center" });

    // 更新个人最佳
    if (wpm > best) {
      best = wpm;
      $("rBest").textContent = best;
      saveBest(best);
    }
  }

  function calcConsistency() {
    const secs = Math.max(1, perSecondCorrect.length);
    let sum = 0, count = 0;
    for (let i = 0; i < perSecondCorrect.length; i++) {
      const c = perSecondCorrect[i] || 0;
      if (c > 0) {
        const err = perSecondErrors[i] || 0;
        const pct = Math.round((err / (c + err)) * 100);
        sum += pct;
        count++;
      }
    }
    if (!count) return 100;
    return Math.max(0, 100 - Math.round(sum / count));
  }

  /* ---------- 重置 ---------- */
  function resetSame() {
    clearInterval(timer);
    typed = ""; errors = 0; totalChars = 0;
    running = false; finished = false; startTime = null;
    perSecondErrors = []; perSecondCorrect = [];
    liveWpm.textContent = "0";
    liveAcc.textContent = "100%";
    liveChars.textContent = "0";
    liveLeft.textContent = duration + "s";
    results.classList.add("hidden");
    results.setAttribute("aria-hidden", "true");
    renderPrompt();
    updateHighlight();
    textPanel.focus();
  }

  function newTest() {
    target = generateText();
    resetSame();
  }

  /* ---------- 个人最佳 / 历史 ---------- */
  function loadBest() {
    try { return parseInt(localStorage.getItem("typestorm_best") || "0", 10) || 0; }
    catch (e) { return 0; }
  }
  function saveBest(v) {
    try { localStorage.setItem("typestorm_best", String(v)); } catch (e) {}
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); }
    catch (e) { return []; }
  }
  function saveHistory(entry) {
    const list = loadHistory();
    list.push(entry);
    if (list.length > 200) list.shift();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) {}
  }

  /* ---------- 模式 / 时长切换 ---------- */
  function setMode(m) {
    mode = m;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
    timePicker.style.display = m === "words" ? "flex" : "none";
    newTest();
  }

  function setDuration(sec) {
    duration = sec;
    document.querySelectorAll(".time-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.sec) === sec));
    newTest();
    liveLeft.textContent = sec + "s";
  }

  /* ---------- 保存记录 ---------- */
  function saveCurrentRecord() {
    const wpm = parseInt($("rWpm").textContent, 10);
    const acc = $("rAcc").textContent;
    const cons = $("rCons").textContent;
    const record = {
      time: new Date().toISOString(),
      mode,
      wpm,
      acc,
      consistency: cons
    };
    saveHistory(record);
    renderHistory();
    renderSummary();
  }

  /* ---------- 历史渲染 ---------- */
  function renderHistory() {
    const list = loadHistory();
    const body = $("historyBody");
    const empty = $("historyEmpty");
    body.innerHTML = "";
    if (!list.length) { empty.style.display = "block"; return; }
    empty.style.display = "none";
    const recent = list.slice(-20).reverse();
    const modeNames = { words: "单词", quotes: "名言", text: "短文" };
    recent.forEach((r) => {
      const tr = document.createElement("tr");
      const d = new Date(r.time);
      const time = d.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
      tr.innerHTML =
        "<td>" + time + "</td>" +
        "<td>" + (modeNames[r.mode] || r.mode) + "</td>" +
        "<td>" + r.wpm + "</td>" +
        "<td>" + r.acc + "</td>" +
        "<td>" + r.consistency + "</td>";
      body.appendChild(tr);
    });
  }

  function renderSummary() {
    const list = loadHistory();
    const el = $("statsSummary");
    if (!list.length) { el.innerHTML = ""; return; }
    const wpmArr = list.map((r) => Number(r.wpm));
    const avg = Math.round(wpmArr.reduce((a, b) => a + b, 0) / wpmArr.length);
    const max = Math.max(...wpmArr);
    const latest = Number(wpmArr[wpmArr.length - 1]);
    el.innerHTML =
      '<span class="summary-chip">共 <strong>' + list.length + '</strong> 次记录</span>' +
      '<span class="summary-chip">平均 <strong>' + avg + '</strong> WPM</span>' +
      '<span class="summary-chip">最高 <strong>' + max + '</strong> WPM</span>' +
      '<span class="summary-chip">最近 <strong>' + latest + '</strong> WPM</span>';
    drawChart(list);
  }

  /* ---------- 趋势图（Canvas 手绘） ---------- */
  function drawChart(list) {
    const canvas = $("trendChart");
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const rectW = canvas.parentElement.clientWidth;
    const rectH = 260;
    canvas.width = rectW * dpr;
    canvas.height = rectH * dpr;
    canvas.style.height = rectH + "px";
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rectW, rectH);

    const pad = { l: 44, r: 16, t: 20, b: 30 };
    const w = rectW - pad.l - pad.r;
    const h = rectH - pad.t - pad.b;
    const data = list.map((r) => Number(r.wpm));
    const show = data.slice(-40);
    const maxV = Math.max(...show, 1);
    const step = w / Math.max(1, show.length - 1);

    // 网格
    ctx.strokeStyle = "#262d3f";
    ctx.fillStyle = "#8b93a7";
    ctx.font = "11px monospace";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + h - (h * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(rectW - pad.r, y);
      ctx.stroke();
      ctx.fillText(Math.round((maxV * i) / 4), 6, y + 4);
    }

    // 折线
    if (show.length > 1) {
      ctx.strokeStyle = "#35e0a1";
      ctx.lineWidth = 2.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      show.forEach((v, i) => {
        const x = pad.l + i * step;
        const y = pad.t + h - (v / maxV) * h;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.stroke();
      // 渐变填充
      const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + h);
      grad.addColorStop(0, "rgba(53,224,161,0.25)");
      grad.addColorStop(1, "rgba(53,224,161,0)");
      ctx.lineTo(pad.l + (show.length - 1) * step, pad.t + h);
      ctx.lineTo(pad.l, pad.t + h);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  /* ---------- 主题 ---------- */
  function initTheme() {
    const saved = localStorage.getItem("typestorm_theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "light" ? "" : "light";
    if (next) document.documentElement.setAttribute("data-theme", next);
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem("typestorm_theme", next || "dark"); } catch (e) {}
  }

  /* ---------- 事件绑定 ---------- */
  function bind() {
    document.querySelectorAll(".mode-btn").forEach((b) =>
      b.addEventListener("click", () => setMode(b.dataset.mode)));
    document.querySelectorAll(".time-btn").forEach((b) =>
      b.addEventListener("click", () => setDuration(Number(b.dataset.sec))));
    textPanel.addEventListener("keydown", onKey);
    $("newTestBtn").addEventListener("click", newTest);
    $("restartBtn").addEventListener("click", resetSame);
    $("againBtn").addEventListener("click", newTest);
    $("saveBtn").addEventListener("click", saveCurrentRecord);
    $("themeToggle").addEventListener("click", toggleTheme);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && !textPanel.matches(":focus")) {
        e.preventDefault();
        const modes = ["words", "quotes", "text"];
        const idx = modes.indexOf(mode);
        setMode(modes[(idx + 1) % modes.length]);
      }
    });
    window.addEventListener("resize", renderSummary);
  }

  /* ---------- 启动 ---------- */
  function init() {
    initTheme();
    bind();
    $("year").textContent = new Date().getFullYear();
    newTest();
    renderHistory();
    renderSummary();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();