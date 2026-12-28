/* Interactive Linux Tools: chmod Calculator & Command Anatomy Explorer */
(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};

  function mountChmodCalc(host, onCopy) {
    host.textContent = "";
    var state = { owner: [true, true, true], group: [true, false, true], other: [true, false, true] };
    var roles = [["owner", "Sahib (Owner)"], ["group", "Qrup (Group)"], ["other", "Digərləri (Other)"]];
    var perms = [["Oxu (4)", 4, "r"], ["Yaz (2)", 2, "w"], ["İcra (1)", 1, "x"]];

    var card = document.createElement("div"); card.className = "card stack";
    var h = document.createElement("h3"); h.textContent = "İnteraktiv chmod İcazə Kalkulyatoru";
    var p = document.createElement("p"); p.className = "small muted"; p.textContent = "Düymələrə toxunaraq r (4), w (2), x (1) icazələrini seç — oktal və simvolik kod canlı yenilənəcək.";
    card.appendChild(h); card.appendChild(p);

    var tbl = document.createElement("table"); tbl.className = "chmod-grid";
    var thead = document.createElement("thead"); var hr = document.createElement("tr");
    ["Qrup", "Read (4)", "Write (2)", "Exec (1)"].forEach(function (t) { var th = document.createElement("th"); th.textContent = t; hr.appendChild(th); });
    thead.appendChild(hr); tbl.appendChild(thead);
    var tb = document.createElement("tbody"); tbl.appendChild(tb);
    card.appendChild(tbl);

    var outBar = document.createElement("div"); outBar.className = "row-wrap"; outBar.style.justifyContent = "space-between";
    var resBadge = document.createElement("div"); resBadge.className = "row-wrap";
    var octEl = document.createElement("span"); octEl.className = "badge badge--primary mono";
    var symEl = document.createElement("span"); symEl.className = "badge badge--accent mono";
    resBadge.appendChild(octEl); resBadge.appendChild(symEl);
    var copyBtn = document.createElement("button"); copyBtn.type = "button"; copyBtn.className = "btn btn--primary btn--sm";
    outBar.appendChild(resBadge); outBar.appendChild(copyBtn);
    card.appendChild(outBar);

    var presets = document.createElement("div"); presets.className = "row-wrap";
    [
      ["644 (adi fayl)", { owner: [true, true, false], group: [true, false, false], other: [true, false, false] }],
      ["755 (skript/qovluq)", { owner: [true, true, true], group: [true, false, true], other: [true, false, true] }],
      ["600 (SSH / .env)", { owner: [true, true, false], group: [false, false, false], other: [false, false, false] }]
    ].forEach(function (pr) {
      var b = document.createElement("button"); b.type = "button"; b.className = "btn btn--secondary btn--sm"; b.textContent = pr[0];
      b.addEventListener("click", function () { state = JSON.parse(JSON.stringify(pr[1])); render(); });
      presets.appendChild(b);
    });
    card.appendChild(presets);

    function calc() {
      var oct = "", sym = "";
      roles.forEach(function (r) {
        var bits = state[r[0]], sum = 0;
        perms.forEach(function (pm, i) { if (bits[i]) { sum += pm[1]; sym += pm[2]; } else sym += "-"; });
        oct += String(sum);
      });
      return { oct: oct, sym: sym };
    }

    function render() {
      tb.textContent = "";
      roles.forEach(function (r) {
        var tr = document.createElement("tr");
        var td0 = document.createElement("td"); td0.textContent = r[1]; tr.appendChild(td0);
        perms.forEach(function (pm, idx) {
          var td = document.createElement("td");
          var b = document.createElement("button"); b.type = "button";
          b.className = "chmod-btn" + (state[r[0]][idx] ? " is-on" : "");
          b.textContent = pm[2];
          b.setAttribute("aria-pressed", String(state[r[0]][idx]));
          b.setAttribute("aria-label", r[1] + " " + pm[0]);
          b.addEventListener("click", function () { state[r[0]][idx] = !state[r[0]][idx]; render(); });
          td.appendChild(b); tr.appendChild(td);
        });
        tb.appendChild(tr);
      });
      var c = calc();
      octEl.textContent = "Oktal: " + c.oct;
      symEl.textContent = "Simvolik: -" + c.sym;
      var cmd = "chmod " + c.oct + " fayl.sh";
      copyBtn.textContent = "Kopyala: " + cmd;
      copyBtn.onclick = function () { if (onCopy) onCopy(cmd, copyBtn); };
    }

    render();
    host.appendChild(card);
  }

  function mountAnatomy(host) {
    host.textContent = "";
    var parts = [
      { tok: "sudo", desc: "Tək bu komandanı administrator (root) hüququ ilə icra edir." },
      { tok: "grep", desc: "Mətn axtarış proqramı — faylda sətirləri filtr edir." },
      { tok: "-in", desc: "Birləşdirilmiş flag-lar: -i (böyük/kiçik hərf fərqi yoxdur) və -n (sətir nömrəsi)." },
      { tok: "\"error\"", desc: "Axtardığımız nümunə mətn (boşluq varsa dırnaqda yazılır)." },
      { tok: "/var/log/syslog", desc: "Axtarış aparılan faylın mütləq (/) yolu." }
    ];
    var card = document.createElement("div"); card.className = "card stack";
    var h = document.createElement("h3"); h.textContent = "Komanda Anatomiyası (toxun və öyrən)";
    var bar = document.createElement("div"); bar.className = "row-wrap";
    var info = document.createElement("div"); info.className = "callout callout--tip";
    var infoText = document.createElement("p"); infoText.className = "callout__body";
    info.appendChild(infoText);
    var active = 0;

    function render() {
      bar.textContent = "";
      parts.forEach(function (pt, idx) {
        var b = document.createElement("button"); b.type = "button";
        b.className = "anatomy-chip" + (idx === active ? " is-active" : "");
        b.textContent = pt.tok;
        b.addEventListener("click", function () { active = idx; render(); });
        bar.appendChild(b);
      });
      infoText.textContent = parts[active].tok + " → " + parts[active].desc;
    }

    card.appendChild(h); card.appendChild(bar); card.appendChild(info);
    render();
    host.appendChild(card);
  }

  LG.tools = { mountChmodCalc: mountChmodCalc, mountAnatomy: mountAnatomy };
})();
