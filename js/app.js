/* Final Lab — Physics II exam trainer. Vanilla JS, no build step. */
(function () {
  "use strict";

  const { fmt } = window.PHYS;
  const THEORY = window.THEORY;
  const FORMULA_CARDS = window.FORMULA_CARDS || [];
  const PROBLEMS = window.PROBLEM_TYPES;
  const MCQS = window.MCQS;
  const CARD0 = window.CARD0;
  const TEST_QUESTIONS = window.TEST_QUESTIONS || [];
  const THEORY_BY_ID = Object.fromEntries(THEORY.map(t => [t.id, t]));
  const PROBLEM_BY_ID = Object.fromEntries(PROBLEMS.map(p => [p.id, p]));
  const MCQ_BY_ID = Object.fromEntries(MCQS.map(m => [m.id, m]));
  const KEY = "physics2-final-lab-v1";
  const VOICE_KEY = "physics2-final-lab-voice-v1";
  const SOURCE_URL = "https://physics-final-site.pages.dev/";
  const TEST_LABELS = { midterm: "Midterm Quiz", actual: "Actual Midterm", guru: "Gurumuda Practice", card0: "Card №0 Quiz", quick: "Mixed Quiz", topic: "Topic Quiz" };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ───────────────────────── icons ───────────────────────── */
  const ICONS = {
    home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/><path d="M8 7h7M8 11h5"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M9 2h6"/><path d="M12 2v3"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    play: '<path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
    upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M4 3h16"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M7 7l1 14h8l1-14"/><path d="M10 11v6M14 11v6"/>',
    alert: '<path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5"/><path d="M12 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shuffle: '<path d="M3 7h4l10 10h4"/><path d="M17 3l4 4-4 4"/><path d="M3 17h4l10-10h4"/><path d="M17 13l4 4-4 4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 5h11l-2 4 2 4H5"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  const icon = (name, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  /* ───────────────────────── state ───────────────────────── */
  function blankState() {
    return {
      version: 2,
      theory: {},
      notes: {},
      problems: {},
      mcq: {},
      mocks: [],
      mistakes: [],
      testLog: [],
      exam: null,
      lastResultId: null,
      ui: {
        theoryMode: "recall", selectedTheory: "E1", theoryFilter: "All", theoryLang: "en",
        problemView: "list", problemId: "EP15", problemTab: "learn", timerOn: true, showAllMistakes: false
      }
    };
  }
  function normalizeTestLog(log) {
    const legacyLabels = { "Midterm Part 2": "Midterm Quiz", "Card №0 MCQs": "Card №0 Quiz", "Quick mix": "Mixed Quiz", "Classmate bank": "Topic Quiz" };
    return (Array.isArray(log) ? log : []).map(e => {
      if (!e || typeof e !== "object") return null;
      const set = e.set === "classmate" ? "topic" : e.set;
      return { ...e, set, label: legacyLabels[e.label] || TEST_LABELS[set] || e.label || "Quiz" };
    }).filter(Boolean);
  }
  function loadState() {
    const base = blankState();
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return base;
      const s = JSON.parse(raw), fresh = s.version !== 2;
      const ui = fresh
        ? { ...base.ui, timerOn: s.ui && s.ui.timerOn != null ? s.ui.timerOn : true }
        : { ...base.ui, ...(s.ui || {}) };
      ui.theoryLang = ui.theoryLang === "ru" ? "ru" : "en";
      ui.theoryMode = ["recall", "quiz", "browse"].includes(ui.theoryMode) ? ui.theoryMode : "recall";
      const notes = s.notes && typeof s.notes === "object" && !Array.isArray(s.notes)
        ? Object.fromEntries(Object.entries(s.notes).filter(([k, v]) => THEORY_BY_ID[k] && typeof v === "string" && v.trim()))
        : {};
      return {
        ...base, ...s, version: 2,
        theory: s.theory || {}, notes, problems: s.problems || {}, mcq: s.mcq || {},
        mocks: Array.isArray(s.mocks) ? s.mocks : [],
        mistakes: Array.isArray(s.mistakes) ? s.mistakes : [],
        testLog: normalizeTestLog(s.testLog),
        exam: s.exam || null, lastResultId: s.lastResultId || null,
        ui
      };
    } catch (e) { return base; }
  }
  let state = loadState();
  let storageOk = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { storageOk = false; }
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function parseNumber(raw) {
    if (raw == null) return NaN;
    let s = String(raw).trim().replace(/\u2212/g, "-").replace(/[–—]/g, "-").replace(/,/g, "").replace(/\s+/g, "");
    s = s.replace(/[×xX*]10\^?([+-]?\d+)/, "e$1");
    const m = s.match(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }
  function checkNumeric(field, val) {
    if (!Number.isFinite(val)) return false;
    const ans = field.answer;
    const tol = field.tol == null ? 0.025 : field.tol;
    const tolAbs = field.tolAbs == null ? 1e-9 : field.tolAbs;
    return Math.abs(val - ans) <= Math.max(Math.abs(ans) * tol, tolAbs);
  }
  function fieldDisplay(field, value) {
    if (field.type === "mc") {
      if (value == null || value === "") return "No answer";
      const idx = Number(value);
      return field.options[idx] == null ? "No answer" : field.options[idx];
    }
    if (value == null || value === "") return "No answer";
    const v = typeof value === "number" ? value : parseNumber(value);
    if (!Number.isFinite(v)) return String(value);
    return `${fmt(v, 4)}${field.unit ? " " + field.unit : ""}`;
  }
  function fieldExpected(field) {
    return field.type === "mc" ? field.options[field.answer] : `${fmt(field.answer, 4)}${field.unit ? " " + field.unit : ""}`;
  }
  function timeAgo(ts) {
    const d = Math.floor((Date.now() - ts) / 1000);
    if (d < 60) return "just now";
    if (d < 3600) return `${Math.floor(d / 60)} min ago`;
    if (d < 86400) return `${Math.floor(d / 3600)} h ago`;
    return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  function toast(msg) {
    const el = $("#toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function navigate(hash) {
    if (location.hash === hash) renderApp({ scroll: true });
    else location.hash = hash;
  }

  /* ───────────────────────── read aloud ───────────────────────── */
  const DEFAULT_SPEECH_RATE = 1.25, MIN_SPEECH_RATE = 0.5, MAX_SPEECH_RATE = 2, SPEECH_RATE_STEP = 0.05;
  function normalizeSpeechRate(value) {
    const n = Number(value);
    if (!isFinite(n) || n <= 0) return DEFAULT_SPEECH_RATE;
    const stepped = Math.round(n / SPEECH_RATE_STEP) * SPEECH_RATE_STEP;
    return Math.round(Math.min(MAX_SPEECH_RATE, Math.max(MIN_SPEECH_RATE, stepped)) * 100) / 100;
  }
  function formatSpeechRate(value) { return `${normalizeSpeechRate(value)}×`; }
  function loadVoiceCfg() {
    const base = { provider: "browser", voiceURI: "", elevenKey: "", elevenVoiceId: "21m00Tcm4TlvDq8ikWAM", rate: DEFAULT_SPEECH_RATE };
    try {
      const o = JSON.parse(localStorage.getItem(VOICE_KEY) || "{}");
      return { ...base, ...(o && typeof o === "object" ? o : {}), provider: o && o.provider === "elevenlabs" ? "elevenlabs" : "browser", rate: normalizeSpeechRate(o && o.rate != null ? o.rate : DEFAULT_SPEECH_RATE) };
    } catch (e) { return base; }
  }
  function saveVoiceCfg(cfg) {
    voiceCfg = { ...cfg, rate: normalizeSpeechRate(cfg && cfg.rate) };
    try { localStorage.setItem(VOICE_KEY, JSON.stringify(voiceCfg)); }
    catch (e) { toast("This browser blocked saving voice settings."); }
  }
  let voiceCfg = loadVoiceCfg();
  let voicesCache = [];
  let ttsState = { token: 0, speaking: false, btn: null, audio: null, audioUrl: null, utterances: [] };
  function refreshVoices() {
    if (!("speechSynthesis" in window)) return [];
    try {
      const list = window.speechSynthesis.getVoices() || [];
      if (list.length) voicesCache = Array.from(list);
    } catch (e) { /* keep cache */ }
    return voicesCache;
  }
  function voiceLangPrefix(lang) { return lang === "ru" ? "ru" : "en"; }
  function voiceScore(v, lang = "en") {
    const name = String(v.name || "").toLowerCase(), code = String(v.lang || "").toLowerCase();
    if (!new RegExp("^" + voiceLangPrefix(lang)).test(code)) return -1000;
    let s = 0;
    // Natural / neural voices first; skip the old robotic desktop SAPI voices when better ones exist.
    if (/natural|neural|online|premium|enhanced/.test(name)) s += 140;
    if (/microsoft/.test(name) && /natural|online|neural/.test(name)) s += 40;
    if (/google/.test(name)) s += 70;
    if (/microsoft/.test(name) && !/natural|online|neural/.test(name)) s -= 60;
    const ruNames = /svetlana|dariya|irina|milena|katya|alena|yuri|dmitry|dmitri|pavel|elena|ekaterina|vera|masha|polina|sergey|andrey|alexander/;
    const enNames = /aria|jenny|guy|sonia|ryan|ava|andrew|brian|emma|samantha|serena|daniel|karen|moira|tessa|allison|alex|tom|zira|david|mark|george|susan|hazel|libby|natasha|clara/;
    if ((lang === "ru" ? ruNames : enNames).test(name)) s += 18;
    if (lang === "ru" ? /ru[-_](ru|by|kz)/.test(code) : /en[-_](us|gb|au|ca)/.test(code)) s += 8;
    if (v.localService) s += 2;
    if (v.default) s += 1;
    return s;
  }
  function pickBrowserVoice(preferredURI, lang = "en") {
    const list = refreshVoices().filter(v => new RegExp("^" + voiceLangPrefix(lang), "i").test(v.lang || ""));
    if (!list.length) return null;
    const uri = preferredURI != null ? preferredURI : voiceCfg.voiceURI;
    if (uri) { const chosen = list.find(v => v.voiceURI === uri); if (chosen) return chosen; }
    return list.slice().sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang))[0];
  }
  function voiceOptionsHtml(selectedURI) {
    const all = refreshVoices().filter(v => /^(en|ru)/i.test(v.lang || ""));
    const auto = `<option value="">${all.length ? "Best available natural voice (auto)" : "Default browser voice"}</option>`;
    if (!all.length) return auto;
    const group = (label, lang, code) => {
      const list = all.filter(v => new RegExp("^" + code, "i").test(v.lang || "")).sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang));
      if (!list.length) return "";
      return `<optgroup label="${label}">` + list.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === selectedURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})${/natural|neural|online/i.test(v.name) ? " · natural" : ""}</option>`).join("") + `</optgroup>`;
    };
    return auto + group("English", "en", "en") + group("Русский", "ru", "ru");
  }
  const GREEK_WORDS = { alpha: "alpha", beta: "beta", gamma: "gamma", delta: "delta", epsilon: "epsilon", varepsilon: "epsilon", zeta: "zeta", eta: "eta", theta: "theta", vartheta: "theta", iota: "iota", kappa: "kappa", lambda: "lambda", mu: "mu", nu: "nu", xi: "xi", pi: "pi", rho: "rho", sigma: "sigma", tau: "tau", upsilon: "upsilon", phi: "phi", varphi: "phi", chi: "chi", psi: "psi", omega: "omega", Gamma: "capital gamma", Delta: "capital delta", Theta: "capital theta", Lambda: "capital lambda", Sigma: "capital sigma", Phi: "capital phi", Psi: "capital psi", Omega: "capital omega" };
  const TEX_WORDS = { times: " times ", cdot: " times ", div: " divided by ", pm: " plus or minus ", mp: " minus or plus ", approx: " approximately ", sim: " approximately ", le: " less than or equal to ", leq: " less than or equal to ", ge: " greater than or equal to ", geq: " greater than or equal to ", ne: " not equal to ", neq: " not equal to ", ll: " much less than ", gg: " much greater than ", propto: " proportional to ", infty: " infinity ", to: " to ", rightarrow: " to ", leftarrow: " from ", Rightarrow: " implies ", implies: " implies ", perp: " perpendicular to ", parallel: " parallel to ", angle: " angle ", triangle: " triangle ", int: " integral of ", oint: " closed integral of ", sum: " sum of ", prod: " product of ", partial: " partial ", nabla: " del ", sin: " sine ", cos: " cosine ", tan: " tangent ", cot: " cotangent ", csc: " cosecant ", sec: " secant ", arcsin: " arc sine ", arccos: " arc cosine ", arctan: " arc tangent ", ln: " natural log ", log: " log ", exp: " exponential of ", max: " maximum ", min: " minimum ", lim: " limit ", hbar: " h bar ", ell: " L ", circ: " degrees ", degree: " degrees ", ldots: " and so on ", dots: " and so on ", quad: " , ", qquad: " , ", right: " ", left: " ", big: " ", Big: " ", bigg: " ", Bigg: " ", displaystyle: " ", limits: " ", nolimits: " ", notag: " ", mathrm: " ", vec: " ", hat: " ", boldsymbol: " ", overline: " ", overrightarrow: " ", text: " ", textrm: " ", textbf: " ", mathcal: " ", mathbb: " ", operatorname: " " };
  const GREEK_WORDS_RU = { alpha: "альфа", beta: "бета", gamma: "гамма", delta: "дельта", epsilon: "эпсилон", varepsilon: "эпсилон", zeta: "дзета", eta: "эта", theta: "тета", vartheta: "тета", iota: "йота", kappa: "каппа", lambda: "лямбда", mu: "мю", nu: "ню", xi: "кси", pi: "пи", rho: "ро", sigma: "сигма", tau: "тау", upsilon: "ипсилон", phi: "фи", varphi: "фи", chi: "хи", psi: "пси", omega: "омега", Gamma: "большая гамма", Delta: "большая дельта", Theta: "большая тета", Lambda: "большая лямбда", Sigma: "большая сигма", Phi: "большая фи", Psi: "большая пси", Omega: "большая омега" };
  const TEX_WORDS_RU = { times: " умножить на ", cdot: " умножить на ", div: " делить на ", pm: " плюс-минус ", mp: " минус-плюс ", approx: " приблизительно ", sim: " приблизительно ", le: " меньше или равно ", leq: " меньше или равно ", ge: " больше или равно ", geq: " больше или равно ", ne: " не равно ", neq: " не равно ", ll: " намного меньше ", gg: " намного больше ", propto: " пропорционально ", infty: " бесконечность ", to: " к ", rightarrow: " к ", leftarrow: " от ", Rightarrow: " следует ", implies: " следует ", perp: " перпендикулярно ", parallel: " параллельно ", angle: " угол ", triangle: " треугольник ", int: " интеграл от ", oint: " замкнутый интеграл от ", sum: " сумма ", prod: " произведение ", partial: " частная производная ", nabla: " набла ", sin: " синус ", cos: " косинус ", tan: " тангенс ", cot: " котангенс ", csc: " косеканс ", sec: " секанс ", arcsin: " арксинус ", arccos: " арккосинус ", arctan: " арктангенс ", ln: " натуральный логарифм ", log: " логарифм ", exp: " экспонента от ", max: " максимум ", min: " минимум ", lim: " предел ", hbar: " аш с чертой ", ell: " эль ", circ: " градусов ", degree: " градусов ", ldots: " и так далее ", dots: " и так далее ", quad: " , ", qquad: " , ", right: " ", left: " ", big: " ", Big: " ", bigg: " ", Bigg: " ", displaystyle: " ", limits: " ", nolimits: " ", notag: " ", mathrm: " ", vec: " ", hat: " ", boldsymbol: " ", overline: " ", overrightarrow: " ", text: " ", textrm: " ", textbf: " ", mathcal: " ", mathbb: " ", operatorname: " " };
  function texToSpeech(tex, lang = "en") {
    const ru = lang === "ru", greek = ru ? GREEK_WORDS_RU : GREEK_WORDS, words = ru ? TEX_WORDS_RU : TEX_WORDS;
    let s = String(tex == null ? "" : tex);
    s = s.replace(/\\mathcal\s*\{\s*E\s*\}/g, ru ? " Э Д С " : " E M F ");
    for (let n = 0; n < 3; n++) s = s.replace(/\\(?:text|textrm|textbf|mathrm|mathbf|mathit|mathcal|mathbb|operatorname|vec|hat|bar|tilde|overline|overrightarrow)\s*\{([^{}]*)\}/g, " $1 ");
    for (let n = 0; n < 4; n++) s = s.replace(/\\(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ru ? " $1 делить на $2 " : " $1 over $2 ");
    for (let n = 0; n < 3; n++) {
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, ru ? " корень из $1 " : " square root of $1 ");
      s = s.replace(/\\sqrt\s*([A-Za-z0-9])/g, ru ? " корень из $1 " : " square root of $1 ");
    }
    s = s.replace(/\\mu\s*_\{?\s*0\s*\}?/g, ru ? " мю нулевое " : " mu naught ").replace(/\\varepsilon\s*_\{?\s*0\s*\}?/g, ru ? " эпсилон нулевое " : " epsilon naught ").replace(/\\epsilon\s*_\{?\s*0\s*\}?/g, ru ? " эпсилон нулевое " : " epsilon naught ");
    s = s.replace(/\^\s*\{?\s*\\circ\s*\}?/g, ru ? " градусов " : " degrees ").replace(/\\circ/g, ru ? " градусов " : " degrees ");
    const sup = t => { const x = String(t).trim(); return ru ? (x === "2" ? " в квадрате " : x === "3" ? " в кубе " : ` в степени ${x} `) : (x === "2" ? " squared " : x === "3" ? " cubed " : ` to the power ${x} `); };
    for (let n = 0; n < 2; n++) s = s.replace(/\^\s*\{([^{}]*)\}/g, (m, a) => sup(a));
    s = s.replace(/\^([A-Za-z0-9+\-])/g, (m, a) => sup(a));
    const sub = t => { const x = String(t).trim(); return ru ? (x === "0" ? " нулевое " : ` ${x} `) : (x === "0" ? " naught " : ` ${x} `); };
    for (let n = 0; n < 2; n++) s = s.replace(/_\s*\{([^{}]*)\}/g, (m, a) => sub(a));
    s = s.replace(/_([A-Za-z0-9])/g, (m, a) => sub(a));
    s = s.replace(/\\[,;:!> ]/g, " ").replace(/\\q?quad/g, " , ").replace(/\\\\/g, " , ");
    s = s.replace(/\\([A-Za-z]+)/g, (m, name) => (greek[name] != null ? ` ${greek[name]} ` : words[name] != null ? words[name] : " "));
    s = s.replace(/[×·⋅]/g, ru ? " умножить на " : " times ").replace(/±/g, ru ? " плюс-минус " : " plus or minus ").replace(/[≈≅]/g, ru ? " приблизительно " : " approximately ").replace(/≤/g, ru ? " меньше или равно " : " less than or equal to ").replace(/≥/g, ru ? " больше или равно " : " greater than or equal to ").replace(/≠/g, ru ? " не равно " : " not equal to ").replace(/[→⇒]/g, ru ? " к " : " to ").replace(/∞/g, ru ? " бесконечность " : " infinity ").replace(/°/g, ru ? " градусов " : " degrees ").replace(/[−–—]/g, "-");
    s = s.replace(/[⁻]/g, ru ? " в степени минус " : " minus ").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => String("⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)));
    s = s.replace(/\\/g, " ").replace(/[{}|]/g, " ").replace(/=/g, ru ? " равно " : " equals ").replace(/\+/g, ru ? " плюс " : " plus ").replace(/-/g, ru ? " минус " : " minus ").replace(/</g, ru ? " меньше " : " less than ").replace(/>/g, ru ? " больше " : " greater than ").replace(/\$/g, " ");
    return s.replace(/\s+/g, " ").replace(/\s+([.,;:])/g, "$1").trim();
  }
  function htmlToSpeech(html, lang = "en") {
    let s = String(html == null ? "" : html);
    s = s.replace(/<svg[\s\S]*?<\/svg>/gi, " ");
    s = s.replace(/\\\[([\s\S]*?)\\\]/g, (m, t) => ` ${texToSpeech(t, lang)} `);
    s = s.replace(/\\\(([\s\S]*?)\\\)/g, (m, t) => ` ${texToSpeech(t, lang)} `);
    s = s.replace(/<\s*sup[^>]*>/gi, " to the power ").replace(/<\s*sub[^>]*>/gi, " ");
    s = s.replace(/<\s*br\s*\/?\s*>/gi, ". ").replace(/<\s*\/\s*(p|li|div|h[1-6])\s*>/gi, ". ").replace(/<\s*li[^>]*>/gi, " ");
    const div = document.createElement("div"); div.innerHTML = s;
    s = (div.textContent || "").replace(/\s+/g, " ").replace(/\s+([.,;:!?])/g, "$1").replace(/([.!?])\.+/g, "$1").replace(/\.\s*\./g, ".").trim();
    return s;
  }
  function theorySpeech(t, titleOnly, lang = "en") {
    const ru = lang === "ru";
    const parts = [htmlToSpeech(t.title, lang)];
    if (!titleOnly) {
      parts.push(ru ? `Ответ состоит из ${t.points.length} пунктов.` : `The answer has ${t.points.length} points.`);
      t.points.forEach((p, i) => parts.push(`${ru ? `Пункт ${i + 1}.` : `Point ${i + 1}.`} ${htmlToSpeech(p, lang)}`));
      if (t.more) parts.push(`${ru ? "Пояснение." : "Background."} ${htmlToSpeech(t.more, lang)}`);
      if (t.hook) parts.push(`${ru ? "Запоминалка." : "Memory hook."} ${htmlToSpeech(t.hook, lang)}`);
    }
    return parts.join(" ");
  }
  function splitForSpeech(text, max = 220) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?;:]+[.!?;:]+|[^.!?;:]+$/g) || [clean];
    const chunks = []; let cur = "";
    const add = part => { partsPush(cur, part); };
    const partsPush = (c, part) => {
      if (!cur) cur = part;
      else if ((cur + " " + part).length <= max) cur += " " + part;
      else { chunks.push(cur); cur = part; }
    };
    for (const raw of sentences) {
      const sent = raw.trim(); if (!sent) continue;
      if (sent.length <= max) { add(sent); continue; }
      if (cur) { chunks.push(cur); cur = ""; }
      let c = "";
      sent.split(/,\s+/).forEach(bit => {
        if (!c) c = bit;
        else if ((c + ", " + bit).length <= max) c += ", " + bit;
        else { chunks.push(c + ","); c = bit; }
      });
      while (c.length > max) {
        const cut = c.lastIndexOf(" ", max), at = cut > 40 ? cut : max;
        chunks.push(c.slice(0, at).trim()); c = c.slice(at).trim();
      }
      if (c) chunks.push(c);
    }
    if (cur) chunks.push(cur);
    return chunks.filter(Boolean);
  }
  function restoreListenBtn(btn) {
    if (!btn) return;
    btn.classList.remove("speaking"); btn.setAttribute("aria-pressed", "false");
    if (btn.dataset.idleHtml) { btn.innerHTML = btn.dataset.idleHtml; delete btn.dataset.idleHtml; }
  }
  function markSpeakingBtn(btn) {
    if (ttsState.btn && ttsState.btn !== btn) restoreListenBtn(ttsState.btn);
    ttsState.btn = btn || null;
    if (!btn) return;
    if (!btn.dataset.idleHtml) btn.dataset.idleHtml = btn.innerHTML;
    btn.classList.add("speaking"); btn.setAttribute("aria-pressed", "true");
    btn.innerHTML = `${icon("stop")} Stop`;
  }
  function stopSpeech() {
    ttsState.token += 1; ttsState.speaking = false;
    if (ttsState.audio) { try { ttsState.audio.pause(); } catch (e) { /* ignore */ } }
    if (ttsState.audioUrl) { try { URL.revokeObjectURL(ttsState.audioUrl); } catch (e) { /* ignore */ } }
    ttsState.audio = null; ttsState.audioUrl = null;
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    ttsState.utterances = [];
    if (ttsState.btn) { restoreListenBtn(ttsState.btn); ttsState.btn = null; }
  }
  function finishSpeech(token) {
    if (token !== ttsState.token) return;
    ttsState.speaking = false; ttsState.utterances = [];
    if (ttsState.audioUrl) { try { URL.revokeObjectURL(ttsState.audioUrl); } catch (e) { /* ignore */ } }
    ttsState.audio = null; ttsState.audioUrl = null;
    if (ttsState.btn) { restoreListenBtn(ttsState.btn); ttsState.btn = null; }
  }
  function speakBrowser(text, token, cfg, lang = "en") {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") {
      toast("Read aloud is not supported in this browser."); finishSpeech(token); return;
    }
    const synth = window.speechSynthesis, voice = pickBrowserVoice(cfg && cfg.voiceURI, lang);
    const chunks = splitForSpeech(text);
    if (!chunks.length) { finishSpeech(token); return; }
    try { synth.cancel(); } catch (e) { /* ignore */ }
    ttsState.utterances = [];
    chunks.forEach((chunk, idx) => {
      const u = new SpeechSynthesisUtterance(chunk);
      if (voice) u.voice = voice;
      u.lang = (voice && voice.lang) || (lang === "ru" ? "ru-RU" : "en-US");
      u.rate = normalizeSpeechRate(cfg && cfg.rate); u.pitch = 1; u.volume = 1;
      u.onend = () => { if (token !== ttsState.token) return; if (idx === chunks.length - 1) finishSpeech(token); };
      u.onerror = ev => {
        if (token !== ttsState.token) return;
        const err = ev && ev.error;
        if (err === "interrupted" || err === "canceled") return;
        finishSpeech(token);
        if (err === "not-allowed") toast("The browser blocked audio playback. Tap Listen again.");
      };
      ttsState.utterances.push(u);
      try { synth.speak(u); } catch (e) { finishSpeech(token); }
    });
    try { if (synth.paused) synth.resume(); } catch (e) { /* ignore */ }
  }
  async function speakEleven(text, cfg, token) {
    const voiceId = String(cfg.elevenVoiceId || "21m00Tcm4TlvDq8ikWAM").trim() || "21m00Tcm4TlvDq8ikWAM";
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
      method: "POST",
      headers: { "xi-api-key": String(cfg.elevenKey || "").trim(), "Content-Type": "application/json", "Accept": "audio/mpeg" },
      body: JSON.stringify({ text: text.slice(0, 4500), model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.45, similarity_boost: 0.75, style: 0.15, use_speaker_boost: true } })
    });
    if (!res.ok) {
      let msg = ""; try { const j = await res.json(); msg = j.detail && (j.detail.message || JSON.stringify(j.detail)); } catch (e) { /* ignore */ }
      throw new Error(msg || `HTTP ${res.status}`);
    }
    const blob = await res.blob();
    if (token !== ttsState.token) return;
    const url = URL.createObjectURL(blob), audio = new Audio(url);
    try { audio.preservesPitch = true; } catch (e) { /* ignore */ }
    audio.playbackRate = normalizeSpeechRate(cfg.rate);
    ttsState.audio = audio; ttsState.audioUrl = url;
    audio.onended = () => { if (token === ttsState.token) finishSpeech(token); };
    audio.onerror = () => { if (token === ttsState.token) finishSpeech(token); };
    await audio.play();
  }
  function speakText(text, btn, cfgOverride, lang = "en") {
    stopSpeech();
    const token = ++ttsState.token, cfg = cfgOverride || voiceCfg;
    ttsState.speaking = true; markSpeakingBtn(btn || null);
    const fallback = () => { if (token !== ttsState.token) return; speakBrowser(text, token, cfg, lang); };
    if (cfg.provider === "elevenlabs") {
      if (!String(cfg.elevenKey || "").trim()) { toast("Add an ElevenLabs key in Voice settings — using the browser voice."); fallback(); return; }
      speakEleven(text, cfg, token).catch(err => {
        if (token !== ttsState.token) return;
        toast(`ElevenLabs unavailable (${err && err.message ? err.message : "connection failed"}) — using browser voice.`);
        fallback();
      });
      return;
    }
    fallback();
  }
  function listenClick(el) {
    if (ttsState.btn === el && ttsState.speaking) { stopSpeech(); return; }
    const kind = el.dataset.kind, id = el.dataset.id;
    let text = "", lang = "en";
    if (kind === "theory" || kind === "theory-title") {
      lang = theoryLang();
      const t = THEORY_BY_ID[id];
      if (t) text = theorySpeech(theoryCard(t), kind === "theory-title", lang);
    } else if (kind === "drill") {
      if (drill && drill.variant) text = htmlToSpeech(drill.variant.prompt);
    } else if (kind === "problem") {
      const v = getTypical(id); if (v) text = htmlToSpeech(v.prompt);
    }
    if (!text) { toast("Nothing to read here yet."); return; }
    speakText(text, el, null, lang);
  }
  function readVoiceForm() {
    const providerEl = $("#voice-provider");
    return {
      provider: providerEl && providerEl.value === "elevenlabs" ? "elevenlabs" : "browser",
      voiceURI: ($("#voice-select") && $("#voice-select").value) || "",
      elevenKey: ($("#eleven-key") && $("#eleven-key").value.trim()) || "",
      elevenVoiceId: (($("#eleven-voice-id") && $("#eleven-voice-id").value.trim()) || "21m00Tcm4TlvDq8ikWAM"),
      rate: normalizeSpeechRate($("#voice-rate") ? $("#voice-rate").value : DEFAULT_SPEECH_RATE)
    };
  }
  function syncVoiceRateUi(value) {
    const rate = normalizeSpeechRate(value), range = $("#voice-rate"), out = $("#voice-rate-out");
    if (range && Number(range.value) !== rate) range.value = String(rate);
    if (out) out.textContent = formatSpeechRate(rate);
    $$("[data-action='voice-rate-preset']").forEach(chip => {
      const on = normalizeSpeechRate(chip.dataset.rate) === rate;
      chip.classList.toggle("active", on); chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function openVoiceSettings() {
    refreshVoices();
    const cfg = { ...voiceCfg, rate: normalizeSpeechRate(voiceCfg.rate) };
    const body = `<div class="voice-form">
      <p class="voice-intro">Choose how Listen buttons read theory cards and problems aloud. No API key is needed: the built-in browser voices are free, and natural voices are picked automatically. ElevenLabs is optional if you already have your own key. These settings stay in this browser and are not part of your progress backup.</p>
      <div class="voice-field"><label for="voice-provider">Voice engine</label>
        <select id="voice-provider" class="voice-input">
          <option value="browser" ${cfg.provider === "browser" ? "selected" : ""}>Browser voices (free, no key needed)</option>
          <option value="elevenlabs" ${cfg.provider === "elevenlabs" ? "selected" : ""}>ElevenLabs (optional API key)</option>
        </select>
      </div>
      <div class="voice-field ${cfg.provider === "elevenlabs" ? "" : "hidden"}" id="eleven-fields">
        <label for="eleven-key">ElevenLabs API key</label>
        <input id="eleven-key" class="voice-input" type="password" autocomplete="off" spellcheck="false" placeholder="sk_…" value="${esc(cfg.elevenKey)}">
        <label for="eleven-voice-id">Voice ID</label>
        <input id="eleven-voice-id" class="voice-input" type="text" autocomplete="off" spellcheck="false" value="${esc(cfg.elevenVoiceId)}">
        <p class="voice-hint">Your key is stored locally under its own storage key, never exported with progress. Default voice ID is Rachel (21m00Tcm4TlvDq8ikWAM). This is only needed if you want ElevenLabs; the browser voice works without any key.</p>
      </div>
      <div class="voice-field" id="browser-voice-field">
        <label for="voice-select">Browser voice</label>
        <select id="voice-select" class="voice-input">${voiceOptionsHtml(cfg.voiceURI)}</select>
        <p class="voice-hint">Free natural voices need no key: in Microsoft Edge choose a Microsoft … Natural / Online voice, in Chrome choose a Google voice. Natural / neural voices are picked automatically when available; older desktop voices are only a fallback. Russian theory uses a Russian voice and reads the math in Russian.</p>
      </div>
      <div class="voice-field">
        <div class="voice-rate-head"><label for="voice-rate">Speech speed</label><output id="voice-rate-out" for="voice-rate">${formatSpeechRate(cfg.rate)}</output></div>
        <input id="voice-rate" class="voice-range" type="range" min="${MIN_SPEECH_RATE}" max="${MAX_SPEECH_RATE}" step="${SPEECH_RATE_STEP}" value="${cfg.rate}" aria-describedby="voice-rate-hint">
        <div class="voice-rate-presets" role="group" aria-label="Speech speed presets">
          ${[1, 1.25, 1.5, 1.75, 2].map(r => { const on = Math.abs(cfg.rate - r) < 0.001; return `<button class="speed-chip ${on ? "active" : ""}" type="button" data-action="voice-rate-preset" data-rate="${r}" aria-pressed="${on}">${r}×</button>`; }).join("")}
        </div>
        <p class="voice-hint" id="voice-rate-hint">Default is 1.25×; slide up to 2× for faster reading. The same speed applies to browser and ElevenLabs playback and is saved with your voice settings.</p>
      </div>
      <div class="voice-test-row"><button class="btn ghost" type="button" data-action="voice-test">${icon("volume")} Listen to sample</button></div>
    </div>`;
    openModal({ title: "Read-aloud voice", body, confirmText: "Save voice settings", cancelText: "Close", onConfirm: () => { saveVoiceCfg(readVoiceForm()); toast("Voice settings saved."); } });
  }
  if ("speechSynthesis" in window) {
    refreshVoices();
    try {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        refreshVoices();
        const sel = $("#voice-select");
        if (sel && !ttsState.speaking) { const val = sel.value; sel.innerHTML = voiceOptionsHtml(val); }
      });
    } catch (e) { /* older browsers */ }
  }

  /* ───────────────────────── analytics ───────────────────────── */
  function theoryScore() {
    let sum = 0;
    for (const t of THEORY) sum += ((state.theory[t.id] && state.theory[t.id].box) || 0) / 4;
    return (sum / THEORY.length) * 100;
  }
  function theoryCounts() {
    let mastered = 0, familiar = 0, seen = 0;
    for (const t of THEORY) {
      const s = state.theory[t.id]; if (!s || !s.seen) continue;
      seen++; if (s.box >= 4) mastered++; if (s.box >= 2) familiar++;
    }
    return { mastered, familiar, seen, total: THEORY.length };
  }
  function problemSummary() {
    let attempts = 0, full = 0, covered = 0, solved = 0, fieldCorrect = 0, fieldTotal = 0;
    for (const p of PROBLEMS) {
      const s = state.problems[p.id]; if (!s || !s.attempts) continue;
      covered++; attempts += s.attempts; full += s.full || 0; if ((s.full || 0) > 0) solved += 1; fieldCorrect += s.fieldCorrect || 0; fieldTotal += s.fieldTotal || 0;
    }
    const coverage = covered / PROBLEMS.length, accuracy = attempts ? full / attempts : 0;
    return { attempts, full, solved, covered, total: PROBLEMS.length, coverage, accuracy, fieldAccuracy: fieldTotal ? fieldCorrect / fieldTotal : 0, score: 45 * coverage + 55 * accuracy };
  }
  function mockSummary() {
    const list = state.mocks, last = list.slice(-3);
    const avg = last.length ? last.reduce((a, m) => a + m.pct, 0) / last.length : 0;
    return { count: list.length, avg, best: list.length ? Math.max(...list.map(m => m.pct)) : 0, last: list.length ? list[list.length - 1].pct : 0 };
  }
  function unresolvedMistakes() { return state.mistakes.filter(m => !m.resolved); }
  function readinessInfo() {
    const th = theoryScore(), ps = problemSummary(), ms = mockSummary();
    const overall = 0.35 * th + 0.30 * ps.score + 0.35 * ms.avg;
    const unresolved = unresolvedMistakes().length;
    const gates = [
      { key: "theory", ok: th >= 90, label: "Theory mastery ≥ 90%", detail: `${Math.round(th)}% now`, href: "#theory" },
      { key: "problems", ok: ps.score >= 80 && ps.coverage >= 0.8, label: "Problem score ≥ 80% with ≥ 80% coverage", detail: `${Math.round(ps.score)}% score · ${Math.round(ps.coverage * 100)}% covered`, href: "#problems" },
      { key: "mocks", ok: ms.count >= 3 && ms.avg >= 80, label: "3+ mocks with last-3 average ≥ 80%", detail: `${ms.count} taken · ${Math.round(ms.avg)}% avg`, href: "#exam" },
      { key: "mistakes", ok: unresolved <= 2, label: "≤ 2 unresolved mistakes", detail: `${unresolved} unresolved`, href: "#progress" }
    ];
    const all = gates.every(g => g.ok);
    const label = all ? "Exam-ready" : overall >= 75 ? "Almost ready" : overall >= 50 ? "Building" : "Warm-up";
    return { theory: th, problem: ps.score, mock: ms.avg, overall, gates, all, label, unresolved, predicted: overall / 100 * 40, ps, ms };
  }
  function getSuggestions() {
    const info = readinessInfo(), out = [];
    if (state.exam && !state.exam.submitted) {
      out.push({ kicker: "In progress", title: "Finish your mock exam", text: "The timer keeps running. Resume it before doing anything else.", cta: "Resume mock", action: "resume-exam", tone: "warm" });
    } else if (state.exam && state.exam.submitted) {
      out.push({ kicker: "Almost done", title: "Grade Part 1 and see your report", text: "Tick the key points you actually recalled, then finalize.", cta: "Continue grading", action: "resume-exam", tone: "warm" });
    }
    if (info.ms.count < 3) {
      out.push({ kicker: `Readiness gate · ${info.ms.count}/3 mocks`, title: "Take a timed mock exam", text: "2 theory + 2 problems + 5 MCQs, 60 minutes. Each new mock uses fresh numbers and questions.", cta: "Start a mock", action: "goto-exam", tone: "blue" });
    } else if (info.ms.avg < 80) {
      out.push({ kicker: "Mock average below 80%", title: "Review your last mock, then take another", text: "Find the one section that cost you most and fix it before the next attempt.", cta: "Review mocks", action: "goto-exam", tone: "blue" });
    }
    const weakTheory = THEORY.slice().sort((a, b) => (((state.theory[a.id] && state.theory[a.id].box) || 0) - ((state.theory[b.id] && state.theory[b.id].box) || 0)) || (THEORY.indexOf(a) - THEORY.indexOf(b))).filter(t => ((state.theory[t.id] && state.theory[t.id].box) || 0) < 4);
    if (info.theory < 90 && weakTheory.length) {
      out.push({ kicker: "Theory recall", title: `Recall your ${Math.min(6, weakTheory.length)} weakest cards`, text: "Answers are fixed for the exam. Say the 4 key points out loud before revealing.", cta: "Start recall drill", action: "practice-theory", ref: weakTheory[0].id, tone: "coral" });
    }
    const weakProblems = PROBLEMS.map(p => {
      const s = state.problems[p.id]; const att = (s && s.attempts) || 0; const acc = att ? (s.full || 0) / att : -1;
      return { p, att, acc };
    }).filter(x => x.att === 0 || x.acc < 0.7).sort((a, b) => (a.acc < 0 ? -2 + (a.att ? 0 : 0) : a.acc) - (b.acc < 0 ? -2 : b.acc));
    if (info.ps.score < 80 && weakProblems.length) {
      const first = weakProblems[0];
      out.push({ kicker: "Problem practice", title: first.att === 0 ? `Learn to solve: ${first.p.title}` : `Fix ${first.p.title}`, text: "Read the worked steps, then practise fresh numbers until you get one right without hints.", cta: "Open problem", action: "suggestion-problem", ref: first.p.id, tone: "green" });
    }
    const unresolved = unresolvedMistakes();
    if (unresolved.length > 2) {
      out.push({ kicker: `${unresolved.length} unresolved mistakes`, title: "Clear your mistake journal", text: "Retry similar numbers or re-read the exact point you missed. Resolved mistakes stop dragging your readiness.", cta: "Open mistake journal", action: "goto-progress", tone: "plum" });
    }
    if (!out.length) {
      out.push({ kicker: "Maintenance mode", title: "Stay sharp: one recall round + one fresh mock", text: "You are meeting all readiness gates. Keep your edge with a short recall session and a timed mock until exam day.", cta: "Take a mock", action: "goto-exam", tone: "blue" });
    }
    return out.slice(0, 3);
  }

  /* ───────────────────────── theory ───────────────────────── */
  const theorySession = { queue: null, phase: "study", done: 0, ratings: { again: 0, hard: 0, good: 0, mastered: 0 }, revealed: {}, marks: {} };
  function theoryBox(id) { return (state.theory[id] && state.theory[id].box) || 0; }
  function theoryStatusLabel(box) { return box >= 4 ? "Mastered" : box >= 2 ? "Familiar" : box >= 1 ? "Shaky" : "New"; }
  function theoryStatusClass(box) { return box >= 4 ? "strong" : box >= 2 ? "mid" : box >= 1 ? "shaky" : "new"; }
  function theoryLang() { return state.ui.theoryLang === "ru" ? "ru" : "en"; }
  function theoryRuData(t) {
    const ru = t && window.THEORY_RU && window.THEORY_RU[t.id];
    const detailsOk = Array.isArray(ru && ru.details) && ru.details.length === t.points.length && ru.details.every(x => typeof x === "string" && x);
    return ru && typeof ru.title === "string" && ru.title && Array.isArray(ru.points) && ru.points.length === t.points.length && typeof ru.more === "string" && typeof ru.hook === "string" && detailsOk ? ru : null;
  }
  function theoryCard(t) {
    if (!t || theoryLang() !== "ru") return t;
    const ru = theoryRuData(t);
    return ru ? { ...t, title: ru.title, points: ru.points, details: ru.details, hook: ru.hook, more: ru.more } : t;
  }
  function mathSafeHtml(html) {
    // Escape comparison signs inside \(...\) so "<" is not parsed as an HTML tag before KaTeX runs.
    return String(html == null ? "" : html).replace(/\\\(([\s\S]*?)\\\)/g, (m, inner) => `\\(${inner.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}\\)`);
  }
  function buildTheoryQueue() {
    // Fixed study order: Electricity 1–15, then Magnetism 1–18.
    return THEORY.map(t => t.id);
  }
  function ensureTheorySession(force = false, firstId = null) {
    if (force || !theorySession.queue) {
      let q = buildTheoryQueue();
      if (firstId && q.includes(firstId)) { q = [firstId, ...q.filter(id => id !== firstId)]; }
      theorySession.queue = q; theorySession.phase = "study"; theorySession.done = 0;
      theorySession.ratings = { again: 0, hard: 0, good: 0, mastered: 0 };
    }
  }
  function startTheoryWith(id) {
    state.ui.theoryMode = "recall"; state.ui.selectedTheory = id;
    ensureTheorySession(true, id); resetTheoryTest(id); save(); navigate("#theory");
  }
  function applyTheoryRating(id, rating) {
    const t = state.theory[id] || (state.theory[id] = { box: 0, due: 0, reps: 0, lapses: 0, seen: 0, last: null, lastRating: null });
    const now = Date.now();
    if (rating === "again") { t.box = 0; t.due = now + 2 * 60 * 1000; t.lapses = (t.lapses || 0) + 1; }
    else if (rating === "hard") { t.box = 1; t.due = now + 30 * 60 * 1000; }
    else if (rating === "good") { t.box = Math.min(4, (t.box || 0) + 2); t.due = now + (t.box >= 4 ? 2 * 24 * 3600 * 1000 : 12 * 3600 * 1000); }
    else if (rating === "mastered") { t.box = 4; t.due = now + 2 * 24 * 3600 * 1000; }
    t.reps = (t.reps || 0) + 1; t.seen = (t.seen || 0) + 1; t.last = now; t.lastRating = rating;
    if (rating === "good" || rating === "mastered") {
      state.mistakes.forEach(m => { if (!m.resolved && m.kind === "theory" && m.refId === id) { m.resolved = true; m.resolvedAt = now; } });
    }
    save();
  }
  function rateCurrentTheory(rating, explicitId = null) {
    const isRecall = state.ui.theoryMode === "recall" && explicitId == null;
    const id = explicitId || (theorySession.queue && theorySession.queue[0]);
    if (!id) return;
    applyTheoryRating(id, rating);
    if (isRecall) {
      theorySession.ratings[rating] = (theorySession.ratings[rating] || 0) + 1;
      theorySession.done += 1;
      const q = theorySession.queue;
      if (q[0] === id) q.shift();
      if (rating === "again" || rating === "hard") q.push(id);
      theorySession.phase = "study";
    }
    renderApp();
  }
  function mathBlock(formulas) {
    const arr = Array.isArray(formulas) ? formulas : [formulas];
    const lines = arr.flatMap(f => String(f).split(/\\qquad|\\quad/).map(s => s.trim()).filter(Boolean));
    return lines.map(f => `<div class="math-line">\\[${f}\\]</div>`).join("");
  }
  function theoryDetailsHtml(t, isRu) {
    const details = Array.isArray(t && t.details) && t.details.length === (t.points || []).length ? t.details : null;
    if (!details) return "";
    const rows = details.map((p, i) => `<li><span class="point-num">${i + 1}</span><span>${mathSafeHtml(p)}</span></li>`).join("");
    return `<details class="theory-details">
      <summary>${isRu ? "Полная формулировка" : "Full wording"}</summary>
      <ol class="detail-points">${rows}</ol>
    </details>`;
  }
  function writeWordCount(text) {
    const s = String(text || "").trim();
    return s ? s.split(/\s+/).length : 0;
  }
  function recallNote(id) { return state.notes && typeof state.notes[id] === "string" ? state.notes[id] : ""; }
  function writeRecallBox(id, mode) {
    const val = recallNote(id), n = writeWordCount(val);
    const hint = mode === "test"
      ? "Write from memory first, then tap the points below to reveal and compare."
      : "Type what you remember, then hit Test me to hide the answer and check yourself.";
    return `<div class="write-recall">
      <div class="write-recall-head">
        <label for="write-recall-input">Write what you recall</label>
        <span class="write-recall-side"><span class="write-recall-count" id="write-recall-count">${n} word${n === 1 ? "" : "s"}</span><button class="btn text small write-recall-clear" type="button" data-action="write-recall-clear" data-id="${id}" ${val ? "" : "hidden"}>Clear</button></span>
      </div>
      <textarea id="write-recall-input" class="write-recall-input" data-id="${id}" rows="4" placeholder="From memory: key terms, formulas, order of points…" spellcheck="true">${esc(val)}</textarea>
      <p class="write-recall-hint">${hint}</p>
    </div>`;
  }
  function theoryAnswerBlock(t) {
    const isRu = theoryLang() === "ru" && !!theoryRuData(t);
    const points = t.points.map((p, i) => `<li><span class="point-num">${i + 1}</span><span>${mathSafeHtml(p)}</span></li>`).join("");
    return `
      <ol class="points-list short-points">${points}</ol>
      ${theoryDetailsHtml(t, isRu)}
      <div class="formula-panel">
        <div class="panel-label">${isRu ? "Формула" : "Formula"}</div>
        <div class="formula-display">${mathBlock(t.formulas)}</div>
      </div>
      <div class="theory-more">
        <div class="panel-label">${isRu ? "Пояснение" : "Background"}</div>
        <div class="theory-more-text">${t.more || ""}</div>
        <div class="memory-line"><span class="hook-icon">${icon("bulb")}</span><span>${t.hook || ""}</span></div>
      </div>`;
  }
  function renderTheoryView() {
    ensureTheorySession();
    const mode = state.ui.theoryMode, lang = theoryLang();
    const counts = theoryCounts();
    const header = `
      <div class="page-head">
        <div>
          <h1>Learn the 33 answers</h1>
          <p>Recall: write what you remember, reveal each point and mark what you knew. Quiz: auto-graded term, formula, typed and pick-the-points questions.</p>
        </div>
      </div>
      <div class="toolbar">
        <div class="segmented" role="tablist" aria-label="Theory mode">
          <button class="seg-btn ${mode === "recall" ? "active" : ""}" data-action="theory-mode" data-mode="recall" role="tab" aria-selected="${mode === "recall"}">Recall</button>
          <button class="seg-btn ${mode === "quiz" ? "active" : ""}" data-action="theory-mode" data-mode="quiz" role="tab" aria-selected="${mode === "quiz"}">Quiz</button>
          <button class="seg-btn ${mode === "browse" ? "active" : ""}" data-action="theory-mode" data-mode="browse" role="tab" aria-selected="${mode === "browse"}">All answers</button>
        </div>
        <div class="toolbar-right">
          <div class="segmented lang-toggle" role="group" aria-label="Theory language">
            <button class="seg-btn ${lang === "en" ? "active" : ""}" type="button" data-action="theory-lang" data-lang="en" aria-pressed="${lang === "en"}">English</button>
            <button class="seg-btn ${lang === "ru" ? "active" : ""}" type="button" data-action="theory-lang" data-lang="ru" aria-pressed="${lang === "ru"}">Русский</button>
          </div>
          <span class="toolbar-note"><b>${counts.mastered}</b> / 33 mastered · ${counts.familiar} familiar</span>
        </div>
      </div>`;
    return header + (mode === "recall" ? renderTheoryRecall() : mode === "quiz" ? renderTheoryQuiz() : renderTheoryBrowse());
  }
  function theoryPointState(id) {
    const t = THEORY_BY_ID[id], n = t ? t.points.length : 0;
    if (!Array.isArray(theorySession.revealed[id]) || theorySession.revealed[id].length !== n) theorySession.revealed[id] = new Array(n).fill(false);
    if (!Array.isArray(theorySession.marks[id]) || theorySession.marks[id].length !== n) theorySession.marks[id] = new Array(n).fill(null);
    return { revealed: theorySession.revealed[id], marks: theorySession.marks[id] };
  }
  function resetTheoryTest(id) {
    const t = THEORY_BY_ID[id]; if (!t) return;
    theorySession.revealed[id] = new Array(t.points.length).fill(false);
    theorySession.marks[id] = new Array(t.points.length).fill(null);
  }
  function renderTheoryRecall() {
    const q = theorySession.queue;
    if (!q || !q.length) {
      return `<div class="card empty-state">
        <h2>Round complete</h2>
        <p>Cards rated Again or Hard came back into the queue. The rest are scheduled for later.</p>
        <div class="summary-chips">
          <span class="chip coral">Again ${theorySession.ratings.again}</span>
          <span class="chip amber">Hard ${theorySession.ratings.hard}</span>
          <span class="chip blue">Good ${theorySession.ratings.good}</span>
          <span class="chip green">Mastered ${theorySession.ratings.mastered}</span>
        </div>
        <div class="empty-actions"><button class="btn primary" data-action="theory-restart">${icon("refresh")} Start another round</button><button class="btn ghost" data-action="theory-mode" data-mode="browse">All 33 answers</button></div>
      </div>`;
    }
    const id = q[0], t = theoryCard(THEORY_BY_ID[id]);
    const phase = theorySession.phase === "test" ? "test" : "study";
    const total = theorySession.done + q.length;
    const pct = total ? theorySession.done / total * 100 : 0;
    const badge = `${t.section} · Topic ${t.num}`;
    const progress = `<div class="recall-progress"><span>Reviewed ${theorySession.done}</span><div class="bar thin"><span style="width:${pct}%"></span></div><span>${q.length} left</span></div>`;
    if (phase === "study") {
      return `${progress}
        <article class="card flashcard revealed study-card">
          <div class="flash-top"><span class="badge ${t.section === "Electricity" ? "blue" : "coral"}">${badge}</span><span class="phase-tag">1 · Read the answer</span></div>
          <h2 class="flash-title">${t.title}</h2>
          ${theoryAnswerBlock(t)}
          ${writeRecallBox(id, "study")}
          <div class="flash-actions study-actions">
            <button class="btn primary big" data-action="theory-start-test">Test me — hide answer ${icon("arrow")}</button>
            <button class="btn ghost listen-btn" data-action="listen" data-kind="theory" data-id="${id}" aria-pressed="false">${icon("volume")} Listen</button>
            <button class="btn ghost" data-action="practice-quiz" data-id="${id}">Quiz me</button>
            <button class="btn text" data-action="theory-skip">Skip</button>
          </div>
        </article>`;
    }
    const { revealed, marks } = theoryPointState(id);
    const allRevealed = revealed.every(Boolean);
    const knewCount = marks.filter(m => m === "knew").length, missedCount = marks.filter(m => m === "missed").length;
    const rows = t.points.map((p, i) => {
      const mark = marks[i];
      if (!revealed[i]) {
        return `<div class="recall-point">
          <button class="point-reveal-btn" data-action="theory-point-reveal" data-point="${i}" aria-expanded="false">
            <span class="point-num">${i + 1}</span><span class="pr-label">Point ${i + 1}</span><span class="pr-cta">Tap to reveal</span>
          </button>
        </div>`;
      }
      return `<div class="recall-point revealed ${mark || ""}">
        <div class="point-text"><span class="point-num">${i + 1}</span><span>${mathSafeHtml(p)}</span></div>
        <div class="point-mark-row">
          <span class="point-mark-label">Did you know this point?</span>
          <div class="point-marks">
            <button class="mark-btn knew ${mark === "knew" ? "active" : ""}" data-action="theory-point-mark" data-point="${i}" data-mark="knew" aria-pressed="${mark === "knew"}">${icon("check")} Knew it</button>
            <button class="mark-btn missed ${mark === "missed" ? "active" : ""}" data-action="theory-point-mark" data-point="${i}" data-mark="missed" aria-pressed="${mark === "missed"}">${icon("x")} Missed</button>
          </div>
        </div>
      </div>`;
    }).join("");
    const note = missedCount > 0
      ? `Missed ${missedCount} point${missedCount > 1 ? "s" : ""} — consider Again or Hard.`
      : knewCount === t.points.length ? "All points marked known — Mastered?" : allRevealed ? "Mark each point if it helps, then rate the whole card." : "Reveal every point to rate this card.";
    return `${progress}
      <article class="card flashcard recall-test">
        <div class="flash-top"><span class="badge ${t.section === "Electricity" ? "blue" : "coral"}">${badge}</span><span class="phase-tag">2 · Reveal &amp; mark</span></div>
        <h2 class="recall-question">${t.title}</h2>
        <p class="recall-tip">Write or say each point from memory, tap to reveal it, then mark whether you knew it.</p>
        ${writeRecallBox(id, "test")}
        <div class="recall-points">${rows}</div>
        ${allRevealed ? theoryDetailsHtml(t, theoryLang() === "ru" && !!theoryRuData(t)) : ""}
        <div class="recall-test-actions">
          ${!allRevealed ? `<button class="btn ghost" data-action="theory-reveal-all">Reveal all ${t.points.length} points</button>` : ""}
          <button class="btn ghost listen-btn" data-action="listen" data-kind="theory-title" data-id="${id}" aria-pressed="false">${icon("volume")} Listen to question</button>
          <button class="btn text" data-action="theory-skip">Skip</button>
        </div>
        <div class="rating-bar ${allRevealed ? "" : "locked"}">
          <div class="rating-label">Rate your recall · ${note}</div>
          <div class="rating-buttons">
            <button class="rate-btn again" data-action="theory-rate" data-rating="again" ${allRevealed ? "" : "disabled"}><b>Again</b></button>
            <button class="rate-btn hard" data-action="theory-rate" data-rating="hard" ${allRevealed ? "" : "disabled"}><b>Hard</b></button>
            <button class="rate-btn good" data-action="theory-rate" data-rating="good" ${allRevealed ? "" : "disabled"}><b>Good</b></button>
            <button class="rate-btn mastered" data-action="theory-rate" data-rating="mastered" ${allRevealed ? "" : "disabled"}><b>Mastered</b></button>
          </div>
        </div>
      </article>`;
  }
  function renderTheoryBrowse() {
    const filter = state.ui.theoryFilter || "All";
    const selectedId = THEORY_BY_ID[state.ui.selectedTheory] ? state.ui.selectedTheory : "E1";
    const t = theoryCard(THEORY_BY_ID[selectedId]), st = state.theory[selectedId] || {};
    const list = THEORY.filter(x => filter === "All" || x.section === filter);
    const listHtml = list.map(x => {
      const box = theoryBox(x.id), tx = theoryCard(x);
      return `<button class="theory-item ${x.id === selectedId ? "active" : ""}" data-action="theory-select" data-id="${x.id}">
        <span class="ti-id">${x.section === "Electricity" ? "E" : "M"}${x.num}</span>
        <span class="ti-title">${esc(tx.title)}</span>
        <span class="status-dot ${theoryStatusClass(box)}"></span>
      </button>`;
    }).join("");
    return `
      <div class="browse-layout">
        <aside class="card theory-list-card">
          <div class="browse-filters">
            ${["All", "Electricity", "Magnetism"].map(f => `<button class="filter-chip ${filter === f ? "active" : ""}" data-action="theory-filter" data-filter="${f}">${f}</button>`).join("")}
          </div>
          <div class="theory-list">${listHtml}</div>
        </aside>
        <article class="card theory-detail">
          <div class="flash-top">
            <span class="badge ${t.section === "Electricity" ? "blue" : "coral"}">${t.section} · Topic ${t.num}</span>
            <div class="flash-top-right">
              <button class="btn ghost small listen-btn" data-action="listen" data-kind="theory" data-id="${t.id}" aria-pressed="false">${icon("volume")} Listen</button>
              <span class="status-badge ${theoryStatusClass(st.box || 0)}">${theoryStatusLabel(st.box || 0)}</span>
            </div>
          </div>
          <h2 class="flash-title">${t.title}</h2>
          ${theoryAnswerBlock(t)}
          <div class="browse-next-row">
            <button class="btn ghost" data-action="practice-theory" data-id="${t.id}">Recall this card</button>
            <button class="btn ghost" data-action="practice-quiz" data-id="${t.id}">Quiz this card</button>
            ${t.id === THEORY[THEORY.length - 1].id
              ? `<button class="btn primary" data-action="theory-mode" data-mode="recall">Start recall ${icon("arrow")}</button>`
              : `<button class="btn primary" data-action="theory-next-answer" data-id="${t.id}">Next answer ${icon("arrow")}</button>`}
          </div>
        </article>
      </div>`;
  }

  /* ───────────────────────── quiz (active recall) ───────────────────────── */
  let theoryQuiz = null; // in-memory only: { id, lang, attempt, questions, index, answers }
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seededShuffle(list, seed) {
    const out = list.slice();
    let a = hashSeed(String(seed)) >>> 0;
    const rnd = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }
  const QUIZ_STOPWORDS = new Set([
    "a", "an", "the", "of", "in", "on", "to", "for", "and", "or", "is", "are", "by", "with", "at", "as", "its", "it", "from",
    "и", "в", "во", "на", "с", "со", "к", "ко", "по", "о", "об", "от", "до", "из", "за", "для", "не", "но", "или", "как", "что", "это", "при", "над", "под", "между"
  ]);
  function pointTerm(html) {
    const m = String(html || "").match(/<b>([\s\S]*?)<\/b>/);
    return m ? m[1].trim() : "";
  }
  function blankOutTerm(html) {
    return String(html || "").replace(/<b>[\s\S]*?<\/b>/, `<span class="quiz-blank" aria-label="blank">?</span>`);
  }
  function plainFromHtml(html) {
    return String(html || "")
      .replace(/\\\[([\s\S]*?)\\\]/g, " $1 ")
      .replace(/\\\(([\s\S]*?)\\\)/g, " $1 ")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–")
      .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/\s+/g, " ").trim();
  }
  function quizTokens(text) {
    const clean = String(text || "").toLowerCase().replace(/ё/g, "е").replace(/[^\p{L}\p{N}]+/gu, " ");
    return clean.split(/\s+/).filter(Boolean);
  }
  function quizTypedMatches(answer, term) {
    const key = quizTokens(term).filter(t => !QUIZ_STOPWORDS.has(t));
    const got = quizTokens(answer).filter(t => !QUIZ_STOPWORDS.has(t));
    if (!key.length || !got.length) return false;
    const has = k => got.some(g => g === k || (Math.min(k.length, g.length) >= 3 && (g.startsWith(k) || k.startsWith(g))));
    const hit = key.filter(has).length;
    return hit >= Math.max(1, key.length - 1);
  }
  function quizSnippets(html) {
    const out = [];
    for (const m of String(html || "").matchAll(/\\\(([\s\S]*?)\\\)/g)) { const s = m[1].trim(); if (s) out.push(s); }
    return out;
  }
  function quizIsFormula(s) {
    const t = String(s || "").trim();
    return t.length >= 8 && (/[=≈]/.test(t) || t.includes("\\approx"));
  }
  function quizTermBank() {
    const out = [];
    for (const base of THEORY) {
      const c = theoryCard(base);
      c.points.forEach((p, pi) => { const term = pointTerm(p); if (term) out.push({ term, id: base.id, section: base.section, pi }); });
    }
    return out;
  }
  function quizTypeLabel(q) {
    return q.kind === "term" ? "Term" : q.kind === "formula" ? "Formula" : q.kind === "type" ? "Typed recall" : "Pick the points";
  }
  function buildTheoryQuiz(id, lang = theoryLang(), attempt = 0) {
    const base = THEORY_BY_ID[id] || THEORY[0];
    if (!base) return null;
    const t = theoryCard(base), ru = lang === "ru";
    const seedOf = part => `${base.id}|${lang}|${attempt}|${part}`;
    const questions = [];
    // 1) one term-cloze MCQ per point
    const bank = quizTermBank();
    t.points.forEach((p, pi) => {
      const term = pointTerm(p); if (!term) return;
      const others = bank.filter(x => x.id !== base.id && x.term.toLowerCase() !== term.toLowerCase());
      const same = seededShuffle(others.filter(x => x.section === base.section), seedOf(`term-a-${pi}`));
      const rest = seededShuffle(others.filter(x => x.section !== base.section), seedOf(`term-b-${pi}`));
      const picked = [], seen = new Set([term.toLowerCase()]);
      for (const x of same.concat(rest)) {
        const k = x.term.toLowerCase();
        if (seen.has(k)) continue;
        seen.add(k); picked.push(x.term);
        if (picked.length >= 3) break;
      }
      const options = seededShuffle([term, ...picked], seedOf(`term-opts-${pi}`));
      questions.push({
        kind: "term", pointIndex: pi, term,
        prompt: ru ? "Какой термин пропущен?" : "Which term fits the blank?",
        stemHtml: blankOutTerm(mathSafeHtml(p)),
        options, correctIndex: options.indexOf(term),
        answerHtml: mathSafeHtml(p)
      });
    });
    // 2) one formula-cloze MCQ
    const formulaCands = [];
    t.points.forEach((p, pi) => quizSnippets(p).forEach(s => { if (quizIsFormula(s)) formulaCands.push({ s, pi }); }));
    formulaCands.sort((a, b) => b.s.length - a.s.length || a.pi - b.pi);
    let chosen = formulaCands[0] || null;
    if (!chosen) {
      const fallback = (t.formulas || []).map(s => String(s).trim()).filter(quizIsFormula).sort((a, b) => b.length - a.length)[0];
      if (fallback) chosen = { s: fallback, pi: -1 };
    }
    if (chosen) {
      const answerFormula = chosen.s;
      const pool = [], poolSeen = new Set();
      for (const ot of THEORY) {
        if (ot.id === base.id) continue;
        const oc = theoryCard(ot);
        oc.points.forEach(p => quizSnippets(p).forEach(s => { if (quizIsFormula(s) && s !== answerFormula && !poolSeen.has(s)) { poolSeen.add(s); pool.push(s); } }));
        (oc.formulas || []).forEach(s => { const x = String(s).trim(); if (quizIsFormula(x) && x !== answerFormula && !poolSeen.has(x)) { poolSeen.add(x); pool.push(x); } });
      }
      const distractorFormulas = seededShuffle(pool, seedOf("formula-pool")).slice(0, 3);
      const fOptions = seededShuffle([answerFormula, ...distractorFormulas], seedOf("formula-opts"));
      let stemHtml = "";
      if (chosen.pi >= 0) {
        const p = t.points[chosen.pi], token = `\\(${answerFormula}\\)`, at = p.indexOf(token);
        if (at >= 0) stemHtml = mathSafeHtml(p.slice(0, at)) + `<span class="quiz-blank quiz-blank-formula" aria-label="blank">?</span>` + mathSafeHtml(p.slice(at + token.length));
        else stemHtml = mathSafeHtml(p);
      }
      if (!stemHtml) stemHtml = `<span class="quiz-blank quiz-blank-formula" aria-label="blank">?</span>`;
      questions.push({
        kind: "formula", formula: answerFormula,
        prompt: ru ? "Какая формула пропущена?" : "Which formula fills the blank?",
        stemHtml, options: fOptions, correctIndex: fOptions.indexOf(answerFormula),
        answerHtml: chosen.pi >= 0 ? mathSafeHtml(t.points[chosen.pi]) : `\\(${esc(answerFormula)}\\)`
      });
    }
    // 3) one typed free-recall question (first point term)
    const firstPoint = t.points[0] || "", firstTerm = pointTerm(firstPoint);
    if (firstTerm) {
      questions.push({
        kind: "type", pointIndex: 0, term: firstTerm,
        prompt: ru ? "Впишите пропущенный термин по памяти." : "Type the missing term from memory.",
        stemHtml: blankOutTerm(mathSafeHtml(firstPoint)),
        answerHtml: mathSafeHtml(firstPoint),
        placeholder: ru ? "Введите термин…" : "Type the term…"
      });
    }
    // 4) one PBQ-style multi-select: pick every point that belongs to this topic
    const correctPts = t.points.map((p, pi) => ({ html: mathSafeHtml(p), correct: true, key: `c-${pi}` }));
    const seenPlain = new Set(t.points.map(p => plainFromHtml(p).toLowerCase()));
    const sameSec = [], otherSec = [];
    for (const ot of THEORY) {
      if (ot.id === base.id) continue;
      const oc = theoryCard(ot);
      oc.points.forEach((p, pi) => {
        const plain = plainFromHtml(p).toLowerCase();
        if (!plain || seenPlain.has(plain)) return;
        const item = { html: mathSafeHtml(p), correct: false, key: `d-${ot.id}-${pi}`, plain };
        (ot.section === base.section ? sameSec : otherSec).push(item);
      });
    }
    const pickedPts = [];
    for (const item of seededShuffle(sameSec, seedOf("pick-a")).concat(seededShuffle(otherSec, seedOf("pick-b")))) {
      if (pickedPts.some(x => x.plain === item.plain)) continue;
      pickedPts.push(item);
      if (pickedPts.length >= 3) break;
    }
    const pickOptions = seededShuffle([...correctPts, ...pickedPts], seedOf("pick-opts"));
    questions.push({
      kind: "pick",
      prompt: ru ? "Отметьте все пункты, которые относятся к ответу этой темы." : "Pick all the points that belong to this topic's answer.",
      options: pickOptions
    });
    return { id: base.id, lang, attempt, questions, index: 0, answers: questions.map(() => ({ done: false, correct: false })) };
  }
  function ensureTheoryQuiz() {
    const id = THEORY_BY_ID[state.ui.selectedTheory] ? state.ui.selectedTheory : THEORY[0].id;
    const lang = theoryLang();
    if (!theoryQuiz || theoryQuiz.id !== id || theoryQuiz.lang !== lang) theoryQuiz = buildTheoryQuiz(id, lang, 0);
    return theoryQuiz;
  }
  function quizStats(quiz) {
    let answered = 0, correct = 0;
    quiz.answers.forEach(a => { if (a && a.done) { answered++; if (a.correct) correct++; } });
    return { total: quiz.questions.length, answered, correct };
  }
  function quizCheckTyped() {
    const quiz = ensureTheoryQuiz(); if (!quiz) return;
    const q = quiz.questions[quiz.index], ans = quiz.answers[quiz.index];
    if (!q || q.kind !== "type" || !ans || ans.done) return;
    const input = $("#quiz-type-input");
    const value = String(input ? input.value : (ans.value || "")).trim();
    if (!value) { toast("Type the term first."); if (input) input.focus(); return; }
    ans.value = value; ans.done = true; ans.correct = quizTypedMatches(value, q.term);
    renderApp();
  }
  function quizFeedbackHtml(q, ans, isLast) {
    if (!ans || !ans.done) return "";
    let title = "", explain = "";
    if (q.kind === "pick") {
      const picked = Array.isArray(ans.picked) ? ans.picked : [];
      const correctIdx = q.options.map((o, i) => o.correct ? i : -1).filter(i => i >= 0);
      const hit = correctIdx.filter(i => picked.includes(i)).length;
      const extra = picked.filter(i => !(q.options[i] && q.options[i].correct)).length;
      const missed = correctIdx.length - hit;
      if (ans.correct) title = `Correct — you picked all ${correctIdx.length} point${correctIdx.length === 1 ? "" : "s"}.`;
      else {
        const bits = [];
        if (missed) bits.push(`missed ${missed}`);
        if (extra) bits.push(`picked ${extra} extra`);
        title = `Not quite — ${hit} of ${correctIdx.length} correct${bits.length ? ` (${bits.join(", ")})` : ""}.`;
      }
    } else if (q.kind === "formula") {
      title = ans.correct ? "Correct." : `Not quite — the formula is \\(${esc(q.formula)}\\).`;
      explain = q.answerHtml;
    } else {
      title = ans.correct ? `Correct — <b>${esc(q.term)}</b>.` : `Not quite — the term is <b>${esc(q.term)}</b>.`;
      explain = q.answerHtml;
    }
    return `<div class="quiz-feedback ${ans.correct ? "ok" : "bad"}" role="status">
      <div class="quiz-fb-title">${icon(ans.correct ? "check" : "x")}<span>${title}</span></div>
      ${explain ? `<div class="quiz-explain">${explain}</div>` : ""}
      <div class="quiz-fb-actions"><button class="btn primary" type="button" data-action="quiz-next">${isLast ? "See results" : "Next question"} ${icon("arrow")}</button></div>
    </div>`;
  }
  function renderTheoryQuizSummary(quiz, t) {
    const stats = quizStats(quiz), pct = stats.total ? Math.round(stats.correct / stats.total * 100) : 0;
    const rows = quiz.questions.map((q, i) => {
      const ans = quiz.answers[i] || {}, ok = !!ans.correct;
      let key = "";
      if (q.kind === "term" || q.kind === "type") key = esc(q.term);
      else if (q.kind === "formula") key = `\\(${esc(q.formula)}\\)`;
      else key = `${q.options.filter(o => o.correct).length} points`;
      return `<div class="quiz-sum-row ${ok ? "ok" : "bad"}">
        <span class="quiz-sum-icon">${icon(ok ? "check" : "x")}</span>
        <div class="quiz-sum-copy"><b>${quizTypeLabel(q)}</b><span>${key}</span></div>
      </div>`;
    }).join("");
    const badge = `${t.section} · Topic ${t.num}`;
    const nextId = THEORY[(THEORY.findIndex(x => x.id === quiz.id) + 1) % THEORY.length].id;
    return `<article class="card flashcard quiz-card quiz-summary">
      <div class="flash-top"><span class="badge ${t.section === "Electricity" ? "blue" : "coral"}">${badge}</span><span class="phase-tag">Quiz complete</span></div>
      <h2 class="quiz-title">${t.title}</h2>
      <div class="quiz-score">
        <div class="quiz-score-num">${stats.correct} / ${stats.total}</div>
        <div class="quiz-score-sub">${pct}% correct</div>
        <div class="bar"><span style="width:${pct}%"></span></div>
      </div>
      <div class="quiz-sum-list">${rows}</div>
      <div class="quiz-actions quiz-sum-actions">
        <button class="btn primary" type="button" data-action="quiz-retry">${icon("refresh")} Try again</button>
        <button class="btn ghost" type="button" data-action="quiz-next-topic" data-id="${nextId}">Next topic ${icon("arrow")}</button>
        <button class="btn ghost" type="button" data-action="quiz-recall" data-id="${quiz.id}">Review in Recall</button>
        <button class="btn ghost" type="button" data-action="quiz-open-answers" data-id="${quiz.id}">All answers</button>
      </div>
    </article>`;
  }
  function renderTheoryQuiz() {
    const quiz = ensureTheoryQuiz();
    if (!quiz) return "";
    const t = theoryCard(THEORY_BY_ID[quiz.id]), ru = quiz.lang === "ru";
    const topicOptions = THEORY.map(x => { const c = theoryCard(x); return `<option value="${x.id}" ${x.id === quiz.id ? "selected" : ""}>${x.section === "Electricity" ? "E" : "M"}${x.num} · ${esc(c.title)}</option>`; }).join("");
    const top = `<div class="quiz-topic-row">
      <label for="quiz-topic">Quiz topic</label>
      <select id="quiz-topic" class="quiz-topic-select">${topicOptions}</select>
      <button class="btn ghost small" type="button" data-action="quiz-restart">Restart</button>
    </div>`;
    if (!quiz.questions.length || quiz.index >= quiz.questions.length) return top + renderTheoryQuizSummary(quiz, t);
    const q = quiz.questions[quiz.index];
    if (!quiz.answers[quiz.index]) quiz.answers[quiz.index] = { done: false, correct: false };
    const ans = quiz.answers[quiz.index], stats = quizStats(quiz);
    const isLast = quiz.index === quiz.questions.length - 1;
    const pct = stats.total ? stats.answered / stats.total * 100 : 0;
    const progress = `<div class="recall-progress quiz-progress"><span>Question ${quiz.index + 1} of ${stats.total}</span><div class="bar thin"><span style="width:${pct}%"></span></div><span>Score ${stats.correct} / ${stats.answered}</span></div>`;
    const badge = `${t.section} · Topic ${t.num}`;
    let body = "";
    if (q.kind === "term" || q.kind === "formula") {
      const letters = ["A", "B", "C", "D", "E", "F", "G"];
      const optionsHtml = q.options.map((opt, oi) => {
        const chosen = ans.done && ans.choice === oi;
        const cls = ans.done ? (oi === q.correctIndex ? "correct" : chosen ? "wrong" : "dim") : "";
        const disp = q.kind === "formula" ? `\\(${esc(opt)}\\)` : esc(opt);
        const mark = ans.done && oi === q.correctIndex ? `<span class="qo-icon ok">${icon("check")}</span>` : chosen ? `<span class="qo-icon bad">${icon("x")}</span>` : "";
        return `<button class="quiz-option ${chosen ? "selected " : ""}${cls}" type="button" data-action="quiz-answer" data-choice="${oi}" ${ans.done ? "disabled" : ""}><span class="qo-key">${letters[oi] || oi + 1}</span><span class="qo-text">${disp}</span>${mark}</button>`;
      }).join("");
      body = `<p class="quiz-ask">${q.prompt}</p>
        <p class="quiz-stem">${q.stemHtml}</p>
        <div class="quiz-options" role="group" aria-label="Answer options">${optionsHtml}</div>
        ${quizFeedbackHtml(q, ans, isLast)}`;
    } else if (q.kind === "type") {
      body = `<p class="quiz-ask">${q.prompt}</p>
        <p class="quiz-stem">${q.stemHtml}</p>
        <div class="quiz-type-row">
          <input id="quiz-type-input" class="quiz-type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.placeholder)}" aria-label="Your answer" value="${esc(ans.value || "")}" ${ans.done ? "disabled" : ""}>
          ${!ans.done ? `<button class="btn primary" type="button" data-action="quiz-type-check">Check</button>` : ""}
        </div>
        ${quizFeedbackHtml(q, ans, isLast)}`;
    } else {
      const picked = Array.isArray(ans.picked) ? ans.picked : [];
      const opts = q.options.map((opt, oi) => {
        const on = picked.includes(oi);
        let cls = on ? "selected" : "", tag = "";
        if (ans.done) {
          if (opt.correct) { cls = on ? "correct" : "missed"; tag = on ? "Correct" : "Missed"; }
          else { cls = on ? "wrong" : "dim"; tag = on ? "Extra" : ""; }
        }
        return `<button class="quiz-pick-option ${cls}" type="button" data-action="quiz-pick-toggle" data-index="${oi}" aria-pressed="${on}" ${ans.done ? "disabled" : ""}>
          <span class="quiz-pick-box" aria-hidden="true">${on ? icon("check") : ""}</span>
          <span class="quiz-pick-text">${opt.html}</span>
          ${ans.done && tag ? `<span class="quiz-pick-tag">${tag}</span>` : ""}
        </button>`;
      }).join("");
      body = `<p class="quiz-ask">${q.prompt}</p>
        <div class="quiz-pick-list" role="group" aria-label="Point options">${opts}</div>
        ${!ans.done ? `<div class="quiz-actions"><button class="btn primary" type="button" data-action="quiz-pick-check">Check</button></div>` : ""}
        ${quizFeedbackHtml(q, ans, isLast)}`;
    }
    return `${top}${progress}
      <article class="card flashcard quiz-card">
        <div class="flash-top"><span class="badge ${t.section === "Electricity" ? "blue" : "coral"}">${badge}</span><span class="phase-tag">${quizTypeLabel(q)}</span></div>
        <h2 class="quiz-title">${t.title}</h2>
        ${body}
      </article>`;
  }

  /* ───────────────────────── tickets (summarized exam answers) ───────────────────────── */
  const ticketsUi = { section: "All", query: "" };
  function ticketCardHtml(base) {
    const c = theoryCard(base), isRu = theoryLang() === "ru" && !!theoryRuData(base);
    const pts = c.points.map((p, i) => `<li><span class="point-num">${i + 1}</span><span>${mathSafeHtml(p)}</span></li>`).join("");
    const search = esc(`${c.title} ${c.points.map(plainFromHtml).join(" ")} ${c.hook || ""} ${(c.formulas || []).map(f => String(f).replace(/\\[a-zA-Z]+/g, " ")).join(" ")}`.toLowerCase());
    const tag = base.section === "Electricity" ? "e" : "m";
    return `<details class="ticket-card ${tag}" data-id="${base.id}" data-section="${base.section}" data-search="${search}">
      <summary>
        <span class="ticket-num">${base.num}</span>
        <span class="ticket-title">${c.title}</span>
        <span class="ticket-chevron" aria-hidden="true">${icon("arrow")}</span>
      </summary>
      <div class="ticket-body">
        <div class="panel-label">${isRu ? "Краткий ответ" : "Short answer"}</div>
        <ol class="points-list short-points ticket-points">${pts}</ol>
        <div class="formula-panel">
          <div class="panel-label">${isRu ? "Формула" : "Formula"}</div>
          <div class="formula-display">${mathBlock(c.formulas)}</div>
        </div>
        <div class="ticket-hook"><span class="hook-icon">${icon("bulb")}</span><span>${c.hook || ""}</span></div>
        <div class="ticket-actions">
          <button class="btn ghost small" type="button" data-action="practice-theory" data-id="${base.id}">Open in Learn</button>
          <button class="btn ghost small" type="button" data-action="practice-quiz" data-id="${base.id}">Quiz me</button>
        </div>
      </div>
    </details>`;
  }
  function renderTicketsView() {
    const sec = ["Electricity", "Magnetism"].includes(ticketsUi.section) ? ticketsUi.section : "All";
    const elec = THEORY.filter(t => t.section === "Electricity");
    const mag = THEORY.filter(t => t.section === "Magnetism");
    const group = (title, cls, list) => `<section class="ticket-group" data-section="${cls === "e" ? "Electricity" : "Magnetism"}">
      <h2 class="ticket-group-title"><span class="ticket-group-dot ${cls}"></span>${title}</h2>
      <div class="ticket-list">${list.map(ticketCardHtml).join("")}</div>
    </section>`;
    return `
      <div class="page-head">
        <div><h1>Tickets</h1><p>All 33 exam topics from lists 1.1 and 1.2, each with a short answer summary. An exam card has two of them.</p></div>
      </div>
      <div class="toolbar ticket-toolbar">
        <div class="segmented" role="tablist" aria-label="Ticket section">
          <button class="seg-btn ${sec === "All" ? "active" : ""}" type="button" data-action="ticket-filter" data-section="All" role="tab" aria-selected="${sec === "All"}">All 33</button>
          <button class="seg-btn ${sec === "Electricity" ? "active" : ""}" type="button" data-action="ticket-filter" data-section="Electricity" role="tab" aria-selected="${sec === "Electricity"}">Electricity</button>
          <button class="seg-btn ${sec === "Magnetism" ? "active" : ""}" type="button" data-action="ticket-filter" data-section="Magnetism" role="tab" aria-selected="${sec === "Magnetism"}">Magnetism</button>
        </div>
        <div class="toolbar-right ticket-controls">
          <input id="ticket-search" class="ticket-search" type="search" placeholder="Find a ticket: Gauss, solenoid, emf" aria-label="Find a ticket" value="${esc(ticketsUi.query || "")}">
          <button class="ticket-expand-btn" type="button" data-action="tickets-expand">Expand all</button>
          <span class="toolbar-note"><b id="ticket-visible-count">33 of 33</b> shown</span>
        </div>
      </div>
      ${group("1.1 Electricity", "e", elec)}
      ${group("1.2 Magnetism", "m", mag)}
      <p class="ticket-empty" id="ticket-empty" hidden>No tickets match your search.</p>`;
  }
  function applyTicketFilters() {
    if (location.hash.replace("#", "") !== "tickets") return;
    const q = String(ticketsUi.query || "").trim().toLowerCase();
    const sec = ticketsUi.section || "All";
    let shown = 0;
    $$(".ticket-card").forEach(card => {
      const show = (sec === "All" || card.dataset.section === sec) && (!q || (card.dataset.search || "").includes(q));
      card.hidden = !show;
      if (show) shown++;
    });
    $$(".ticket-group").forEach(g => { g.hidden = !$$(".ticket-card", g).some(c => !c.hidden); });
    const empty = $("#ticket-empty"); if (empty) empty.hidden = shown > 0;
    const cnt = $("#ticket-visible-count"); if (cnt) cnt.textContent = `${shown} of 33`;
    const exp = $('[data-action="tickets-expand"]');
    if (exp) { const visible = $$(".ticket-card").filter(c => !c.hidden); exp.textContent = visible.length && visible.every(c => c.open) ? "Collapse all" : "Expand all"; }
  }

  /* ───────────────────────── formulas (flashcards in ticket order) ───────────────────────── */
  const formulasUi = { section: "All", revealed: new Set() };
  function formulaName(c, ru) { return ru && c.nameRu ? c.nameRu : c.name; }
  function formulaSectionOf(c) { const base = THEORY_BY_ID[c.ticket]; return base ? base.section : ""; }
  function formulaCardHtml(base, c, ru, idx) {
    const on = formulasUi.revealed.has(c.id);
    const tag = base.section === "Electricity" ? "e" : "m";
    const cover = ru ? "Показать формулу" : "Tap to reveal";
    const stateTxt = on ? (ru ? "Формула открыта" : "Revealed") : cover;
    return `<button class="formula-card ${on ? "revealed" : ""}" type="button" data-action="formula-toggle" data-id="${c.id}" data-section="${base.section}" aria-pressed="${on}">
      <span class="formula-top"><span class="formula-tag ${tag}">${base.id} · ${idx + 1}</span><span class="formula-state">${stateTxt}</span></span>
      <span class="formula-name">${esc(formulaName(c, ru))}</span>
      <span class="formula-answer">
        <span class="formula-cover" aria-hidden="true"><span class="formula-q">?</span><span>${cover}</span></span>
        <span class="formula-math">\\[${esc(c.latex)}\\]</span>
      </span>
    </button>`;
  }
  function renderFormulasView() {
    const ru = theoryLang() === "ru";
    const sec = ["Electricity", "Magnetism"].includes(formulasUi.section) ? formulasUi.section : "All";
    const total = FORMULA_CARDS.length;
    const inSec = c => sec === "All" || formulaSectionOf(c) === sec;
    const shown = FORMULA_CARDS.filter(c => inSec(c) && formulasUi.revealed.has(c.id)).length;
    const totalSec = FORMULA_CARDS.filter(inSec).length;
    const groups = THEORY.map(base => {
      if (sec !== "All" && base.section !== sec) return "";
      const cards = FORMULA_CARDS.filter(c => c.ticket === base.id);
      if (!cards.length) return "";
      const tx = theoryCard(base);
      const tag = base.section === "Electricity" ? "e" : "m";
      return `<section class="formula-group" data-ticket="${base.id}" data-section="${base.section}">
        <h2 class="formula-group-title"><span class="formula-ticket-badge ${tag}">${base.id}</span><span class="formula-ticket-title">${tx.title}</span><span class="formula-ticket-count">${cards.length} card${cards.length === 1 ? "" : "s"}</span></h2>
        <div class="formula-grid">${cards.map((c, i) => formulaCardHtml(base, c, ru, i)).join("")}</div>
      </section>`;
    }).join("");
    return `
      <div class="page-head">
        <div><h1>Formulas</h1><p>Flashcards for the key formulas in ticket order: 1.1 Electricity 1–15, then 1.2 Magnetism 1–18. Read the name, say the formula, then tap the card to check.</p></div>
      </div>
      <div class="toolbar formula-toolbar">
        <div class="segmented" role="tablist" aria-label="Formula section">
          <button class="seg-btn ${sec === "All" ? "active" : ""}" type="button" data-action="formula-filter" data-section="All" role="tab" aria-selected="${sec === "All"}">All ${total}</button>
          <button class="seg-btn ${sec === "Electricity" ? "active" : ""}" type="button" data-action="formula-filter" data-section="Electricity" role="tab" aria-selected="${sec === "Electricity"}">Electricity</button>
          <button class="seg-btn ${sec === "Magnetism" ? "active" : ""}" type="button" data-action="formula-filter" data-section="Magnetism" role="tab" aria-selected="${sec === "Magnetism"}">Magnetism</button>
        </div>
        <div class="toolbar-right formula-controls">
          <button class="ticket-expand-btn" type="button" data-action="formulas-hide-all" id="formulas-toggle-btn">Show formulas</button>
          <span class="toolbar-note"><b id="formula-shown-count">${shown}</b> of ${totalSec} shown</span>
        </div>
      </div>
      <div class="formula-groups">${groups}</div>`;
  }
  function updateFormulasUi() {
    if (location.hash.replace("#", "") !== "formulas") return;
    const visible = $$(".formula-card");
    const shown = visible.filter(el => el.classList.contains("revealed")).length;
    const cnt = $("#formula-shown-count"); if (cnt) cnt.textContent = String(shown);
    const btn = $("#formulas-toggle-btn");
    if (btn) btn.textContent = shown > 0 ? "Hide formulas" : "Show formulas";
  }

  /* ───────────────────────── problems ───────────────────────── */
  let drill = null; // { typeId, mode, variant, index, value, state, firstTry[], firstAnswers[], finished, showHint, recorded }
  const typicalCache = {};
  function getTypical(typeId) {
    if (!typicalCache[typeId]) typicalCache[typeId] = PROBLEM_BY_ID[typeId].typical();
    return typicalCache[typeId];
  }
  function makeDrill(typeId, mode = "typical", fixedVariant = null) {
    const m = mode === "random" ? "random" : "typical";
    const variant = fixedVariant || (m === "random" ? PROBLEM_BY_ID[typeId].generate() : getTypical(typeId));
    return { typeId, mode: m, variant, index: 0, value: "", state: "input", firstTry: [], firstAnswers: [], finished: false, showHint: false, recorded: false };
  }
  function ensureDrill(typeId, force = false, mode = null) {
    if (!force && drill && drill.typeId === typeId) return;
    const m = mode || (drill && drill.typeId === typeId ? drill.mode : "typical");
    drill = makeDrill(typeId, m);
  }
  function problemStatus(id) {
    const s = state.problems[id]; if (!s || !s.attempts) return { cls: "new", label: "New" };
    const acc = (s.full || 0) / s.attempts;
    return acc >= 0.7 ? { cls: "strong", label: "Solid" } : acc >= 0.4 ? { cls: "shaky", label: "Shaky" } : { cls: "weak", label: "Needs work" };
  }
  function selectProblem(id, tab = "learn") {
    if (!PROBLEM_BY_ID[id]) return;
    state.ui.problemView = "detail"; state.ui.problemId = id; state.ui.problemTab = tab; drill = null;
    if (tab === "drill") ensureDrill(id, true);
    save(); navigate("#problems");
  }
  function drillInputDisplay(f, raw) {
    if (f.type === "mc") { const idx = Number(raw); return f.options[idx] == null ? "No answer" : f.options[idx]; }
    if (raw == null || String(raw).trim() === "") return "No answer";
    const n = parseNumber(raw);
    return Number.isFinite(n) ? fieldDisplay(f, raw) : String(raw);
  }
  function checkDrill() {
    if (!drill || drill.finished) return;
    const v = drill.variant, i = drill.index, f = v.fields[i], raw = drill.value;
    if (raw == null || String(raw).trim() === "") { toast(f.type === "mc" ? "Choose an option first." : "Type your answer first."); return; }
    let correct, userDisplay;
    if (f.type === "mc") {
      const idx = Number(raw);
      if (!Number.isFinite(idx) || f.options[idx] == null) { toast("Choose an option first."); return; }
      correct = idx === f.answer; userDisplay = f.options[idx];
    } else {
      const val = parseNumber(raw);
      if (!Number.isFinite(val)) { toast(`"${raw}" is not a valid number.`); return; }
      correct = checkNumeric(f, val); userDisplay = fieldDisplay(f, raw);
    }
    if (drill.firstTry[i] == null) { drill.firstTry[i] = correct; drill.firstAnswers[i] = userDisplay; }
    drill.lastUserDisplay = userDisplay;
    drill.state = correct ? "correct" : "wrong";
    if (!correct) drill.showHint = true;
    renderApp();
  }
  function retryDrillStep() {
    if (!drill || drill.finished || drill.state !== "wrong") return;
    drill.state = "input"; drill.value = "";
    renderApp({ focusDrill: true });
  }
  function revealDrillStep() {
    if (!drill || drill.finished) return;
    const i = drill.index, f = drill.variant.fields[i];
    if (drill.firstTry[i] == null) { drill.firstTry[i] = false; drill.firstAnswers[i] = drillInputDisplay(f, drill.value); }
    drill.state = "revealed"; drill.showHint = false;
    renderApp();
  }
  function advanceDrillStep() {
    if (!drill || drill.finished) return;
    if (drill.state !== "correct" && drill.state !== "revealed") return;
    if (drill.index < drill.variant.fields.length - 1) {
      drill.index += 1; drill.value = ""; drill.state = "input"; drill.showHint = false;
      renderApp({ focusDrill: true });
    } else finishDrill();
  }
  function finishDrill() {
    if (!drill || drill.finished) return;
    const v = drill.variant, fields = v.fields, typeId = drill.typeId;
    const results = fields.map((f, i) => ({
      label: f.label, correct: drill.firstTry[i] === true,
      userDisplay: drill.firstAnswers[i] == null ? "No answer" : drill.firstAnswers[i],
      expectedDisplay: fieldExpected(f)
    }));
    const correctCount = results.filter(r => r.correct).length, allCorrect = correctCount === results.length;
    drill.firstTry = results.map(r => r.correct);
    drill.results = results; drill.finished = true; drill.state = "done";
    if (!drill.recorded) {
      drill.recorded = true;
      const s = state.problems[typeId] || (state.problems[typeId] = { attempts: 0, full: 0, fieldCorrect: 0, fieldTotal: 0, last: null });
      s.attempts += 1; s.full += allCorrect ? 1 : 0; s.fieldCorrect += correctCount; s.fieldTotal += results.length; s.last = Date.now();
      const type = PROBLEM_BY_ID[typeId];
      if (allCorrect) {
        state.mistakes.forEach(m => { if (!m.resolved && m.kind === "problem" && m.refId === typeId) { m.resolved = true; m.resolvedAt = Date.now(); } });
      } else {
        addMistake({
          kind: "problem", refId: typeId, section: type.section, title: type.title,
          prompt: v.prompt, yourAnswer: results.filter(r => !r.correct).map(r => `${r.label}: ${r.userDisplay}`).join(" · ") || "No answer",
          correctAnswer: v.answerSummary, explain: v.hint
        });
      }
      save();
    }
    renderApp({ scroll: true });
  }
  function retryDrillSame() {
    if (!drill) return;
    drill = makeDrill(drill.typeId, drill.mode, drill.variant);
    renderApp({ focusDrill: true });
  }
  function addMistake(m) {
    state.mistakes.unshift({ id: "m-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6), at: Date.now(), resolved: false, ...m });
    if (state.mistakes.length > 250) state.mistakes.length = 250;
  }
  function nextProblemId(id) {
    const i = PROBLEMS.findIndex(p => p.id === id);
    return PROBLEMS[(i + 1) % PROBLEMS.length].id;
  }
  function nextUpProblem() {
    const order = PROBLEMS; // EP1–EP15, then MP1–MP14
    const fresh = order.find(p => !(state.problems[p.id] && state.problems[p.id].attempts));
    if (fresh) return fresh;
    const weak = order.map(p => {
      const s = state.problems[p.id], att = (s && s.attempts) || 0, full = (s && s.full) || 0;
      return { p, acc: att ? full / att : 1 };
    }).sort((a, b) => a.acc - b.acc)[0];
    return weak && weak.acc < 0.7 ? weak.p : order[0];
  }
  function renderProblemList() {
    const ps = problemSummary(), next = nextUpProblem();
    const listHtml = ["Electricity", "Magnetism"].map(sec => {
      const rows = PROBLEMS.filter(p => p.section === sec).map(p => {
        const st = problemStatus(p.id);
        return `<button class="problem-row ${p.id === next.id ? "current" : ""}" data-action="problem-select" data-id="${p.id}">
          <span class="pr-id">${p.id}</span>
          <span class="pr-title">${esc(p.title)}</span>
          <span class="status-dot ${st.cls}" title="${st.label}"></span>
        </button>`;
      }).join("");
      return `<div class="plist-group"><div class="plist-head"><b>${sec}</b><span>${sec === "Electricity" ? "Problems 1–15" : "Problems 16–29"}</span></div><div class="problem-list">${rows}</div></div>`;
    }).join("");
    return `
      <div class="page-head">
        <div><h1>Practise the 29 problems</h1><p>Go in order: Electricity first, then Magnetism. Each problem is solved step by step.</p></div>
      </div>
      <div class="card pick-card">
        <div class="panel-label">Next problem</div>
        <div class="pick-copy"><span class="badge blue">${next.id} · ${next.section}</span><h2>${next.title}</h2><p>${next.blurb}</p></div>
        <button class="btn primary big" data-action="problem-select" data-id="${next.id}">Open ${next.id} ${icon("arrow")}</button>
      </div>
      <div class="card problem-list-card">
        <div class="lc-head"><h3>All problems</h3><span class="muted small">${ps.solved} of 29 solved</span></div>
        ${listHtml}
      </div>`;
  }
  function renderLearnTab(p) {
    const v = getTypical(p.id);
    return `
      <div class="learn-wrap">
        <div class="card prompt-card">
          <div class="prompt-head">
            <span class="badge ink">Exact exam problem</span>
            <div class="flash-top-right">
              <span class="muted small">Worked example</span>
              <button class="btn ghost small listen-btn" data-action="listen" data-kind="problem" data-id="${p.id}" aria-pressed="false">${icon("volume")} Listen</button>
            </div>
          </div>
          <div class="problem-prompt">${v.prompt}</div>
          ${v.diagram ? `<div class="diagram-wrap">${v.diagram}</div>` : ""}
        </div>
        <div class="formula-panel">
          <div class="panel-label">Formula</div>
          <div class="formula-display">${mathBlock(p.formula)}</div>
        </div>
        <div class="card solution-card">
          <h3>Step-by-step solution</h3>
          <ol class="steps-list">${v.steps.map(s => `<li>${s}</li>`).join("")}</ol>
          <div class="answer-strip"><span>Answer</span><b>${v.answerSummary}</b></div>
        </div>
        <div class="next-row">
          <button class="btn primary big" data-action="problem-tab" data-tab="drill">Practice step by step ${icon("arrow")}</button>
          <button class="btn ghost" data-action="drill-new">${icon("shuffle")} New numbers</button>
          <button class="btn ghost big" data-action="problem-next" data-id="${p.id}">Next: ${nextProblemId(p.id)}</button>
        </div>
      </div>`;
  }
  function drillPromptCard(p) {
    const v = drill.variant, mode = drill.mode;
    return `<div class="card prompt-card">
      <div class="prompt-head">
        <div class="segmented small" role="tablist" aria-label="Problem numbers">
          <button class="seg-btn ${mode === "typical" ? "active" : ""}" data-action="drill-mode" data-mode="typical" role="tab" aria-selected="${mode === "typical"}">Exact problem</button>
          <button class="seg-btn ${mode === "random" ? "active" : ""}" data-action="drill-mode" data-mode="random" role="tab" aria-selected="${mode === "random"}">New numbers</button>
        </div>
        <button class="btn ghost small listen-btn" data-action="listen" data-kind="drill" data-id="${p.id}" aria-pressed="false">${icon("volume")} Listen</button>
      </div>
      <div class="problem-prompt">${v.prompt}</div>
      ${v.diagram ? `<div class="diagram-wrap">${v.diagram}</div>` : ""}
    </div>`;
  }
  function renderDrillResult(p) {
    const v = drill.variant, results = drill.results || [];
    const correctCount = results.filter(r => r.correct).length, total = results.length, allCorrect = correctCount === total;
    const summaryRows = results.map(r => `<div class="drill-summary-row ${r.correct ? "ok" : "bad"}">
      <span class="rf-icon">${icon(r.correct ? "check" : "x")}</span>
      <div><b>${r.label}</b><span>${r.correct ? `✓ ${r.userDisplay}` : `Your first answer: ${r.userDisplay} · Correct: ${r.expectedDisplay}`}</span></div>
    </div>`).join("");
    return `<div class="drill-wrap">
      ${drillPromptCard(p)}
      <div class="card drill-form-card">
        <div class="feedback-banner ${allCorrect ? "ok" : "bad"}">
          <div class="fb-icon">${icon(allCorrect ? "check" : "x")}</div>
          <div><b>${allCorrect ? `All ${total} steps correct on the first try` : `${correctCount} of ${total} steps correct on the first try`}</b><span>${allCorrect ? "Read the full worked solution below to lock in the method." : "Retries do not change the first-try score. Read the worked solution below, then retry or try new numbers."}</span></div>
        </div>
        <div class="drill-summary">${summaryRows}</div>
        <div class="drill-actions">
          <button class="btn primary" data-action="problem-next" data-id="${p.id}">Next problem: ${nextProblemId(p.id)} ${icon("arrow")}</button>
          <button class="btn ghost" data-action="drill-new">${icon("shuffle")} New numbers</button>
          <button class="btn text" data-action="drill-retry">${icon("refresh")} Retry this one</button>
          <button class="btn text" data-action="problem-tab" data-tab="learn">Back to worked example</button>
        </div>
      </div>
      <div class="card solution-card"><h3>Step-by-step solution</h3>
        <ol class="steps-list">${v.steps.map(s => `<li>${s}</li>`).join("")}</ol>
        <div class="answer-strip"><span>Answer</span><b>${v.answerSummary}</b></div>
      </div>
    </div>`;
  }
  function renderDrillTab(p) {
    ensureDrill(p.id);
    if (drill.finished) return renderDrillResult(p);
    const v = drill.variant, fields = v.fields, total = fields.length, i = drill.index, f = fields[i], st = drill.state;
    const solved = drill.firstTry.filter(x => x === true).length;
    const dots = fields.map((_, j) => {
      const res = drill.firstTry[j];
      const cls = j === i ? "current" : res === true ? "ok" : res === false ? "bad" : "pending";
      const mark = j === i ? j + 1 : res === true ? "✓" : res === false ? "✕" : j + 1;
      return `<span class="drill-dot ${cls}" title="Step ${j + 1}${res === true ? " · first try correct" : res === false ? " · missed" : ""}">${mark}</span>`;
    }).join("");
    const pct = total ? i / total * 100 : 0;
    let controlHtml = "";
    if (f.type === "mc") {
      const selectedIdx = drill.value === "" || drill.value == null ? -1 : Number(drill.value);
      const opts = f.options.map((o, j) => {
        let cls = "";
        if ((st === "correct" || st === "wrong" || st === "revealed") && j === f.answer) cls = "is-correct";
        else if ((st === "wrong" || st === "revealed") && selectedIdx === j) cls = "is-wrong";
        else if (st === "input" && selectedIdx === j) cls = "selected";
        return `<label class="mc-option ${cls}"><input type="radio" name="drill-mc" value="${j}" data-drill-choice ${selectedIdx === j ? "checked" : ""} ${st === "input" ? "" : "disabled"}><span>${o}</span></label>`;
      }).join("");
      controlHtml = `<fieldset class="mc-fieldset"><legend>${f.label}</legend><div class="mc-options">${opts}</div></fieldset>`;
    } else {
      controlHtml = `<label class="field-label" for="drill-input">${f.label}</label>
        <div class="input-wrap"><input id="drill-input" class="answer-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Type a number" value="${esc(drill.value)}" ${st === "input" ? "" : "disabled"}><span class="unit">${f.unit || ""}</span></div>`;
    }
    let feedbackHtml = "";
    if (st === "correct") {
      const first = drill.firstTry[i] === true;
      feedbackHtml = `<div class="feedback-banner ok"><div class="fb-icon">${icon("check")}</div><div><b>${first ? "Correct" : "Correct on retry"}</b><span>${first ? "First try — it counts as correct." : "Your first try was wrong, so this step stays marked as missed and does not inflate the score."}</span></div></div>`;
    } else if (st === "wrong") {
      feedbackHtml = `<div class="feedback-banner bad"><div class="fb-icon">${icon("x")}</div><div><b>Not quite — try again</b><span>This first attempt counts as missed. Use the hint below, then retry this step.</span></div></div>`;
    } else if (st === "revealed") {
      feedbackHtml = `<div class="feedback-banner bad"><div class="fb-icon">${icon("bulb")}</div><div><b>Answer: ${fieldExpected(f)}</b><span>This step is marked as missed. The worked solution appears after the last step.</span></div></div>`;
    }
    const hintOpen = st === "wrong" || (st === "input" && drill.showHint);
    const actions = st === "input"
      ? `<button class="btn primary" data-action="drill-check">${icon("check")} Check answer</button>
         <button class="btn ghost" data-action="drill-hint">${icon("bulb")} ${drill.showHint ? "Hide hint" : "Hint"}</button>
         <button class="btn text" data-action="drill-reveal-step">Show answer</button>`
      : st === "wrong"
      ? `<button class="btn primary" data-action="drill-retry-step">${icon("refresh")} Try again</button>
         <button class="btn text" data-action="drill-reveal-step">Show answer</button>`
      : `<button class="btn primary" data-action="drill-next-step">${i === total - 1 ? "See result" : "Next step"} ${icon("arrow")}</button>`;
    const stepLabel = st === "correct" ? "Correct" : st === "wrong" ? "Not quite" : st === "revealed" ? "Answer shown" : "";
    return `<div class="drill-wrap">
      ${drillPromptCard(p)}
      <div class="card drill-form-card">
        <div class="drill-progress">
          <div class="drill-progress-head"><span class="panel-label">Step ${i + 1} of ${total}</span><span class="muted small">${solved} first-try correct${drill.mode === "typical" ? " · exact problem" : " · new numbers"}</span></div>
          <div class="bar thin"><span style="width:${pct}%"></span></div>
          <div class="drill-dots" aria-hidden="true">${dots}</div>
        </div>
        <div class="drill-step-head"><span class="step-count">Step ${i + 1} / ${total}</span>${stepLabel ? `<span class="feedback-pill ${st === "correct" ? "ok" : "bad"}">${icon(st === "correct" ? "check" : "x")} ${stepLabel}</span>` : ""}</div>
        <div class="drill-step-body ${st === "correct" ? "correct" : st === "wrong" ? "wrong" : ""}">
          ${controlHtml}
          ${feedbackHtml}
          ${hintOpen ? `<div class="hint-box"><b>Hint.</b> ${v.hint}</div>` : ""}
        </div>
        <div class="drill-actions">${actions}</div>
      </div>
    </div>`;
  }
  function renderProblemsView() {
    if (state.ui.problemView !== "detail") return renderProblemList();
    const p = PROBLEM_BY_ID[state.ui.problemId] || PROBLEMS[0];
    const tab = state.ui.problemTab === "drill" ? "drill" : "learn";
    return `
      <button class="back-link" data-action="problems-back">← Choose another problem</button>
      <div class="page-head detail-head">
        <div><span class="eyebrow">${p.section} · ${p.id}</span><h1>${p.title}</h1><p>${p.blurb}</p></div>
      </div>
      <div class="toolbar">
        <div class="segmented">
          <button class="seg-btn ${tab === "learn" ? "active" : ""}" data-action="problem-tab" data-tab="learn">Learn</button>
          <button class="seg-btn ${tab === "drill" ? "active" : ""}" data-action="problem-tab" data-tab="drill">Practice</button>
        </div>
        <span class="toolbar-note">${tab === "learn" ? "Read the worked example, then practise it one step at a time." : "Exact exam problem by default, one step at a time. New numbers are optional."}</span>
      </div>
      <div class="problem-main">${tab === "learn" ? renderLearnTab(p) : renderDrillTab(p)}</div>`;
  }

  /* ───────────────────────── exam builder & grading ───────────────────────── */
  function pickRandomMockMcqs() {
    const chosen = [];
    for (const [cat, n] of [["Electricity", 2], ["Magnetism", 2], ["Waves & AC", 1]]) {
      const pool = MCQS.filter(m => m.category === cat && !m.id.startsWith("v0-") && !chosen.includes(m.id));
      const pick = window.PHYS.shuffle(pool).slice(0, n).map(m => m.id);
      chosen.push(...pick);
    }
    return window.PHYS.shuffle(chosen);
  }
  function buildExam(kind) {
    const now = Date.now();
    let theoryIds, problemIds, mcqIds, label;
    if (kind === "card0") {
      theoryIds = CARD0.theoryIds.slice(); problemIds = CARD0.problemTypeIds.slice(); mcqIds = CARD0.mcqIds.slice(); label = "Examination Card №0";
    } else {
      const last = state.mocks[state.mocks.length - 1];
      const pool = THEORY.filter(t => !last || !last.theoryIds || !last.theoryIds.includes(t.id));
      theoryIds = window.PHYS.shuffle(pool.length >= 2 ? pool : THEORY).slice(0, 2).map(t => t.id);
      const ep = PROBLEMS.filter(p => p.section === "Electricity" && (!last || !(last.problemTypeIds || []).includes(p.id)));
      const mp = PROBLEMS.filter(p => p.section === "Magnetism" && (!last || !(last.problemTypeIds || []).includes(p.id)));
      problemIds = [window.PHYS.pick(ep.length ? ep : PROBLEMS.filter(p => p.section === "Electricity")).id, window.PHYS.pick(mp.length ? mp : PROBLEMS.filter(p => p.section === "Magnetism")).id];
      mcqIds = pickRandomMockMcqs();
      label = `Mock Exam #${state.mocks.length + 1}`;
    }
    const variants = {};
    for (const typeId of problemIds) {
      const t = PROBLEM_BY_ID[typeId];
      variants[typeId] = kind === "card0" ? t.typical() : t.generate();
    }
    return {
      id: "mock-" + now, kind, label, createdAt: now, startedAt: now,
      timeLimitSec: state.ui.timerOn ? 3600 : 0,
      theoryIds, problemIds, mcqIds, variants,
      answers: { theoryNotes: {}, problems: {}, mcqs: {} },
      theoryChecks: {}, submitted: false, submittedAt: null, theoryGraded: false
    };
  }
  function startExam(kind) {
    state.exam = buildExam(kind); state.lastResultId = null; save();
    renderApp({ scroll: true });
    toast(state.exam.timeLimitSec ? "Mock started — timer is running (60:00)." : "Mock started — untimed mode.");
  }
  function computeAuto(exam) {
    let problemScore = 0; const problemDetails = [];
    for (const typeId of exam.problemIds) {
      const type = PROBLEM_BY_ID[typeId], variant = exam.variants[typeId];
      const ans = exam.answers.problems[typeId] || [];
      let correctCount = 0;
      const fields = variant.fields.map((f, i) => {
        const raw = ans[i]; let correct = false, userDisplay = "No answer";
        if (f.type === "mc") {
          const idx = raw === "" || raw == null ? NaN : Number(raw);
          correct = idx === f.answer;
          userDisplay = Number.isFinite(idx) && f.options[idx] != null ? f.options[idx] : "No answer";
        } else {
          const val = raw == null || raw === "" ? NaN : parseNumber(raw);
          correct = checkNumeric(f, val);
          userDisplay = raw == null || raw === "" ? "No answer" : String(raw).trim() + (f.unit ? " " + f.unit : "");
        }
        if (correct) correctCount++;
        return { label: f.label, unit: f.unit || "", type: f.type || "numeric", correct, userDisplay, expectedDisplay: fieldExpected(f) };
      });
      const score = 7.5 * correctCount / variant.fields.length; problemScore += score;
      problemDetails.push({ typeId, title: type.title, prompt: variant.prompt, diagram: variant.diagram, steps: variant.steps, answerSummary: variant.answerSummary, hint: variant.hint, fields, score, correctCount, totalFields: variant.fields.length });
    }
    let mcqScore = 0; const mcqDetails = [];
    for (const id of exam.mcqIds) {
      const m = MCQ_BY_ID[id], raw = exam.answers.mcqs[id];
      const selected = raw === "" || raw == null ? null : Number(raw);
      const correct = selected === m.answer; if (correct) mcqScore += 1;
      mcqDetails.push({ id, category: m.category, topic: m.topic, q: m.q, options: m.options, answer: m.answer, explain: m.explain, selected, correct });
    }
    return { problemScore, problemDetails, mcqScore, mcqDetails };
  }
  function theoryGradeDetails(exam) {
    const details = exam.theoryIds.map(id => {
      const c = THEORY_BY_ID[id], checks = (exam.theoryChecks[id] || []).map(Boolean);
      const count = checks.filter(Boolean).length, total = c.points.length, score = 10 * count / total;
      return { id, title: c.title, checks, count, total, score, notes: exam.answers.theoryNotes[id] || "" };
    });
    const score = details.reduce((a, d) => a + d.score, 0);
    return { details, score };
  }
  function requestSubmit() {
    const exam = state.exam; if (!exam || exam.submitted) return;
    const auto = computeAuto(exam);
    let blanks = 0, total = 0;
    for (const d of auto.problemDetails) { total += d.fields.length; blanks += d.fields.filter(f => f.userDisplay === "No answer").length; }
    total += auto.mcqDetails.length; blanks += auto.mcqDetails.filter(m => m.selected == null).length;
    openModal({
      title: "Submit this mock exam?",
      body: `<p>You still have <b>${blanks}</b> unanswered auto-graded field${blanks === 1 ? "" : "s"} (out of ${total}). Blank answers earn 0 points.</p><p>After submitting you'll self-grade Part 1 against the 4 key points; Part 2 and Part 3 are graded automatically. Answers cannot be changed after submission.</p>`,
      confirmText: "Submit & grade", cancelText: "Keep working", onConfirm: submitExam
    });
  }
  function submitExam(auto = false) {
    const exam = state.exam; if (!exam || exam.submitted) return;
    exam.submitted = true; exam.submittedAt = Date.now(); exam.theoryGraded = false;
    for (const id of exam.theoryIds) {
      const c = THEORY_BY_ID[id]; if (!Array.isArray(exam.theoryChecks[id])) exam.theoryChecks[id] = new Array(c.points.length).fill(false);
    }
    closeModal(); save(); renderApp({ scroll: true });
    if (auto) toast("Time is up — exam submitted automatically.");
  }
  function finalizeExam() {
    const exam = state.exam; if (!exam || !exam.submitted) return;
    // Sync checkboxes from DOM in case of missed change events.
    $$("[data-grade-point]").forEach(cb => {
      const [ti, pi] = cb.dataset.gradePoint.split(":").map(Number);
      const id = exam.theoryIds[ti], c = THEORY_BY_ID[id];
      if (!Array.isArray(exam.theoryChecks[id])) exam.theoryChecks[id] = new Array(c.points.length).fill(false);
      exam.theoryChecks[id][pi] = cb.checked;
    });
    const auto = computeAuto(exam), th = theoryGradeDetails(exam);
    const theoryScore = th.score, problemScore = auto.problemScore, mcqScore = auto.mcqScore;
    const total = theoryScore + problemScore + mcqScore, pct = total / 40 * 100;
    const now = Date.now();
    const result = {
      id: exam.id, kind: exam.kind, label: exam.label, startedAt: exam.startedAt, submittedAt: exam.submittedAt,
      durationSec: Math.round((exam.submittedAt - exam.startedAt) / 1000), timeLimitSec: exam.timeLimitSec,
      theoryIds: exam.theoryIds.slice(), problemTypeIds: exam.problemIds.slice(), mcqIds: exam.mcqIds.slice(),
      theoryScore, problemScore, mcqScore, total, pct, max: 40,
      theoryDetails: th.details, problemDetails: auto.problemDetails, mcqDetails: auto.mcqDetails
    };
    // Update mastery & problem stats from mock evidence, then build mistakes.
    for (const d of result.theoryDetails) {
      const ts = state.theory[d.id] || (state.theory[d.id] = { box: 0, due: 0, reps: 0, lapses: 0, seen: 0, last: null, lastRating: null });
      const frac = d.count / d.total;
      if (frac === 1) { ts.box = 4; ts.due = now + 2 * 24 * 3600 * 1000; ts.lastRating = "mock-full"; }
      else if (frac >= 0.6) { ts.box = Math.max(ts.box || 0, 2); ts.due = now + 12 * 3600 * 1000; ts.lastRating = "mock-partial"; }
      else { ts.box = Math.min(ts.box || 0, 1); ts.due = now + 30 * 60 * 1000; ts.lastRating = "mock-weak"; }
      ts.reps = (ts.reps || 0) + 1; ts.seen = (ts.seen || 0) + 1; ts.last = now;
    }
    for (const p of result.problemDetails) {
      const s = state.problems[p.typeId] || (state.problems[p.typeId] = { attempts: 0, full: 0, fieldCorrect: 0, fieldTotal: 0, last: null });
      s.attempts += 1; s.full += p.correctCount === p.totalFields ? 1 : 0; s.fieldCorrect += p.correctCount; s.fieldTotal += p.totalFields; s.last = now;
    }
    for (const d of result.theoryDetails) {
      const c = THEORY_BY_ID[d.id];
      if (d.count < d.total) {
        const missed = c.points.filter((p, i) => !d.checks[i]);
        addMistake({ kind: "theory", refId: d.id, section: c.section, title: c.title, prompt: c.title, yourAnswer: `${d.count}/${d.total} key points recalled`, correctAnswer: missed.join(" · "), explain: c.hook });
      } else {
        state.mistakes.forEach(m => { if (!m.resolved && m.kind === "theory" && m.refId === d.id) { m.resolved = true; m.resolvedAt = now; } });
      }
    }
    for (const p of result.problemDetails) {
      if (p.correctCount < p.totalFields) {
        const wrong = p.fields.filter(f => !f.correct).map(f => `${f.label}: you wrote ${f.userDisplay}, correct ${f.expectedDisplay}`);
        addMistake({ kind: "problem", refId: p.typeId, section: PROBLEM_BY_ID[p.typeId].section, title: p.title, prompt: p.prompt, yourAnswer: wrong.join(" · "), correctAnswer: `${p.answerSummary} (${p.correctCount}/${p.totalFields} fields · ${p.score.toFixed(2)}/7.5)`, explain: p.hint });
      } else {
        state.mistakes.forEach(m => { if (!m.resolved && m.kind === "problem" && m.refId === p.typeId) { m.resolved = true; m.resolvedAt = now; } });
      }
    }
    for (const m of result.mcqDetails) {
      const s = state.mcq[m.id] || (state.mcq[m.id] = { attempts: 0, correct: 0, last: null });
      s.attempts += 1; if (m.correct) s.correct += 1; s.last = now;
      if (!m.correct) {
        addMistake({ kind: "mcq", refId: m.id, section: m.category, title: `MCQ · ${m.category} · ${m.topic}`, prompt: m.q, yourAnswer: m.selected == null ? "No answer" : m.options[m.selected], correctAnswer: m.options[m.answer], explain: m.explain });
      } else {
        state.mistakes.forEach(x => { if (!x.resolved && x.kind === "mcq" && x.refId === m.id) { x.resolved = true; x.resolvedAt = now; } });
      }
    }
    state.mocks.push(result); if (state.mocks.length > 40) state.mocks.shift();
    state.lastResultId = result.id; state.exam = null; save(); renderApp({ scroll: true });
    toast("Mock saved. Your readiness and mistake journal are updated.");
  }
  function discardExam() {
    openModal({
      title: "Discard this mock?", body: "<p>Your answers and the timer will be lost. Nothing is saved to your mock history.</p>", confirmText: "Discard mock", danger: true, onConfirm: () => { state.exam = null; state.lastResultId = null; save(); closeModal(); renderApp({ scroll: true }); toast("Mock discarded."); }
    });
  }

  /* ───────────────────────── exam views ───────────────────────── */
  function renderExamStart() {
    const ms = mockSummary();
    return `
      <div class="page-head">
        <div><h1>Take a mock exam</h1><p>40 points · 60 minutes · 2 theory, 2 problems, 5 MCQs.</p></div>
      </div>
      <div class="exam-start-grid">
        <article class="card exam-option">
          <div class="eo-top"><span class="badge warm">Unlimited</span><span class="muted small">Fresh every time</span></div>
          <h2>Random mock</h2>
          <p>New theory topics, new problem numbers and five MCQs. Full solutions after you submit.</p>
          <label class="switch-line"><input type="checkbox" id="timer-toggle" ${state.ui.timerOn ? "checked" : ""}><span class="switch"></span><span>60-minute timer</span></label>
          <button class="btn primary big full" data-action="exam-start" data-kind="random">Start random mock</button>
        </article>
        <article class="card exam-option">
          <div class="eo-top"><span class="badge ink">Baseline</span><span class="muted small">Card №0</span></div>
          <h2>Examination Card №0</h2>
          <p>The exact paper blueprint: two fixed theory questions, two problems and five MCQs.</p>
          <div class="note-box"><b>Q3 typo fixed:</b> C = 10 µF gives 707 rad/s (D).</div>
          <label class="switch-line"><input type="checkbox" id="timer-toggle" ${state.ui.timerOn ? "checked" : ""}><span class="switch"></span><span>60-minute timer</span></label>
          <button class="btn ink big full" data-action="exam-start" data-kind="card0">Start Card №0</button>
        </article>
      </div>
      <div class="card callout-row">
        <div class="callout-icon">${icon("target")}</div>
        <div><b>Target: 32+ / 40 (80%)</b><p>Take 3 timed mocks before exam day. Your score updates Progress automatically.</p></div>
      </div>`;
  }
  function renderExamRunner(exam) {
    const auto = computeAuto(exam);
    const ansCount = auto.problemDetails.reduce((a, d) => a + d.fields.filter(f => f.userDisplay !== "No answer").length, 0) + auto.mcqDetails.filter(m => m.selected != null).length;
    const totalFields = auto.problemDetails.reduce((a, d) => a + d.fields.length, 0) + auto.mcqDetails.length;
    const theoryHtml = exam.theoryIds.map((id, idx) => {
      const t = THEORY_BY_ID[id];
      const note = exam.answers.theoryNotes[id] || "";
      return `<article class="card exam-theory-card">
        <div class="eq-head"><span class="q-number">Theory ${idx + 1}</span><span class="points-tag">10 points</span></div>
        <h3>${t.title}</h3>
        <p class="muted small">Write the answer on paper: one idea + 4 key points. Jot keywords here if they will help you self-grade.</p>
        <textarea class="exam-note" data-exam-theory-note="${id}" rows="4" placeholder="Optional: your outline / keywords (not auto-graded)">${esc(note)}</textarea>
      </article>`;
    }).join("");
    const problemsHtml = exam.problemIds.map((typeId, idx) => {
      const type = PROBLEM_BY_ID[typeId], v = exam.variants[typeId];
      const ans = exam.answers.problems[typeId] || [];
      const fields = v.fields.map((f, i) => {
        const raw = ans[i] == null ? "" : ans[i];
        if (f.type === "mc") {
          const opts = f.options.map((o, j) => `<option value="${j}" ${String(raw) === String(j) ? "selected" : ""}>${o}</option>`).join("");
          return `<div class="field-block"><label class="field-label" for="ex-p-${typeId}-${i}">${f.label}</label><div class="select-wrap"><select id="ex-p-${typeId}-${i}" class="answer-select" data-exam-problem="${typeId}" data-field-index="${i}"><option value="">Choose an answer…</option>${opts}</select></div></div>`;
        }
        return `<div class="field-block"><label class="field-label" for="ex-p-${typeId}-${i}">${f.label}</label><div class="input-wrap"><input id="ex-p-${typeId}-${i}" class="answer-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Type a number" data-exam-problem="${typeId}" data-field-index="${i}" value="${esc(raw)}"><span class="unit">${f.unit || ""}</span></div></div>`;
      }).join("");
      return `<article class="card exam-problem-card">
        <div class="eq-head"><span class="q-number">Problem ${idx + 1}</span><span class="points-tag">7.5 points · ${v.fields.length} field${v.fields.length > 1 ? "s" : ""}</span></div>
        <h3>${type.title}</h3>
        <div class="problem-prompt">${v.prompt}</div>
        ${v.diagram ? `<div class="diagram-wrap">${v.diagram}</div>` : ""}
        <div class="exam-fields">${fields}</div>
      </article>`;
    }).join("");
    const mcqHtml = exam.mcqIds.map((id, idx) => {
      const m = MCQ_BY_ID[id], sel = exam.answers.mcqs[id];
      const opts = m.options.map((o, j) => `<label class="mc-option ${String(sel) === String(j) ? "selected" : ""}"><input type="radio" name="ex-mcq-${id}" value="${j}" data-exam-mcq="${id}" ${String(sel) === String(j) ? "checked" : ""}><span><b>${String.fromCharCode(65 + j)}.</b> ${o}</span></label>`).join("");
      return `<article class="card exam-mcq-card" id="mcq-${id}">
        <div class="eq-head"><span class="q-number">MCQ ${idx + 1}</span><span class="points-tag">1 point</span></div>
        <h3>${m.q}</h3>
        <div class="mc-options">${opts}</div>
      </article>`;
    }).join("");
    return `
      <div class="exam-bar">
        <div class="exam-bar-inner">
          <div><span class="badge warm">${icon("timer")} In progress</span><b class="exam-label">${exam.label}</b></div>
          <div class="exam-bar-stats"><span class="exam-timer" id="exam-timer">--:--</span><span class="muted small"><span id="exam-answered-count">${ansCount}</span>/${totalFields} auto-graded blanks filled</span></div>
          <div class="exam-bar-actions"><button class="btn primary" data-action="exam-submit">Submit exam</button><button class="btn ghost small" data-action="exam-discard">Discard</button></div>
        </div>
      </div>
      <div class="exam-wrap">
        <div class="exam-heading"><div class="eyebrow">${exam.kind === "card0" ? "Examination Card №0 · baseline" : "Generated mock · Card №0 blueprint"}</div><h1 class="page-title">${exam.label}</h1><p class="section-sub">Part 1: 2 theory × 10 · Part 2: 2 problems × 7.5 · Part 3: 5 MCQs × 1 · Total 40. No feedback until you submit.</p></div>
        <section class="exam-part"><div class="part-title"><span class="part-num">1</span><div><h2>Theoretical questions</h2><p>20 points · graded by 4 key points after submission</p></div></div>${theoryHtml}</section>
        <section class="exam-part"><div class="part-title"><span class="part-num">2</span><div><h2>Problems</h2><p>15 points · auto-graded, partial credit per field</p></div></div>${problemsHtml}</section>
        <section class="exam-part"><div class="part-title"><span class="part-num">3</span><div><h2>Multiple choice</h2><p>5 points · 1 point each</p></div></div>${mcqHtml}</section>
        <div class="exam-footer"><button class="btn primary big" data-action="exam-submit">Submit exam &amp; see what you missed ${icon("arrow")}</button><span class="muted small">You can still change answers until you confirm.</span></div>
      </div>`;
  }
  function renderExamGrading(exam) {
    const auto = computeAuto(exam);
    const theoryHtml = exam.theoryIds.map((id, ti) => {
      const c = THEORY_BY_ID[id], checks = exam.theoryChecks[id] || new Array(c.points.length).fill(false);
      const note = exam.answers.theoryNotes[id] || "";
      const points = c.points.map((p, pi) => `<label class="keypoint-check"><input type="checkbox" data-grade-point="${ti}:${pi}" ${checks[pi] ? "checked" : ""}><span class="kp-box">${icon("check")}</span><span class="kp-text">${p}</span></label>`).join("");
      return `<article class="card grading-card" data-grade-card="${ti}">
        <div class="eq-head"><span class="q-number">Theory ${ti + 1}</span><span class="points-tag" data-grade-points="${ti}">0 / ${c.points.length} points · 0.0 / 10</span></div>
        <h3>${c.title}</h3>
        ${note ? `<div class="your-notes"><span class="muted small">Your notes</span><p>${esc(note)}</p></div>` : `<div class="your-notes empty"><span class="muted small">No notes recorded — grade from what you wrote on paper.</span></div>`}
        <details class="model-answer" open><summary>Show model answer and key points</summary>${theoryAnswerBlock(c)}</details>
        <div class="grading-box"><h4>${icon("check")} Tick every point you actually included</h4><p class="muted small">Be strict: if you didn't say it or write it, leave it unticked. Each point is worth ${(10 / c.points.length).toFixed(1)} pts.</p><div class="keypoint-list">${points}</div></div>
      </article>`;
    }).join("");
    return `
      <div class="exam-bar submitted">
        <div class="exam-bar-inner"><div><span class="badge green">${icon("check")} Submitted</span><b class="exam-label">${exam.label}</b></div>
          <div class="exam-bar-stats"><span class="muted small">Part 2 + Part 3 auto-graded: <b>${(auto.problemScore + auto.mcqScore).toFixed(2)} / 20</b></span></div>
          <div class="exam-bar-actions"><button class="btn primary" data-action="exam-finalize">Save grade &amp; finalize</button></div></div>
      </div>
      <div class="exam-wrap">
        <div class="exam-heading"><div class="eyebrow">Almost there · one honest step</div><h1 class="page-title">Grade Part 1 against the key points.</h1><p class="section-sub">Your problems and MCQs are already graded below the surface. Tick the key points you actually recalled for each theory question, then finalize to see your score, readiness and mistakes.</p></div>
        <div class="card auto-summary card"><div class="auto-item"><span>${icon("sigma")} Part 2 · Problems</span><b>${auto.problemScore.toFixed(2)} / 15</b></div><div class="auto-item"><span>${icon("check")} Part 3 · MCQs</span><b>${auto.mcqScore.toFixed(2)} / 5</b></div><div class="auto-item"><span>${icon("book")} Part 1 · Theory</span><b id="grade-theory-live">0.00 / 20</b></div><div class="auto-item total"><span>Projected total</span><b id="grade-total-live">${(auto.problemScore + auto.mcqScore).toFixed(2)} / 40</b></div></div>
        <section class="exam-part"><div class="part-title"><span class="part-num">1</span><div><h2>Theory self-grading</h2><p>Check only what you truly recalled — this drives your readiness honestly</p></div></div>${theoryHtml}</section>
        <div class="exam-footer"><button class="btn primary big" data-action="exam-finalize">Save grade &amp; see full report ${icon("arrow")}</button><span class="muted small">Your score is saved to mock history and readiness.</span></div>
      </div>`;
  }
  function scoreBand(pct) {
    if (pct >= 90) return { label: "Outstanding", note: "You are performing at distinction level. Keep this up and the final will feel routine.", cls: "green" };
    if (pct >= 80) return { label: "Exam-ready", note: "You are above the 80% target. Protect this level with timed practice until exam day.", cls: "green" };
    if (pct >= 65) return { label: "Getting close", note: "A solid base with clear gaps. Fix the weak list below, then take another timed mock.", cls: "amber" };
    if (pct >= 50) return { label: "Building", note: "You have the foundations. Drill the weak problem types and recall the low-confidence theory cards.", cls: "amber" };
    return { label: "Needs work", note: "Don't panic — use the review below as your map. Theory recall is the fastest points to gain.", cls: "coral" };
  }
  function renderExamResult(res) {
    const band = scoreBand(res.pct);
    const weakTheory = res.theoryDetails.filter(d => d.count < d.total).sort((a, b) => a.score - b.score);
    const weakProblems = res.problemDetails.filter(p => p.correctCount < p.totalFields).sort((a, b) => a.score - b.score);
    const weakMcqs = res.mcqDetails.filter(m => !m.correct);
    const reviewTheory = res.theoryDetails.map((d, i) => {
      const c = THEORY_BY_ID[d.id];
      const checks = c.points.map((p, pi) => `<li class="${d.checks[pi] ? "got" : "missed"}"><span class="point-num">${d.checks[pi] ? "✓" : "✗"}</span><span>${mathSafeHtml(p)}</span></li>`).join("");
      return `<details class="review-detail"><summary><span><b>Theory ${i + 1}:</b> ${c.title}</span><span class="review-score">${d.count}/${d.total} · ${d.score.toFixed(1)}/10</span></summary>
        <div class="review-body">${d.notes ? `<div class="your-notes"><span class="muted small">Your notes</span><p>${esc(d.notes)}</p></div>` : ""}<div class="formula-panel"><div class="panel-label">Formula</div><div class="formula-display">${mathBlock(c.formulas)}</div></div><div class="mustsay"><h4>Key points you ticked</h4><ol class="points-list">${checks}</ol></div></div></details>`;
    }).join("");
    const reviewProblems = res.problemDetails.map((p, i) => {
      const fields = p.fields.map(f => `<div class="review-field ${f.correct ? "ok" : "bad"}"><span class="rf-icon">${icon(f.correct ? "check" : "x")}</span><div><b>${f.label}</b><span>Your answer: ${esc(f.userDisplay)}${f.correct ? "" : ` · Correct: ${esc(f.expectedDisplay)}`}</span></div></div>`).join("");
      return `<details class="review-detail"><summary><span><b>Problem ${i + 1}:</b> ${p.title}</span><span class="review-score">${p.score.toFixed(2)}/7.5</span></summary>
        <div class="review-body"><div class="problem-prompt">${p.prompt}</div>${p.diagram ? `<div class="diagram-wrap small">${p.diagram}</div>` : ""}<div class="review-fields">${fields}</div><ol class="steps-list">${p.steps.map(s => `<li>${s}</li>`).join("")}</ol><div class="answer-strip"><span>Answer</span><b>${p.answerSummary}</b></div></div></details>`;
    }).join("");
    const reviewMcqs = res.mcqDetails.map((m, i) => {
      const opts = m.options.map((o, j) => `<div class="mc-review-opt ${j === m.answer ? "correct" : ""} ${j === m.selected && j !== m.answer ? "wrong" : ""}"><span>${String.fromCharCode(65 + j)}.</span> ${o}${j === m.answer ? " ✓" : j === m.selected && j !== m.answer ? " ← your choice" : ""}</div>`).join("");
      return `<details class="review-detail"><summary><span><b>MCQ ${i + 1}:</b> ${m.q}</span><span class="review-score ${m.correct ? "ok" : "bad"}">${m.correct ? "1/1" : "0/1"}</span></summary><div class="review-body"><div class="mc-review-opts">${opts}</div><div class="explain-box"><b>Why:</b> ${m.explain}</div></div></details>`;
    }).join("");
    const focus = [];
    if (weakTheory.length) focus.push(`Recall <b>${weakTheory.slice(0, 2).map(d => THEORY_BY_ID[d.id].section + " " + THEORY_BY_ID[d.id].num).join(", ")}</b> — ${weakTheory.length} theory topic${weakTheory.length > 1 ? "s" : ""} lost points.`);
    if (weakProblems.length) focus.push(`Practise <b>${weakProblems.map(p => p.typeId).join(", ")}</b> with new numbers until you get full marks without hints.`);
    if (weakMcqs.length) focus.push(`Read the explanations for <b>${weakMcqs.length} missed MCQ${weakMcqs.length > 1 ? "s" : ""}</b>; they are the cheapest points on the paper.`);
    if (!focus.length) focus.push("No weak spots in this mock. Take another random mock to test different topics and fresh numbers.");
    return `
      <div class="exam-wrap result-wrap">
        <div class="exam-bar submitted"><div class="exam-bar-inner"><div><span class="badge green">${icon("check")} Mock saved</span><b class="exam-label">${res.label}</b></div><div class="exam-bar-actions"><button class="btn ghost" data-action="exam-back-start">Mock hub</button><button class="btn primary" data-action="exam-new">${icon("shuffle")} Take another mock</button></div></div></div>
        <div class="result-hero card">
          <div class="score-ring ${band.cls}" style="--pct:${Math.round(res.pct)}"><div class="score-ring-in"><b>${res.total.toFixed(1)}</b><span>out of 40</span></div></div>
          <div class="result-copy">
            <div class="eyebrow">${new Date(res.submittedAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })} · ${fmtTime(res.durationSec)} used${res.timeLimitSec ? " of 60:00" : " (untimed)"}</div>
            <h1>${band.label} · ${Math.round(res.pct)}%</h1>
            <p>${band.note}</p>
            <div class="result-bars">
              <div class="rb-row"><span>Theory</span><div class="bar"><span class="col2" style="width:${res.theoryScore / 20 * 100}%"></span></div><b>${res.theoryScore.toFixed(1)} / 20</b></div>
              <div class="rb-row"><span>Problems</span><div class="bar"><span style="width:${res.problemScore / 15 * 100}%"></span></div><b>${res.problemScore.toFixed(2)} / 15</b></div>
              <div class="rb-row"><span>MCQs</span><div class="bar"><span class="col3" style="width:${res.mcqScore / 5 * 100}%"></span></div><b>${res.mcqScore.toFixed(0)} / 5</b></div>
            </div>
          </div>
          <div class="result-target">
            <span class="muted small">Target check</span>
            <div class="target-pill ${res.pct >= 80 ? "ok" : "no"}">${res.pct >= 80 ? "✓ Above 80% target" : "Below 80% target"}</div>
            <div class="target-pill ${res.pct >= 50 ? "ok" : "no"}">${res.pct >= 50 ? "✓ Above 50%" : "Below 50%"}</div>
            <p class="muted small">Aim for 32+/40. Many universities set the pass mark near 50%, but 80% is your safe zone.</p>
          </div>
        </div>
        <div class="result-focus card"><div class="callout-icon">${icon("target")}</div><div><b>Your next 20 minutes — priority fixes</b><ul>${focus.map(f => `<li>${f}</li>`).join("")}</ul><div class="focus-actions">
          ${weakTheory.length ? `<button class="btn ghost small" data-action="practice-theory" data-id="${weakTheory[0].id}">${icon("bolt")} Recall ${THEORY_BY_ID[weakTheory[0].id].section} ${THEORY_BY_ID[weakTheory[0].id].num}</button>` : ""}
          ${weakProblems.length ? `<button class="btn ghost small" data-action="suggestion-problem" data-ref="${weakProblems[0].typeId}">${icon("shuffle")} Practise ${weakProblems[0].typeId}</button>` : ""}
          <button class="btn ghost small" data-action="goto-progress">${icon("chart")} Open progress &amp; mistakes</button>
        </div></div></div>
        <section class="exam-part"><div class="part-title"><span class="part-num">1</span><div><h2>Theory review</h2><p>10 points each · ticks show what you recalled</p></div></div><div class="review-list">${reviewTheory}</div></section>
        <section class="exam-part"><div class="part-title"><span class="part-num">2</span><div><h2>Problem solutions</h2><p>7.5 points each · full worked steps for every variant</p></div></div><div class="review-list">${reviewProblems}</div></section>
        <section class="exam-part"><div class="part-title"><span class="part-num">3</span><div><h2>MCQ explanations</h2><p>1 point each</p></div></div><div class="review-list">${reviewMcqs}</div></section>
        <div class="exam-footer two"><button class="btn primary big" data-action="exam-new">${icon("shuffle")} Take another mock</button><button class="btn ghost big" data-action="exam-back-start">Back to mock hub</button></div>
      </div>`;
  }
  function renderExamView() {
    if (state.exam) return state.exam.submitted ? renderExamGrading(state.exam) : renderExamRunner(state.exam);
    const res = state.lastResultId ? state.mocks.find(m => m.id === state.lastResultId) : null;
    if (res) return renderExamResult(res);
    return renderExamStart();
  }

  /* ───────────────────────── test ───────────────────────── */
  let testSession = null;
  function dollarMath(str) {
    return String(str == null ? "" : str).replace(/\$([^$]+)\$/g, "\\($1\\)");
  }
  function testTopicLabel(topic) {
    if (!topic) return "General";
    if (topic === "mid") return "Midterm";
    const sec = topic[0] === "e" ? "Electricity" : "Magnetism";
    return `${sec} ${parseInt(topic.slice(1), 10)}`;
  }
  function startTest(key) {
    let qs;
    if (key === "midterm") qs = TEST_QUESTIONS.filter(q => q.set === "midterm");
    else if (key === "actual") qs = TEST_QUESTIONS.filter(q => q.set === "actual");
    else if (key === "guru") qs = TEST_QUESTIONS.filter(q => q.set === "guru");
    else if (key === "card0") qs = TEST_QUESTIONS.filter(q => q.card0);
    else if (key === "topic") qs = TEST_QUESTIONS.filter(q => q.set === "topic" || q.set === "classmate");
    else if (key === "quick") qs = window.PHYS.shuffle(TEST_QUESTIONS).slice(0, 20);
    else qs = TEST_QUESTIONS.slice();
    qs = qs.map(q => {
      let options = q.options.slice(), answer = q.answer;
      if (q.shuffle) { const correct = options[answer]; options = window.PHYS.shuffle(options); answer = options.indexOf(correct); }
      return { ...q, options, answer };
    });
    testSession = { key, label: TEST_LABELS[key] || "Quiz", questions: qs, index: 0, answers: new Array(qs.length).fill(null), finished: false };
    renderApp({ scroll: true });
  }
  function answerTest(idx) {
    const s = testSession; if (!s || s.finished) return;
    if (s.answers[s.index] !== null) return;
    if (idx < 0 || idx >= s.questions[s.index].options.length) return;
    s.answers[s.index] = idx; save(); renderApp();
  }
  function advanceTest() {
    const s = testSession; if (!s || s.finished) return;
    if (s.answers[s.index] === null) return;
    if (s.index < s.questions.length - 1) { s.index += 1; renderApp({ scroll: true }); return; }
    const score = s.answers.reduce((a, v, i) => a + (v === s.questions[i].answer ? 1 : 0), 0);
    s.finished = true; s.score = score;
    state.testLog = Array.isArray(state.testLog) ? state.testLog : [];
    state.testLog.push({ set: s.key, label: s.label, score, total: s.questions.length, at: Date.now() });
    if (state.testLog.length > 20) state.testLog.shift();
    save(); renderApp({ scroll: true });
  }
  function renderTestHome() {
    const last = state.testLog && state.testLog.length ? state.testLog[state.testLog.length - 1] : null;
    const counts = {
      midterm: TEST_QUESTIONS.filter(q => q.set === "midterm").length,
      actual: TEST_QUESTIONS.filter(q => q.set === "actual").length,
      guru: TEST_QUESTIONS.filter(q => q.set === "guru").length,
      card0: TEST_QUESTIONS.filter(q => q.card0).length,
      quick: 20,
      topic: TEST_QUESTIONS.filter(q => q.set === "topic" || q.set === "classmate").length
    };
    return `
      <div class="page-head">
        <div><h1>Test yourself</h1><p>One question at a time. Answer, read why, then next.</p></div>
        <a class="source-link" href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">${icon("external")} Source question site</a>
      </div>
      <div class="card pick-card test-start-main">
        <div class="panel-label">Start here · Variant 0</div>
        <div class="pick-copy"><span class="badge blue">${counts.midterm} questions · variant 0</span><h2>Midterm Quiz</h2><p>The 11 variant-0 midterm MCQs with a fast-way tip for each. Q5 and Q11 typo warnings included.</p></div>
        <button class="btn primary big" data-action="test-start" data-set="midterm">Start quiz ${icon("arrow")}</button>
      </div>
      <div class="card pick-card test-start-actual">
        <div class="panel-label">Your real midterm</div>
        <div class="pick-copy"><span class="badge coral">${counts.actual} questions · actual midterm</span><h2>Actual Midterm Quiz</h2><p>The 7 MCQs from your actual midterm (Q3–Q9) with the original options and full worked solutions. Both midterm quizzes stay here.</p></div>
        <button class="btn primary big" data-action="test-start" data-set="actual">Start actual midterm ${icon("arrow")}</button>
      </div>
      <div class="test-set-grid">
        <button class="test-set-card" data-action="test-start" data-set="card0"><b>Card №0 Quiz</b><span>${counts.card0} questions · final-exam style</span></button>
        <button class="test-set-card" data-action="test-start" data-set="guru"><b>Gurumuda Practice</b><span>${counts.guru} questions · similar capacitor networks from gurumuda.net</span></button>
        <button class="test-set-card" data-action="test-start" data-set="quick"><b>Mixed Quiz</b><span>${counts.quick} random questions from all sets</span></button>
        <button class="test-set-card" data-action="test-start" data-set="topic"><b>Topic Quiz</b><span>${counts.topic} questions · 5 per topic</span></button>
      </div>
      <p class="source-note">Final-exam questions are adapted from <a href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">physics-final-site.pages.dev ${icon("external")}</a>; similar practice capacitor problems come from <a href="https://gurumuda.net/physics/electric-charge-stored-in-capacitor-problems-and-solutions.htm" target="_blank" rel="noopener noreferrer">gurumuda.net ${icon("external")}</a>.</p>
      ${last ? `<p class="test-last">Last quiz: <b>${last.score} / ${last.total}</b> · ${esc(last.label)}</p>` : ""}`;
  }
  function renderTestPlayer() {
    const s = testSession, q = s.questions[s.index], given = s.answers[s.index], answered = given !== null;
    const correctCount = s.answers.reduce((a, v, i) => a + (v !== null && v === s.questions[i].answer ? 1 : 0), 0);
    const total = s.questions.length;
    const isMid = q.set === "midterm" || q.set === "actual";
    return `
      <div class="test-top">
        <button class="back-link" data-action="test-exit">← Tests</button>
        <span class="test-progress-text">Question <b>${s.index + 1}</b> / ${total} · ${correctCount} correct</span>
      </div>
      <div class="bar test-bar"><span style="width:${s.index / total * 100}%"></span></div>
      <article class="card test-card">
        <div class="test-meta"><span class="badge ${isMid ? "coral" : "blue"}">${s.label}</span><span class="muted small">${testTopicLabel(q.topic)}</span></div>
        <h2 class="test-question">${dollarMath(q.q)}</h2>
        <div class="test-options">
          ${q.options.map((o, j) => {
            let cls = "";
            if (answered) cls = j === q.answer ? "correct" : (j === given ? "wrong" : "dim");
            return `<button class="test-option ${cls}" data-action="test-answer" data-index="${j}" ${answered ? "disabled" : ""}><span class="opt-letter">${String.fromCharCode(65 + j)}</span><span>${dollarMath(o)}</span></button>`;
          }).join("")}
        </div>
        ${answered ? `
          <div class="test-explain ${given === q.answer ? "ok" : "bad"}">
            <div class="te-head"><span class="fb-icon">${icon(given === q.answer ? "check" : "x")}</span><b>${given === q.answer ? "Correct" : `Not quite — correct answer is ${String.fromCharCode(65 + q.answer)}`}</b></div>
            <p><b>Why:</b> ${dollarMath(q.why)}</p>
            <p><b>Fast way:</b> ${q.tip}</p>
          </div>
          <div class="test-actions"><button class="btn primary big" data-action="test-next">${s.index === total - 1 ? "See result" : "Next question"} ${icon("arrow")}</button></div>` : ""}
      </article>`;
  }
  function renderTestResult() {
    const s = testSession, total = s.questions.length, score = s.score || 0, pct = total ? score / total * 100 : 0;
    const ringCls = pct >= 80 ? "green" : pct >= 60 ? "amber" : "coral";
    const msg = pct >= 80 ? "Strong. Keep this speed." : pct >= 60 ? "Good base. Review the misses below." : "Review the misses below, then retry.";
    return `
      <button class="back-link" data-action="test-exit">← All tests</button>
      <div class="card test-result-hero">
        <div class="score-ring ${ringCls}" style="--pct:${Math.round(pct)}"><div class="score-ring-in"><b>${score}</b><span>out of ${total}</span></div></div>
        <div><span class="eyebrow">${s.label} · ${Math.round(pct)}%</span><h1>${score} / ${total}</h1><p>${msg}</p>
          <div class="next-row"><button class="btn primary" data-action="test-start" data-set="${s.key}">Retry this test</button><button class="btn ghost" data-action="test-exit">Choose another test</button></div>
        </div>
      </div>
      <h2 class="test-review-title">Review</h2>
      <div class="test-review-list">
        ${s.questions.map((q, i) => {
          const g = s.answers[i], ok = g === q.answer;
          return `<details class="card test-review-card" ${ok ? "" : "open"}>
            <summary><span><b>Q${i + 1}.</b> ${dollarMath(q.q)}</span><span class="review-score ${ok ? "ok" : "bad"}">${ok ? "✓" : "✗"}</span></summary>
            <div class="review-body">
              <div class="test-review-answer"><b>Correct:</b> ${String.fromCharCode(65 + q.answer)}. ${dollarMath(q.options[q.answer])}</div>
              ${g !== null && !ok ? `<div class="test-review-answer wrong"><b>You chose:</b> ${String.fromCharCode(65 + g)}. ${dollarMath(q.options[g])}</div>` : ""}
              <p><b>Why:</b> ${dollarMath(q.why)}</p>
              <p><b>Fast way:</b> ${q.tip}</p>
            </div>
          </details>`;
        }).join("")}
      </div>`;
  }
  function renderTestView() {
    if (!testSession) return renderTestHome();
    return testSession.finished ? renderTestResult() : renderTestPlayer();
  }

  /* ───────────────────────── progress ───────────────────────── */
  function suggestionHtml(s) {
    const attrs = s.action === "practice-theory" ? `data-id="${s.ref}"` : s.action === "suggestion-problem" ? `data-ref="${s.ref}"` : "";
    return `<div class="next-item">
      <div><span class="next-kicker">${s.kicker}</span><b>${s.title}</b><p>${s.text}</p></div>
      <button class="btn primary small" data-action="${s.action}" ${attrs}>${s.cta}</button>
    </div>`;
  }
  function renderProgressView() {
    const info = readinessInfo(), ps = info.ps, ms = info.ms;
    const weakTheory = THEORY.map((t, i) => ({ t, i, box: theoryBox(t.id) })).filter(x => x.box < 4).sort((a, b) => a.box - b.box || a.i - b.i).slice(0, 4);
    const weakProblems = PROBLEMS.map(p => {
      const s = state.problems[p.id], att = (s && s.attempts) || 0, full = (s && s.full) || 0;
      return { p, att, acc: att ? full / att : null, cls: problemStatus(p.id).cls };
    }).filter(x => x.att === 0 || x.acc < 0.7).slice(0, 4);
    const nextStep = getSuggestions()[0];
    const unresolved = state.mistakes.filter(m => !m.resolved), resolved = state.mistakes.filter(m => m.resolved);
    const mistakesToShow = state.ui.showAllMistakes ? unresolved : unresolved.slice(0, 2);
    const gateNames = { theory: "Theory ≥ 90%", problems: "Problems ≥ 80%", mocks: "3 mocks ≥ 80%", mistakes: "≤ 2 mistakes" };
    const mistakesHtml = mistakesToShow.length ? mistakesToShow.map(m => {
      const kindLabel = m.kind === "problem" ? "Problem" : m.kind === "theory" ? "Theory" : "MCQ";
      const practiceLabel = m.kind === "problem" ? "Retry similar" : m.kind === "theory" ? "Recall card" : "Review explanation";
      return `<article class="mistake-card">
        <div class="mc-head"><span class="badge ${m.kind === "problem" ? "warm" : m.kind === "theory" ? "coral" : "blue"}">${kindLabel}</span><span class="muted small push">${timeAgo(m.at)}</span></div>
        <h4>${m.title}</h4>
        <div class="mistake-prompt">${m.prompt}</div>
        <div class="mistake-compare"><div class="you"><span>You</span><p>${esc(m.yourAnswer)}</p></div><div class="right"><span>Correct</span><p>${esc(m.correctAnswer)}</p></div></div>
        <div class="mistake-explain"><b>Fix:</b> ${m.explain}</div>
        <div class="mc-actions"><button class="btn ghost small" data-action="mistake-practice" data-id="${m.id}">${practiceLabel}</button><button class="btn text small" data-action="mistake-resolve" data-id="${m.id}">Mark reviewed</button></div>
      </article>`;
    }).join("") : `<div class="empty-box"><b>No unresolved mistakes.</b><span>Wrong answers from practice and mocks appear here.</span></div>`;
    const mockRows = state.mocks.slice().reverse().map(m => `<tr>
      <td><b>${m.label}</b><span class="muted small block">${new Date(m.submittedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · ${fmtTime(m.durationSec)}</span></td>
      <td>${m.theoryScore.toFixed(1)}/20</td><td>${m.problemScore.toFixed(2)}/15</td><td>${m.mcqScore}/5</td>
      <td><b>${m.total.toFixed(1)}/40</b></td><td><span class="score-pill ${m.pct >= 80 ? "ok" : m.pct >= 60 ? "mid" : "low"}">${Math.round(m.pct)}%</span></td>
      <td><button class="btn ghost tiny" data-action="exam-review" data-id="${m.id}" ${state.exam ? "disabled" : ""}>Review</button></td></tr>`).join("");
    return `
      <div class="page-head">
        <div><h1>Your progress</h1><p>Aim for 80%+ on three mocks and clear your weak spots.</p></div>
      </div>
      <div class="card readiness-hero">
        <div class="score-ring ${info.all ? "green" : info.overall >= 60 ? "amber" : "coral"}" style="--pct:${Math.round(info.overall)}"><div class="score-ring-in"><b>${Math.round(info.overall)}</b><span>/ 100</span></div></div>
        <div class="rh-copy"><span class="badge ${info.all ? "green" : "ink"}">${info.all ? "Exam-ready" : info.label}</span><h2>${info.all ? "You are ready." : info.label}</h2>
          <p>${info.all ? "Keep doing timed mocks to stay sharp." : `Projected exam score: <b>${info.predicted.toFixed(1)} / 40</b>.`}</p>
          <div class="rh-stats"><div><span>Theory</span><b>${Math.round(info.theory)}%</b></div><div><span>Problems</span><b>${Math.round(info.problem)}%</b></div><div><span>Mocks</span><b>${Math.round(info.mock)}%</b></div><div><span>Mistakes</span><b>${info.unresolved}</b></div></div>
          <div class="gate-chips">${info.gates.map(g => `<span class="gate-chip ${g.ok ? "ok" : "no"}" title="${g.label} · ${g.detail}">${icon(g.ok ? "check" : "x")}${gateNames[g.key]}</span>`).join("")}</div>
        </div>
      </div>
      <div class="card next-card"><h3>Next step</h3>${suggestionHtml(nextStep)}</div>
      <div class="two-col-progress">
        <div class="card list-card"><div class="lc-head"><h3>Weak theory</h3><button class="btn ghost small" data-action="practice-theory" data-id="${weakTheory[0] ? weakTheory[0].t.id : "E1"}">Start recall</button></div>
          ${weakTheory.length ? `<div class="weak-list">${weakTheory.map(x => `<div class="weak-row"><span class="status-dot ${theoryStatusClass(x.box)}"></span><div><b>${x.t.section === "Electricity" ? "E" : "M"}${x.t.num} · ${theoryStatusLabel(x.box)}</b><span>${esc(x.t.title)}</span></div><button class="btn text tiny" data-action="practice-theory" data-id="${x.t.id}">Recall</button></div>`).join("")}</div>` : `<div class="empty-box"><b>All 33 cards mastered.</b></div>`}
        </div>
        <div class="card list-card"><div class="lc-head"><h3>Problems to practise</h3><span class="muted small">${ps.solved} of 29 solved</span></div>
          ${weakProblems.length ? `<div class="weak-list">${weakProblems.map(x => `<div class="weak-row"><span class="status-dot ${x.cls}"></span><div><b>${x.p.id} · ${x.p.title}</b><span>${x.att ? `${Math.round(x.acc * 100)}% full-correct over ${x.att} attempt${x.att > 1 ? "s" : ""}` : "Not attempted yet"}</span></div><button class="btn text tiny" data-action="suggestion-problem" data-ref="${x.p.id}">Practise</button></div>`).join("")}</div>` : `<div class="empty-box"><b>Every type is solid.</b></div>`}
        </div>
      </div>
      <div class="card list-card mistakes-section"><div class="lc-head"><h3>Mistakes <span class="count-pill">${unresolved.length} open</span></h3>${resolved.length ? `<span class="muted small">${resolved.length} resolved</span>` : ""}</div>
        <div class="mistakes-grid">${mistakesHtml}</div>
        ${unresolved.length > 2 ? `<div class="center"><button class="btn ghost small" data-action="toggle-mistakes">${state.ui.showAllMistakes ? "Show fewer" : `Show all ${unresolved.length}`}</button></div>` : ""}
      </div>
      ${state.mocks.length ? `<details class="card history-card"><summary><b>Mock history</b><span>${state.mocks.length} saved</span></summary><div class="table-wrap"><table class="history-table"><thead><tr><th>Mock</th><th>Theory</th><th>Problems</th><th>MCQs</th><th>Total</th><th>Score</th><th></th></tr></thead><tbody>${mockRows}</tbody></table></div></details>` : `<div class="card callout-row"><div class="callout-icon">${icon("target")}</div><div><b>No mock yet</b><p>Start with Card №0 to get a real readiness score.</p><div class="empty-actions"><button class="btn primary small" data-action="goto-exam">Start a mock</button></div></div></div>`}
      <div class="data-card"><span>Saved in this browser.</span><div class="data-actions"><button class="btn ghost small" data-action="export-data">Export</button><button class="btn ghost small" data-action="import-data">Import</button><input type="file" id="import-file" accept="application/json,.json" hidden><button class="btn text small danger-text" data-action="reset-data">Reset</button></div></div>`;
  }

  /* ───────────────────────── header / shell ───────────────────────── */
  function updateChrome(route) {
    $$(".navlink").forEach(a => {
      const r = a.dataset.route; const active = r === route;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const info = readinessInfo();
    const pill = $("#readiness-pill");
    if (pill) {
      pill.innerHTML = `<span class="pill-dot ${info.all ? "ok" : ""}"></span><span class="pill-copy"><small>Progress</small><b>${Math.round(info.overall)}%</b></span>`;
      pill.classList.toggle("active", route === "progress");
    }
    const banner = $("#global-banner");
    if (banner) {
      let html = "";
      if (!storageOk) html += `<div class="banner warn">${icon("alert")} This browser is blocking local storage — progress will not persist after refresh.</div>`;
      if (state.exam && route !== "exam") {
        html += `<div class="banner exam"><span>${icon("timer")} <b>${state.exam.label}</b> is in progress${state.exam.submitted ? " (waiting for theory grading)" : " — the timer is still running"}.</span><button class="btn ink tiny" data-action="resume-exam">Resume mock ${icon("arrow")}</button></div>`;
      }
      banner.innerHTML = html;
    }
  }
  function renderMath(root = document) {
    if (typeof window.renderMathInElement !== "function") return;
    const targets = root && root.nodeType === 1 ? [root] : [document.getElementById("app"), document.getElementById("modal-root")];
    targets.forEach(el => {
      if (!el) return;
      try {
        window.renderMathInElement(el, {
          delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
          throwOnError: false,
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"]
        });
      } catch (e) { /* if math fails, readable TeX remains */ }
    });
  }
  function renderApp(opts = {}) {
    if (ttsState.speaking) stopSpeech();
    const raw = location.hash.replace("#", "");
    const route = ["theory", "problems", "test", "exam", "progress", "tickets", "formulas"].includes(raw) ? raw : "theory";
    updateChrome(route);
    let html = "";
    if (route === "theory") html = renderTheoryView();
    else if (route === "problems") html = renderProblemsView();
    else if (route === "test") html = renderTestView();
    else if (route === "exam") html = renderExamView();
    else if (route === "progress") html = renderProgressView();
    else if (route === "tickets") html = renderTicketsView();
    else if (route === "formulas") html = renderFormulasView();
    $("#app").innerHTML = html;
    renderMath($("#app"));
    if (route === "tickets") applyTicketFilters();
    if (route === "formulas") updateFormulasUi();
    if (route === "problems") {
      const target = opts.focusDrill ? $("#drill-input") : $(".drill-actions .btn.primary");
      if (target && !target.disabled && document.activeElement !== target) {
        try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) { /* ignore */ } }
      }
    }
    if (route === "exam") tickTimer();
    if (opts.scroll) window.scrollTo(0, 0);
  }

  /* ───────────────────────── modal ───────────────────────── */
  let modalCallback = null;
  function openModal({ title, body, confirmText = "Confirm", cancelText = "Cancel", onConfirm = null, danger = false }) {
    modalCallback = onConfirm;
    $("#modal-root").innerHTML = `<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h3 id="modal-title">${title}</h3><button class="icon-btn" data-action="modal-close" aria-label="Close">${icon("x")}</button></div><div class="modal-body">${body}</div><div class="modal-actions"><button class="btn ghost" data-action="modal-close">${cancelText}</button><button class="btn ${danger ? "danger" : "primary"}" data-action="modal-confirm">${confirmText}</button></div></div></div>`;
    renderMath($("#modal-root"));
    document.body.classList.add("modal-open");
  }
  function closeModal() {
    modalCallback = null; $("#modal-root").innerHTML = ""; document.body.classList.remove("modal-open");
  }

  /* ───────────────────────── exam live helpers ───────────────────────── */
  function updateAnsweredCount() {
    const exam = state.exam, el = $("#exam-answered-count");
    if (!exam || !el) return;
    let count = 0, total = 0;
    for (const typeId of exam.problemIds) {
      const v = exam.variants[typeId], ans = exam.answers.problems[typeId] || [];
      v.fields.forEach((f, i) => { total++; const raw = ans[i]; if (raw != null && String(raw).trim() !== "") count++; });
    }
    for (const id of exam.mcqIds) { total++; const raw = exam.answers.mcqs[id]; if (raw != null && raw !== "") count++; }
    el.textContent = count;
  }
  function updateGradingLive() {
    const exam = state.exam; if (!exam || !exam.submitted) return;
    let theorySum = 0;
    exam.theoryIds.forEach((id, ti) => {
      const c = THEORY_BY_ID[id];
      const checks = Array.isArray(exam.theoryChecks[id]) ? exam.theoryChecks[id] : [];
      const count = checks.filter(Boolean).length, total = c.points.length, score = 10 * count / total; theorySum += score;
      const tag = $(`[data-grade-points="${ti}"]`);
      if (tag) tag.textContent = `${count} / ${total} points · ${score.toFixed(1)} / 10`;
    });
    const auto = computeAuto(exam);
    const tl = $("#grade-theory-live"), tt = $("#grade-total-live");
    if (tl) tl.textContent = `${theorySum.toFixed(2)} / 20`;
    if (tt) tt.textContent = `${(theorySum + auto.problemScore + auto.mcqScore).toFixed(2)} / 40`;
  }
  function tickTimer() {
    const exam = state.exam; if (!exam) return;
    const els = $$("#exam-timer"); if (!els.length) return;
    const now = Date.now();
    if (exam.submitted) { els.forEach(el => el.textContent = "Submitted"); return; }
    if (exam.timeLimitSec > 0) {
      const rem = Math.max(0, Math.ceil((exam.startedAt + exam.timeLimitSec * 1000 - now) / 1000));
      els.forEach(el => { el.textContent = fmtTime(rem); el.classList.toggle("danger", rem <= 300); });
      if (rem <= 0) { submitExam(true); }
    } else {
      const elapsed = Math.floor((now - exam.startedAt) / 1000);
      els.forEach(el => el.textContent = fmtTime(elapsed) + " elapsed");
    }
  }
  setInterval(() => {
    const exam = state.exam;
    if (!exam) return;
    const els = $$("#exam-timer");
    if (els.length && !exam.submitted) tickTimer();
  }, 1000);

  /* ───────────────────────── actions ───────────────────────── */
  function selectMistakePractice(id) {
    const m = state.mistakes.find(x => x.id === id); if (!m) return;
    if (m.kind === "problem") {
      selectProblem(m.refId, "drill");
    } else if (m.kind === "theory") {
      startTheoryWith(m.refId);
    } else {
      openModal({ title: "Review the MCQ fix", body: `<div class="modal-rich"><p><b>${m.prompt}</b></p><div class="mc-review-opts"><div class="mc-review-opt correct">${m.correctAnswer}</div><div class="mc-review-opt wrong">Your answer: ${esc(m.yourAnswer)}</div></div><div class="explain-box"><b>Why:</b> ${m.explain}</div><p class="muted small">Once you can explain why the correct option is right, mark this mistake as reviewed in the journal.</p></div>`, confirmText: "Got it", cancelText: "Close", onConfirm: () => closeModal() });
    }
  }
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `physics2-final-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Backup downloaded.");
  }
  function importDataFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object" || !parsed.ui) throw new Error("Not a Final Lab backup");
        const base = blankState();
        state = { ...base, ...parsed, testLog: normalizeTestLog(parsed.testLog), ui: { ...base.ui, ...(parsed.ui || {}) } };
        save(); closeModal(); renderApp({ scroll: true }); toast("Backup imported — progress restored.");
      } catch (e) { toast("That file is not a valid Final Lab backup."); }
    };
    reader.readAsText(file);
  }

  document.addEventListener("click", e => {
    if (e.target.classList && e.target.classList.contains("modal-backdrop")) { closeModal(); return; }
    const el = e.target.closest("[data-action]"); if (!el) return;
    const action = el.dataset.action;
    if (el.disabled) return;
    switch (action) {
      case "modal-close": closeModal(); break;
      case "modal-confirm": { const cb = modalCallback; modalCallback = null; if (cb) cb(); closeModal(); break; }
      case "theory-mode": {
        const mode = ["recall", "quiz", "browse"].includes(el.dataset.mode) ? el.dataset.mode : "browse";
        state.ui.theoryMode = mode; ensureTheorySession();
        if (mode === "recall") { theorySession.phase = "study"; const cq = theorySession.queue; if (cq && cq[0]) resetTheoryTest(cq[0]); }
        if (mode === "quiz") ensureTheoryQuiz();
        save(); renderApp({ scroll: true }); break;
      }
      case "theory-next-answer": {
        const i = THEORY.findIndex(x => x.id === el.dataset.id);
        const next = THEORY[(i + 1) % THEORY.length];
        if (next) { state.ui.selectedTheory = next.id; save(); renderApp({ scroll: true }); }
        break;
      }
      case "theory-start-test": { const q = theorySession.queue, id = q && q[0]; if (!id) break; resetTheoryTest(id); theorySession.phase = "test"; renderApp({ scroll: true }); break; }
      case "theory-point-reveal": {
        const q = theorySession.queue, id = q && q[0]; if (!id) break;
        const { revealed } = theoryPointState(id), pi = Number(el.dataset.point);
        if (pi >= 0 && pi < revealed.length) { revealed[pi] = true; renderApp(); }
        break;
      }
      case "theory-point-mark": {
        const q = theorySession.queue, id = q && q[0]; if (!id) break;
        const { marks } = theoryPointState(id), pi = Number(el.dataset.point), mark = el.dataset.mark === "missed" ? "missed" : "knew";
        if (pi >= 0 && pi < marks.length) {
          marks[pi] = marks[pi] === mark ? null : mark;
          renderApp();
        }
        break;
      }
      case "theory-reveal-all": {
        const q = theorySession.queue, id = q && q[0]; if (!id) break;
        theorySession.revealed[id] = new Array(THEORY_BY_ID[id].points.length).fill(true);
        renderApp();
        break;
      }
      case "theory-skip": { const q = theorySession.queue; if (q && q.length > 1) { q.push(q.shift()); resetTheoryTest(q[0]); } theorySession.phase = "study"; renderApp({ scroll: true }); break; }
      case "listen": listenClick(el); break;
      case "voice-settings": openVoiceSettings(); break;
      case "voice-rate-preset": syncVoiceRateUi(el.dataset.rate); break;
      case "voice-test": {
        const cfg = readVoiceForm();
        if (cfg.provider === "elevenlabs" && !cfg.elevenKey) { toast("Add your ElevenLabs API key first, or switch to the browser voice."); break; }
        speakText("Electric potential is the electric potential energy per unit charge. One volt equals one joule per coulomb.", el, cfg);
        break;
      }
      case "theory-rate": rateCurrentTheory(el.dataset.rating); break;
      case "theory-rate-id": rateCurrentTheory(el.dataset.rating, el.dataset.id); break;
      case "theory-restart": ensureTheorySession(true); renderApp({ scroll: true }); break;
      case "theory-select": state.ui.selectedTheory = el.dataset.id; save(); renderApp(); break;
      case "write-recall-clear": {
        const id = el.dataset.id;
        if (id && state.notes && Object.prototype.hasOwnProperty.call(state.notes, id)) { delete state.notes[id]; save(); }
        const ta = $("#write-recall-input");
        if (ta) { ta.value = ""; try { ta.focus(); } catch (e) { /* ignore */ } }
        const cnt = $("#write-recall-count"); if (cnt) cnt.textContent = "0 words";
        el.hidden = true;
        break;
      }
      case "theory-filter": state.ui.theoryFilter = el.dataset.filter; save(); renderApp(); break;
      case "ticket-filter": ticketsUi.section = ["Electricity", "Magnetism"].includes(el.dataset.section) ? el.dataset.section : "All"; renderApp(); break;
      case "tickets-expand": {
        const visible = $$(".ticket-card").filter(c => !c.hidden);
        const open = visible.some(c => !c.open);
        visible.forEach(c => { c.open = open; });
        applyTicketFilters();
        break;
      }
      case "formula-filter": formulasUi.section = ["Electricity", "Magnetism"].includes(el.dataset.section) ? el.dataset.section : "All"; renderApp(); break;
      case "formula-toggle": {
        const id = el.dataset.id; if (!id) break;
        if (formulasUi.revealed.has(id)) formulasUi.revealed.delete(id); else formulasUi.revealed.add(id);
        const on = formulasUi.revealed.has(id), ru = theoryLang() === "ru";
        el.classList.toggle("revealed", on);
        el.setAttribute("aria-pressed", on ? "true" : "false");
        const st = el.querySelector(".formula-state");
        if (st) st.textContent = on ? (ru ? "Формула открыта" : "Revealed") : (ru ? "Показать формулу" : "Tap to reveal");
        updateFormulasUi();
        break;
      }
      case "formulas-hide-all": {
        const cards = $$(".formula-card"); if (!cards.length) break;
        const anyShown = cards.some(c => formulasUi.revealed.has(c.dataset.id));
        cards.forEach(c => { if (anyShown) formulasUi.revealed.delete(c.dataset.id); else formulasUi.revealed.add(c.dataset.id); });
        renderApp();
        break;
      }
      case "theory-lang": {
        const lang = el.dataset.lang === "ru" ? "ru" : "en";
        if (state.ui.theoryLang === lang) break;
        state.ui.theoryLang = lang; save(); renderApp();
        break;
      }
      case "practice-theory": startTheoryWith(el.dataset.id); break;
      case "practice-quiz": {
        const id = THEORY_BY_ID[el.dataset.id] ? el.dataset.id : (THEORY_BY_ID[state.ui.selectedTheory] ? state.ui.selectedTheory : THEORY[0].id);
        state.ui.theoryMode = "quiz"; state.ui.selectedTheory = id; theoryQuiz = null; ensureTheoryQuiz(); save();
        if (location.hash === "#theory" || !location.hash) renderApp({ scroll: true }); else navigate("#theory");
        break;
      }
      case "quiz-answer": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        const q = quiz.questions[quiz.index], ans = quiz.answers[quiz.index];
        if (!q || !ans || ans.done || (q.kind !== "term" && q.kind !== "formula")) break;
        const choice = Number(el.dataset.choice);
        if (!(choice >= 0 && choice < q.options.length)) break;
        ans.choice = choice; ans.done = true; ans.correct = choice === q.correctIndex;
        renderApp(); break;
      }
      case "quiz-type-check": quizCheckTyped(); break;
      case "quiz-pick-toggle": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        const q = quiz.questions[quiz.index], ans = quiz.answers[quiz.index];
        if (!q || q.kind !== "pick" || !ans || ans.done) break;
        const idx = Number(el.dataset.index);
        if (!(idx >= 0 && idx < q.options.length)) break;
        if (!Array.isArray(ans.picked)) ans.picked = [];
        const at = ans.picked.indexOf(idx);
        if (at >= 0) ans.picked.splice(at, 1); else ans.picked.push(idx);
        renderApp(); break;
      }
      case "quiz-pick-check": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        const q = quiz.questions[quiz.index], ans = quiz.answers[quiz.index];
        if (!q || q.kind !== "pick" || !ans || ans.done) break;
        const picked = Array.isArray(ans.picked) ? ans.picked.slice() : [];
        const correctSet = q.options.map((o, i) => o.correct ? i : -1).filter(i => i >= 0);
        ans.picked = picked; ans.done = true;
        ans.correct = picked.length === correctSet.length && correctSet.every(i => picked.includes(i));
        renderApp(); break;
      }
      case "quiz-next": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        const ans = quiz.answers[quiz.index];
        if (!ans || !ans.done || quiz.index >= quiz.questions.length) break;
        quiz.index = Math.min(quiz.questions.length, quiz.index + 1);
        renderApp({ scroll: true }); break;
      }
      case "quiz-retry": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        theoryQuiz = buildTheoryQuiz(quiz.id, quiz.lang, (quiz.attempt || 0) + 1);
        renderApp({ scroll: true }); break;
      }
      case "quiz-restart": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        theoryQuiz = buildTheoryQuiz(quiz.id, quiz.lang, quiz.attempt || 0);
        renderApp({ scroll: true }); break;
      }
      case "quiz-next-topic": {
        const quiz = ensureTheoryQuiz(); if (!quiz) break;
        const i = THEORY.findIndex(x => x.id === quiz.id);
        const next = THEORY[(i + 1) % THEORY.length];
        state.ui.selectedTheory = next.id; theoryQuiz = null; ensureTheoryQuiz(); save();
        renderApp({ scroll: true }); break;
      }
      case "quiz-recall": {
        const quiz = ensureTheoryQuiz();
        const id = el.dataset.id || (quiz && quiz.id);
        if (THEORY_BY_ID[id]) startTheoryWith(id);
        break;
      }
      case "quiz-open-answers": {
        const quiz = ensureTheoryQuiz();
        const id = el.dataset.id || (quiz && quiz.id);
        if (!THEORY_BY_ID[id]) break;
        state.ui.theoryMode = "browse"; state.ui.selectedTheory = id; save();
        renderApp({ scroll: true }); break;
      }
      case "problem-select": { const id = el.dataset.id; if (!PROBLEM_BY_ID[id]) break; state.ui.problemView = "detail"; state.ui.problemId = id; state.ui.problemTab = "learn"; drill = null; save(); renderApp({ scroll: true }); break; }
      case "problem-next": { const id = nextProblemId(el.dataset.id || state.ui.problemId); state.ui.problemView = "detail"; state.ui.problemId = id; state.ui.problemTab = "learn"; drill = null; save(); renderApp({ scroll: true }); break; }
      case "problems-back": state.ui.problemView = "list"; save(); renderApp({ scroll: true }); break;
      case "problem-tab": { const tab = el.dataset.tab; state.ui.problemTab = tab; if (tab === "drill" && (!drill || drill.typeId !== state.ui.problemId || drill.mode !== "typical")) ensureDrill(state.ui.problemId, true, "typical"); save(); renderApp({ focusDrill: true }); break; }
      case "drill-mode": {
        const mode = el.dataset.mode === "random" ? "random" : "typical";
        if (drill && drill.mode === mode && !drill.finished) break;
        ensureDrill(state.ui.problemId, true, mode);
        renderApp({ scroll: true, focusDrill: true });
        break;
      }
      case "drill-new": { const id = state.ui.problemId; state.ui.problemTab = "drill"; ensureDrill(id, true, "random"); renderApp({ scroll: true, focusDrill: true }); break; }
      case "drill-check": checkDrill(); break;
      case "drill-hint": if (drill) { drill.showHint = !drill.showHint; renderApp({ focusDrill: drill.state === "input" }); } break;
      case "drill-retry-step": retryDrillStep(); break;
      case "drill-reveal-step": revealDrillStep(); break;
      case "drill-next-step": advanceDrillStep(); break;
      case "drill-retry": retryDrillSame(); break;
      case "suggestion-problem": { const id = el.dataset.ref; if (!PROBLEM_BY_ID[id]) break; state.ui.problemView = "detail"; state.ui.problemId = id; state.ui.problemTab = "drill"; ensureDrill(id, true, "typical"); save(); navigate("#problems"); break; }
      case "goto-problems": navigate("#problems"); break;
      case "goto-exam": navigate("#exam"); break;
      case "goto-progress": navigate("#progress"); break;
      case "test-start": startTest(el.dataset.set); break;
      case "test-answer": answerTest(Number(el.dataset.index)); break;
      case "test-next": advanceTest(); break;
      case "test-exit": testSession = null; renderApp({ scroll: true }); break;
      case "resume-exam": navigate("#exam"); break;
      case "exam-start": startExam(el.dataset.kind); break;
      case "exam-submit": requestSubmit(); break;
      case "exam-discard": discardExam(); break;
      case "exam-finalize": finalizeExam(); break;
      case "exam-new": { state.lastResultId = null; save(); renderApp({ scroll: true }); break; }
      case "exam-back-start": { state.lastResultId = null; save(); renderApp({ scroll: true }); break; }
      case "exam-review": { if (state.exam) { toast("Finish or discard the active mock first."); break; } state.lastResultId = el.dataset.id; save(); renderApp({ scroll: true }); break; }
      case "mistake-practice": selectMistakePractice(el.dataset.id); break;
      case "mistake-resolve": { const m = state.mistakes.find(x => x.id === el.dataset.id); if (m) { m.resolved = true; m.resolvedAt = Date.now(); save(); renderApp(); toast("Mistake marked reviewed."); } break; }
      case "toggle-mistakes": state.ui.showAllMistakes = !state.ui.showAllMistakes; save(); renderApp(); break;
      case "export-data": exportData(); break;
      case "import-data": { const inp = $("#import-file"); if (inp) inp.click(); break; }
      case "reset-data": openModal({ title: "Reset all progress?", body: "<p>This permanently deletes your theory mastery, written recall notes, problem attempts, mock history and mistake journal from this browser. Export a backup first if you want to keep it.</p>", confirmText: "Delete everything", danger: true, onConfirm: () => { state = blankState(); drill = null; theorySession.queue = null; theorySession.phase = "study"; theorySession.revealed = {}; theorySession.marks = {}; stopSpeech(); save(); closeModal(); navigate("#theory"); renderApp({ scroll: true }); toast("Progress reset."); } }); break;
      default: break;
    }
  });

  document.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "ticket-search") { ticketsUi.query = t.value; applyTicketFilters(); return; }
    if (t.id === "write-recall-input") {
      const id = t.dataset.id || state.ui.selectedTheory;
      if (!state.notes || typeof state.notes !== "object") state.notes = {};
      const val = t.value;
      if (val.trim()) state.notes[id] = val; else delete state.notes[id];
      save();
      const n = writeWordCount(val), cnt = $("#write-recall-count");
      if (cnt) cnt.textContent = `${n} word${n === 1 ? "" : "s"}`;
      const clr = $('[data-action="write-recall-clear"]'); if (clr) clr.hidden = !val;
      return;
    }
    if (t.id === "drill-input") {
      if (drill && !drill.finished && drill.state === "input") drill.value = t.value;
      return;
    }
    if (t.id === "quiz-type-input") {
      if (theoryQuiz) { const a = theoryQuiz.answers[theoryQuiz.index]; if (a && !a.done) a.value = t.value; }
      return;
    }
    if (t.id === "voice-rate") { syncVoiceRateUi(t.value); return; }
    if (t.matches("[data-exam-theory-note]")) {
      const exam = state.exam; if (!exam) return; exam.answers.theoryNotes[t.dataset.examTheoryNote] = t.value; save(); return;
    }
    if (t.matches("[data-exam-problem]")) {
      const exam = state.exam; if (!exam) return; const typeId = t.dataset.examProblem, idx = Number(t.dataset.fieldIndex);
      if (!exam.answers.problems[typeId]) exam.answers.problems[typeId] = [];
      exam.answers.problems[typeId][idx] = t.value; save(); updateAnsweredCount(); return;
    }
  });
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "problem-picker") { if (t.value) selectProblem(t.value, "learn"); return; }
    if (t.id === "quiz-topic") {
      const id = t.value; if (!THEORY_BY_ID[id]) return;
      state.ui.selectedTheory = id; theoryQuiz = null; ensureTheoryQuiz(); save(); renderApp({ scroll: true }); return;
    }
    if (t.id === "timer-toggle") { state.ui.timerOn = t.checked; save(); $$("#timer-toggle").forEach(cb => cb.checked = t.checked); return; }
    if (t.id === "voice-provider") {
      const isEl = t.value === "elevenlabs";
      const ef = $("#eleven-fields"), bf = $("#browser-voice-field");
      if (ef) ef.classList.toggle("hidden", !isEl);
      if (bf) bf.classList.toggle("hidden", isEl);
      return;
    }
    if (t.matches("[data-drill-choice]")) {
      if (!drill || drill.finished) return;
      drill.value = t.value;
      const box = t.closest(".mc-options");
      if (box) $$(".mc-option", box).forEach(l => { const inp = $("input", l); l.classList.toggle("selected", !!(inp && inp.checked)); });
      return;
    }
    if (t.matches("[data-grade-point]")) {
      const exam = state.exam; if (!exam) return; const [ti, pi] = t.dataset.gradePoint.split(":").map(Number); const id = exam.theoryIds[ti], c = THEORY_BY_ID[id];
      if (!Array.isArray(exam.theoryChecks[id])) exam.theoryChecks[id] = new Array(c.points.length).fill(false);
      exam.theoryChecks[id][pi] = t.checked; save(); updateGradingLive(); return;
    }
    if (t.matches("[data-exam-problem]")) {
      const exam = state.exam; if (!exam) return; const typeId = t.dataset.examProblem, idx = Number(t.dataset.fieldIndex);
      if (!exam.answers.problems[typeId]) exam.answers.problems[typeId] = [];
      exam.answers.problems[typeId][idx] = t.value; save(); updateAnsweredCount(); return;
    }
    if (t.matches("[data-exam-mcq]")) {
      const exam = state.exam; if (!exam) return; exam.answers.mcqs[t.dataset.examMcq] = Number(t.value); save(); updateAnsweredCount();
      const card = t.closest(".exam-mcq-card"); if (card) { $$(".mc-option", card).forEach(l => l.classList.toggle("selected", $("input", l) && $("input", l).checked)); } return;
    }
    if (t.id === "import-file") { const f = t.files && t.files[0]; t.value = ""; if (f) importDataFile(f); return; }
  });

  document.addEventListener("toggle", e => {
    if (e.target && e.target.classList && e.target.classList.contains("ticket-card") && location.hash.replace("#", "") === "tickets") {
      const exp = $('[data-action="tickets-expand"]');
      const visible = $$(".ticket-card").filter(c => !c.hidden);
      if (exp) exp.textContent = visible.length && visible.every(c => c.open) ? "Collapse all" : "Expand all";
    }
  }, true);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (ttsState.speaking) { stopSpeech(); return; } if ($("#modal-root").innerHTML) closeModal(); return; }
    if (e.target && e.target.id === "drill-input" && e.key === "Enter") {
      e.preventDefault();
      if (!drill || drill.finished) return;
      if (drill.state === "input") checkDrill();
      else if (drill.state === "wrong") retryDrillStep();
      else if (drill.state === "correct" || drill.state === "revealed") advanceDrillStep();
      return;
    }
    if (e.target && e.target.id === "quiz-type-input" && e.key === "Enter") { e.preventDefault(); quizCheckTyped(); return; }
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    const route = location.hash.replace("#", "") || "theory";
    if (route === "test" && testSession && !testSession.finished) {
      const q = testSession.questions[testSession.index], given = testSession.answers[testSession.index];
      if (given === null && /^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) { e.preventDefault(); answerTest(idx); }
      } else if (given !== null && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault(); advanceTest();
      }
    }
    if (route === "theory" && state.ui.theoryMode === "recall" && theorySession.queue && theorySession.queue.length) {
      const id = theorySession.queue[0];
      if (theorySession.phase !== "test") {
        if (e.code === "Space") { e.preventDefault(); resetTheoryTest(id); theorySession.phase = "test"; renderApp({ scroll: true }); }
      } else {
        const { revealed } = theoryPointState(id), allRevealed = revealed.every(Boolean);
        if (!allRevealed && (e.key === " " || e.key === "Enter")) {
          e.preventDefault();
          const next = revealed.indexOf(false);
          if (next >= 0) { revealed[next] = true; renderApp(); }
        } else if (allRevealed && ["1", "2", "3", "4"].includes(e.key)) {
          e.preventDefault(); const map = { "1": "again", "2": "hard", "3": "good", "4": "mastered" }; rateCurrentTheory(map[e.key]);
        }
      }
    }
  });

  window.addEventListener("hashchange", () => {
    if (!["theory", "problems", "test", "exam", "progress", "tickets", "formulas"].includes(location.hash.replace("#", ""))) location.hash = "theory";
    renderApp({ scroll: true });
  });

  renderApp();
})();
