(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};
  function search(q) {
    var query = (q || "").trim().toLowerCase();
    var lessons = (LG.lessons || []).filter(function (l) {
      if (!query) return false;
      return (l.title + " " + l.syntax + " " + (l.sectionTitle || "")).toLowerCase().indexOf(query) !== -1;
    }).slice(0, 6);
    var refs = (LG.refs || []).filter(function (r) {
      if (!query) return true;
      return (r.name + " " + r.desc + " " + r.syntax).toLowerCase().indexOf(query) !== -1;
    }).slice(0, query ? 10 : 8);
    return { lessons: lessons, refs: refs };
  }
  LG.search = { query: search };
})();
