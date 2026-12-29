(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};
  var KEY = "linux_guide_state_v1";
  var SCHEMA_VERSION = 2;
  var DEF = { version: SCHEMA_VERSION, completed: [], tasks: {}, quizScores: {}, lastLesson: 1, theme: null, challenges: [] };
  var memState = null;

  function isSafeKey(k) { return k !== "__proto__" && k !== "constructor" && k !== "prototype"; }
  function sanitizeMap(obj) {
    var out = {};
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    Object.keys(obj).forEach(function (k) { if (isSafeKey(k)) out[k] = obj[k]; });
    return out;
  }
  function sanitizeState(p) {
    if (!p || typeof p !== "object" || Array.isArray(p)) return Object.assign({}, DEF, { completed: [], tasks: {}, quizScores: {}, challenges: [] });
    return {
      version: SCHEMA_VERSION,
      completed: Array.isArray(p.completed) ? p.completed.filter(function (x) { return typeof x === "number"; }) : [],
      tasks: sanitizeMap(p.tasks),
      quizScores: sanitizeMap(p.quizScores),
      lastLesson: typeof p.lastLesson === "number" && p.lastLesson >= 1 ? Math.floor(p.lastLesson) : 1,
      theme: p.theme === "dark" || p.theme === "light" ? p.theme : null,
      challenges: Array.isArray(p.challenges) ? p.challenges.filter(function (x) { return typeof x === "string"; }) : []
    };
  }
  function load() {
    if (memState) return sanitizeState(memState);
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return sanitizeState(null);
      return sanitizeState(JSON.parse(raw));
    } catch (e) {
      return sanitizeState(null);
    }
  }
  function save(st) {
    st.version = SCHEMA_VERSION;
    memState = sanitizeState(st);
    try { localStorage.setItem(KEY, JSON.stringify(memState)); return true; } catch (e) { return false; }
  }

  LG.progress = {
    getState: load,
    setLastLesson: function (id) { var s = load(); s.lastLesson = id; save(s); },
    toggleCompleted: function (id) {
      var s = load(), i = s.completed.indexOf(id);
      if (i === -1) s.completed.push(id); else s.completed.splice(i, 1);
      save(s); return i === -1;
    },
    isCompleted: function (id) { return load().completed.indexOf(id) !== -1; },
    setTaskDone: function (id, done) { var s = load(); s.tasks[id] = !!done; save(s); },
    setQuizScore: function (id, sc, tot) { var s = load(); s.quizScores[id] = { score: sc, total: tot }; save(s); },
    markChallenge: function (cid) { var s = load(); if (s.challenges.indexOf(cid) === -1) { s.challenges.push(cid); save(s); } },
    setTheme: function (t) { var s = load(); s.theme = t; save(s); },
    getTheme: function () { return load().theme; },
    exportData: function () { return JSON.stringify(load(), null, 2); },
    importData: function (jsonStr) {
      try {
        var parsed = JSON.parse(jsonStr);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ok: false, error: "Yanlış JSON strukturu." };
        save(sanitizeState(parsed));
        return { ok: true };
      } catch (e) { return { ok: false, error: "JSON oxuna bilmədi: " + e.message }; }
    },
    reset: function () { memState = sanitizeState(null); try { localStorage.removeItem(KEY); } catch (e) {} }
  };
})();
