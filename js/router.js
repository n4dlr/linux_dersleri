(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};
  function parse() {
    var h = (location.hash || "#home").replace(/^#/, "");
    if (!h || h === "home") return { view: "home" };
    if (h === "arayis") return { view: "ref" };
    if (h === "terminal") return { view: "terminal" };
    if (h === "aletler") return { view: "tools" };
    if (h === "irelileyis") return { view: "progress" };
    var m = h.match(/^ders-(\d+)$/);
    if (m) return { view: "lesson", id: Number(m[1]) };
    return { view: "home" };
  }
  LG.router = { parse: parse };
})();
