(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};
  var KEY = "linux_guide_state_v1";
  var DEF = { completed: [], tasks: {}, quizScores: {}, lastLesson: 1, theme: null, challenges: [] };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return Object.assign({}, DEF, { completed: [], tasks: {}, quizScores: {}, challenges: [] });
      var p = JSON.parse(raw);
      return {
        completed: Array.isArray(p.completed) ? p.completed : [],
        tasks: p.tasks && typeof p.tasks === "object" ? p.tasks : {},
        quizScores: p.quizScores && typeof p.quizScores === "object" ? p.quizScores : {},
        lastLesson: typeof p.lastLesson === "number" ? p.lastLesson : 1,
        theme: p.theme === "dark" || p.theme === "light" ? p.theme : null,
        challenges: Array.isArray(p.challenges) ? p.challenges : []
      };
    } catch (e) {
      return Object.assign({}, DEF, { completed: [], tasks: {}, quizScores: {}, challenges: [] });
    }
  }
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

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
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
})();
