(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};
  var mainEl = document.getElementById("main-content");
  var headerEl = document.getElementById("app-header");
  var toastRegion = document.getElementById("toast-region");
  var backdrop = document.getElementById("backdrop");
  var activeOverlay = null, lastFocus = null, lastScrollY = 0;

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? "" : String(attrs[k]));
    });
    if (text != null) n.textContent = String(text);
    return n;
  }
  function svgIcon(id, cls) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", cls || "icon"); s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#" + id); s.appendChild(u); return s;
  }
  function toast(msg, type) {
    var t = el("div", { class: "toast toast--" + (type || "success") }, msg);
    toastRegion.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  }
  function copyText(txt, btn) {
    function ok() {
      toast("Kopyalandı", "success");
      if (btn) {
        btn.classList.add("is-copied"); var prev = btn.textContent; btn.textContent = "Kopyalandı ✓";
        setTimeout(function () { btn.classList.remove("is-copied"); btn.textContent = prev; }, 1400);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(ok).catch(function () { fallbackCopy(txt, ok); });
    } else fallbackCopy(txt, ok);
  }
  function fallbackCopy(txt, ok) {
    var ta = el("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); ok(); } catch (e) { toast("Kopyalama alınmadı", "error"); }
    document.body.removeChild(ta);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var lbl = document.getElementById("theme-label"), ico = document.getElementById("theme-icon");
    if (lbl) lbl.textContent = theme === "dark" ? "İşıqlı" : "Tünd";
    if (ico && ico.firstChild) ico.firstChild.setAttribute("href", theme === "dark" ? "#i-sun" : "#i-moon");
  }
  function initTheme() {
    var saved = LG.progress.getTheme();
    var sys = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    applyTheme(saved || sys);
  }
  function toggleTheme() {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    LG.progress.setTheme(next); applyTheme(next);
  }

  function closeOverlay() {
    if (!activeOverlay) return;
    activeOverlay.classList.remove("is-open"); activeOverlay.hidden = true;
    backdrop.classList.remove("is-open"); backdrop.hidden = true;
    activeOverlay = null;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  function openOverlay(node) {
    if (activeOverlay) closeOverlay();
    lastFocus = document.activeElement;
    activeOverlay = node;
    backdrop.hidden = false; node.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add("is-open"); node.classList.add("is-open"); });
    var focusable = node.querySelector("input, button, a");
    if (focusable) setTimeout(function () { focusable.focus(); }, 60);
  }

  function renderCodeBlock(code, label, danger) {
    var box = el("div", { class: "code-block" });
    var head = el("div", { class: "code-block__head" });
    head.appendChild(el("span", { class: "code-block__lang" }, (danger ? "⚠ TƏHLÜKƏLİ · " : "") + (label || "BASH")));
    var acts = el("div", { class: "row-wrap" });
    var wrapBtn = el("button", { type: "button", class: "btn btn--ghost btn--sm" }, "Sətri bük");
    wrapBtn.addEventListener("click", function () { box.classList.toggle("is-wrapped"); });
    var cBtn = el("button", { type: "button", class: "btn btn--ghost btn--sm" }, "Kopyala");
    cBtn.addEventListener("click", function () { copyText(code, cBtn); });
    acts.appendChild(wrapBtn); acts.appendChild(cBtn);
    head.appendChild(acts);
    var pre = el("pre", { class: "code-block__pre" });
    pre.appendChild(el("code", null, code));
    box.appendChild(head); box.appendChild(pre);
    return box;
  }

  function setActiveNav(route) {
    document.querySelectorAll(".header-nav a, .bottom-nav__item").forEach(function (a) { a.classList.remove("is-active"); });
    if (route.view === "home") {
      var h = document.querySelector(".bottom-nav__item[data-nav='home']"); if (h) h.classList.add("is-active");
    } else if (route.view === "lesson") {
      var a1 = document.querySelector(".header-nav a[href='#ders-1']"); if (a1) a1.classList.add("is-active");
      var b1 = document.querySelector(".bottom-nav__item[data-nav='lesson']"); if (b1) b1.classList.add("is-active");
    } else if (route.view === "terminal") {
      var a2 = document.querySelector(".header-nav a[href='#terminal']"); if (a2) a2.classList.add("is-active");
      var b2 = document.querySelector(".bottom-nav__item[data-nav='terminal']"); if (b2) b2.classList.add("is-active");
    } else if (route.view === "ref" || route.view === "tools" || route.view === "progress") {
      var a3 = document.querySelector(".header-nav a[href='#" + (route.view === "ref" ? "arayis" : (route.view === "tools" ? "aletler" : "irelileyis")) + "']");
      if (a3) a3.classList.add("is-active");
    }
  }

  function renderHome() {
    var st = LG.progress.getState();
    var lessons = LG.lessons || [];
    var doneCount = st.completed.length;
    var pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;
    var nextLesson = lessons.find(function (l) { return l.id === st.lastLesson; }) || lessons[0];

    var hero = el("section", { class: "section-block grid grid--hero" });
    var hLeft = el("div", { class: "stack" });
    hLeft.appendChild(el("span", { class: "badge badge--primary" }, "0-dan Başlayanlar üçün · Tam Oflayn (file://)"));
    hLeft.appendChild(el("h1", null, "Linux Komandaları & İstifadəsi — İnteraktiv Dərslik"));
    hLeft.appendChild(el("p", { class: "muted" }, "Virtual terminal, canlı fayl sistemi ağacı, 5 avtomatik tapşırıq, interaktiv chmod kalkulyatoru və 160 qarışdırılan test ilə sıfırdan Linux öyrən."));
    var cta = el("div", { class: "row-wrap" });
    cta.appendChild(el("a", { href: "#ders-" + nextLesson.id, class: "btn btn--primary" }, doneCount ? ("Davam et: Dərs " + nextLesson.id) : "Öyrənməyə başla →"));
    cta.appendChild(el("a", { href: "#terminal", class: "btn btn--secondary" }, "Virtual Terminalı aç"));
    cta.appendChild(el("a", { href: "#aletler", class: "btn btn--ghost" }, "chmod Kalkulyatoru"));
    hLeft.appendChild(cta);

    var hRight = el("div", { style: "text-align:center;" });
    var img = el("img", { src: "assets/hero-linux.svg", alt: "Linux interaktiv terminal illüstrasiyası", class: "hero-art", style: "max-width:390px;width:100%;" });
    hRight.appendChild(img);
    hero.appendChild(hLeft); hero.appendChild(hRight);
    mainEl.appendChild(hero);

    var stats = el("div", { class: "stat-strip section-block" });
    [
      [String(lessons.length), "Dərs (0 → Pro)"],
      [String(Object.values(LG.quizzes || {}).reduce(function (s, a) { return s + a.length; }, 0)), "Qarışdırılan test"],
      [String((LG.refs || []).length), "Komanda arayışı"],
      [pct + "%", "Sənin irəliləyişin"]
    ].forEach(function (it) {
      var t = el("div", { class: "stat-tile" });
      t.appendChild(el("span", { class: "stat-tile__val" }, it[0]));
      t.appendChild(el("span", { class: "stat-tile__lbl" }, it[1]));
      stats.appendChild(t);
    });
    mainEl.appendChild(stats);

    var anat = el("section", { class: "section-block" });
    if (LG.tools) LG.tools.mountAnatomy(anat);
    mainEl.appendChild(anat);

    var pCard = el("section", { class: "card section-block stack" });
    var pr = el("div", { class: "row-wrap", style: "justify-content:space-between;" });
    pr.appendChild(el("strong", null, "Ümumi irəliləyiş: " + doneCount + " / " + lessons.length + " dərs (" + pct + "%)"));
    pr.appendChild(el("a", { href: "#irelileyis", class: "btn btn--ghost btn--sm" }, "Ətraflı →"));
    var pbar = el("div", { class: "progress-bar" });
    pbar.appendChild(el("div", { class: "progress-bar__fill", style: "width:" + pct + "%;" }));
    pCard.appendChild(pr); pCard.appendChild(pbar);
    mainEl.appendChild(pCard);

    var secHead = el("div", { class: "section-head" });
    secHead.appendChild(el("h2", { style: "margin:0;" }, "Bölmələr və Yol Xəritəsi"));
    secHead.appendChild(el("span", { class: "xs muted" }, (LG.sections || []).length + " bölmə"));
    mainEl.appendChild(secHead);

    var grid = el("div", { class: "grid grid--2 grid--3 grid--4" });
    (LG.sections || []).forEach(function (sec) {
      var secLessons = lessons.filter(function (l) { return l.sectionId === sec.id; });
      var secDone = secLessons.filter(function (l) { return st.completed.indexOf(l.id) !== -1; }).length;
      var spct = secLessons.length ? Math.round((secDone / secLessons.length) * 100) : 0;
      var trk = sec.tag || "Core";
      var card = el("a", { href: "#ders-" + (secLessons[0] ? secLessons[0].id : 1), class: "lesson-card" + (secDone === secLessons.length && secLessons.length ? " is-done" : ""), "data-track": trk, style: "color:inherit;text-decoration:none;" });
      var meta = el("div", { class: "lesson-card__meta" });
      meta.appendChild(el("span", { class: "badge badge--" + trk.toLowerCase() }, trk));
      meta.appendChild(el("span", null, secDone + " / " + secLessons.length + " dərs"));
      card.appendChild(meta);
      card.appendChild(el("h3", { style: "margin:0;" }, sec.title));
      card.appendChild(el("p", { class: "small muted", style: "margin:0;" }, sec.description));
      var pb = el("div", { class: "progress-bar" });
      pb.appendChild(el("div", { class: "progress-bar__fill", style: "width:" + spct + "%;" }));
      card.appendChild(pb);
      grid.appendChild(card);
    });
    mainEl.appendChild(grid);
  }

  function renderLesson(id) {
    var lessons = LG.lessons || [];
    var idx = lessons.findIndex(function (l) { return l.id === id; });
    if (idx === -1) { mainEl.appendChild(el("div", { class: "card" }, "Dərs tapılmadı.")); return; }
    var L = lessons[idx];
    LG.progress.setLastLesson(L.id);

    var shell = el("div", { class: "lesson-shell" });
    var side = el("aside", { class: "lesson-sidebar", "aria-label": "Dərslər menyusu" });
    (LG.sections || []).forEach(function (sec) {
      var det = el("details", { open: sec.id === L.sectionId });
      det.appendChild(el("summary", { class: "lesson-toc__title" }, sec.title));
      var sList = el("div", { class: "stack", style: "gap:2px;margin-bottom:8px;" });
      lessons.filter(function (x) { return x.sectionId === sec.id; }).forEach(function (x) {
        var isDone = LG.progress.isCompleted(x.id);
        var a = el("a", { href: "#ders-" + x.id, class: "lesson-sidebar__link" + (x.id === L.id ? " is-active" : "") });
        a.appendChild(el("span", null, x.id + ". " + x.title));
        if (isDone) a.appendChild(el("span", { style: "color:var(--success);" }, "✓"));
        sList.appendChild(a);
      });
      det.appendChild(sList);
      side.appendChild(det);
    });

    var art = el("article", { class: "lesson-main" });
    var bc = el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" });
    bc.appendChild(el("a", { href: "#home" }, "Ana səhifə"));
    bc.appendChild(el("span", null, "/"));
    bc.appendChild(el("span", null, L.sectionTitle));
    bc.appendChild(el("span", null, "/"));
    bc.appendChild(el("span", null, "Dərs " + L.id));
    art.appendChild(bc);

    var hdr = el("div", { class: "section-block stack" });
    var badges = el("div", { class: "row-wrap" });
    badges.appendChild(el("span", { class: "badge badge--" + (L.track || "core").toLowerCase() }, L.track || "Core"));
    badges.appendChild(el("span", { class: "badge badge--neutral" }, L.difficulty));
    badges.appendChild(el("span", { class: "badge badge--neutral" }, "⏱ " + L.readTime));
    hdr.appendChild(badges);
    hdr.appendChild(el("h1", null, L.id + ". " + L.title));
    var doneBtn = el("button", { type: "button", class: "btn " + (LG.progress.isCompleted(L.id) ? "btn--secondary" : "btn--primary") + " btn--sm", style: "align-self:flex-start;" }, LG.progress.isCompleted(L.id) ? "✓ Tamamlandı" : "Dərsi tamamla");
    doneBtn.addEventListener("click", function () {
      var nowDone = LG.progress.toggleCompleted(L.id);
      doneBtn.textContent = nowDone ? "✓ Tamamlandı" : "Dərsi tamamla";
      doneBtn.className = "btn " + (nowDone ? "btn--secondary" : "btn--primary") + " btn--sm";
      toast(nowDone ? "Dərs tamamlandı kimi qeyd edildi!" : "İşarə götürüldü", "success");
    });
    hdr.appendChild(doneBtn);
    art.appendChild(hdr);

    var sGoals = el("section", { class: "lesson-section", id: "sec-goals" });
    sGoals.appendChild(el("h2", null, "Bu dərsdən sonra nə edə biləcəksən"));
    var ul = el("ul"); (L.goals || []).forEach(function (g) { ul.appendChild(el("li", null, g)); });
    sGoals.appendChild(ul); art.appendChild(sGoals);

    var sExp = el("section", { class: "lesson-section", id: "sec-exp" });
    sExp.appendChild(el("h2", null, "Sadə izah"));
    (L.explanation || []).forEach(function (p) { sExp.appendChild(el("p", null, p)); });
    if (L.analogy) {
      var co = el("div", { class: "callout callout--tip" });
      var cBody = el("div");
      cBody.appendChild(el("div", { class: "callout__title" }, L.analogy.title));
      cBody.appendChild(el("p", { class: "callout__body" }, L.analogy.body));
      co.appendChild(cBody); sExp.appendChild(co);
    }
    if (L.glossary && L.glossary.length) {
      var gl = el("div", { class: "stack", style: "margin-top:16px;" });
      gl.appendChild(el("h3", null, "Yeni terminlər (Sadə lüğət)"));
      L.glossary.forEach(function (g) {
        var gi = el("div", { class: "glossary-item" });
        gi.appendChild(el("strong", null, g.term + ": "));
        gi.appendChild(el("span", { class: "small" }, g.def));
        gl.appendChild(gi);
      });
      sExp.appendChild(gl);
    }
    art.appendChild(sExp);

    var sSyn = el("section", { class: "lesson-section", id: "sec-syntax" });
    sSyn.appendChild(el("h2", null, "Sintaksis və Flag-lar"));
    sSyn.appendChild(renderCodeBlock(L.syntax, "BASH", L.syntax.indexOf("rm -rf") !== -1));
    if (L.flags && L.flags.length) {
      var fw = el("div", { class: "flag-table-wrap", style: "margin-top:16px;" });
      var tbl = el("table", { class: "flag-table" });
      var th = el("thead"); var hr = el("tr");
      ["Flag / Əmr", "Mənası", "Nümunə"].forEach(function (t) { hr.appendChild(el("th", null, t)); });
      th.appendChild(hr); tbl.appendChild(th);
      var tb = el("tbody");
      L.flags.forEach(function (f) {
        var tr = el("tr");
        var td1 = el("td", { "data-label": "Flag / Əmr" }); td1.appendChild(el("code", null, f.flag));
        var td2 = el("td", { "data-label": "Mənası" }, f.desc);
        var td3 = el("td", { "data-label": "Nümunə" }); td3.appendChild(el("code", null, f.example));
        tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3);
        tb.appendChild(tr);
      });
      tbl.appendChild(tb); fw.appendChild(tbl); sSyn.appendChild(fw);
    }
    art.appendChild(sSyn);

    if (L.id === 14 && LG.tools) {
      var sCalc = el("section", { class: "lesson-section", id: "sec-chmod" });
      LG.tools.mountChmodCalc(sCalc, copyText);
      art.appendChild(sCalc);
    }

    var sEx = el("section", { class: "lesson-section", id: "sec-examples" });
    sEx.appendChild(el("h2", null, "Nümunələr"));
    (L.examples || []).forEach(function (ex) {
      var wrap = el("div", { class: "stack", style: "margin-bottom:16px;" });
      wrap.appendChild(el("h3", { style: "margin:0;" }, ex.title));
      wrap.appendChild(renderCodeBlock(ex.code, "BASH", ex.code.indexOf("rm -rf") !== -1));
      if (ex.note) wrap.appendChild(el("p", { class: "small muted", style: "margin:0;" }, ex.note));
      sEx.appendChild(wrap);
    });
    art.appendChild(sEx);

    if (L.mistakes && L.mistakes.length) {
      var sMis = el("section", { class: "lesson-section", id: "sec-mistakes" });
      sMis.appendChild(el("h2", null, "Tez-tez edilən səhvlər"));
      L.mistakes.forEach(function (m) {
        var co2 = el("div", { class: "callout callout--warning", style: "margin-bottom:10px;" });
        var b2 = el("div");
        b2.appendChild(el("div", { class: "callout__title" }, "Səhv: " + m.problem));
        b2.appendChild(el("p", { class: "callout__body" }, "Həll: " + m.solution));
        co2.appendChild(b2); sMis.appendChild(co2);
      });
      art.appendChild(sMis);
    }

    if (L.task) {
      var sTask = el("section", { class: "lesson-section", id: "sec-task" });
      sTask.appendChild(el("h2", null, L.task.title));
      var tc = el("div", { class: "card stack" });
      tc.appendChild(el("p", { style: "margin:0;" }, L.task.prompt));
      tc.appendChild(el("p", { class: "small muted", style: "margin:0;" }, "İpucu: " + L.task.hint));
      var ansBox = el("div", { hidden: true });
      ansBox.appendChild(renderCodeBlock(L.task.answer, "CAVAB"));
      var btnRow = el("div", { class: "row-wrap" });
      var showBtn = el("button", { type: "button", class: "btn btn--secondary btn--sm" }, "Cavabı göstər");
      showBtn.addEventListener("click", function () { ansBox.hidden = !ansBox.hidden; showBtn.textContent = ansBox.hidden ? "Cavabı göstər" : "Cavabı gizlət"; });
      btnRow.appendChild(showBtn);
      btnRow.appendChild(el("a", { href: "#terminal", class: "btn btn--ghost btn--sm" }, "Terminalda sına →"));
      tc.appendChild(btnRow); tc.appendChild(ansBox);
      sTask.appendChild(tc); art.appendChild(sTask);
    }

    var sQuiz = el("section", { class: "lesson-section", id: "sec-quiz" });
    sQuiz.appendChild(el("h2", null, "Mini test (5 sual)"));
    var qHost = el("div");
    sQuiz.appendChild(qHost);
    if (LG.quiz) LG.quiz.mountQuiz(qHost, L.id, (LG.quizzes || {})[L.id] || [], function (sc, tot) {
      toast("Test nəticəsi saxlandı: " + sc + " / " + tot, "success");
    });
    art.appendChild(sQuiz);

    var sSum = el("section", { class: "lesson-section", id: "sec-sum" });
    sSum.appendChild(el("h2", null, "Qısa yekun"));
    var sul = el("ul"); (L.summary || []).forEach(function (s) { sul.appendChild(el("li", null, s)); });
    sSum.appendChild(sul); art.appendChild(sSum);

    var navBot = el("div", { class: "lesson-nav-bottom" });
    if (idx > 0) navBot.appendChild(el("a", { href: "#ders-" + lessons[idx - 1].id, class: "btn btn--secondary" }, "← Əvvəlki: " + lessons[idx - 1].title));
    else navBot.appendChild(el("span"));
    if (idx < lessons.length - 1) navBot.appendChild(el("a", { href: "#ders-" + lessons[idx + 1].id, class: "btn btn--primary" }, "Növbəti: " + lessons[idx + 1].title + " →"));
    art.appendChild(navBot);

    var toc = el("aside", { class: "lesson-toc", "aria-label": "Bu səhifədə" });
    toc.appendChild(el("div", { class: "lesson-toc__title" }, "BU SƏHİFƏDƏ"));
    var tl = el("ul", { class: "lesson-toc__list" });
    [["#sec-goals", "Məqsədlər"], ["#sec-exp", "Sadə izah"], ["#sec-syntax", "Sintaksis & Flag"], ["#sec-examples", "Nümunələr"], ["#sec-mistakes", "Səhvlər"], ["#sec-task", "Tapşırıq"], ["#sec-quiz", "Mini test"]].forEach(function (it) {
      var li = el("li");
      var a = el("a", { href: it[0], class: "lesson-toc__link" }, it[1]);
      a.addEventListener("click", function (e) { e.preventDefault(); var tgt = document.querySelector(it[0]); if (tgt) tgt.scrollIntoView({ behavior: "smooth" }); });
      li.appendChild(a); tl.appendChild(li);
    });
    toc.appendChild(tl);

    shell.appendChild(side); shell.appendChild(art); shell.appendChild(toc);
    mainEl.appendChild(shell);
  }

  function renderRef() {
    mainEl.appendChild(el("h1", null, "Linux Komanda Arayışı (" + (LG.refs || []).length + ")"));
    var sbox = el("div", { class: "search-box section-block" });
    sbox.appendChild(svgIcon("i-search", "icon search-box__icon"));
    var inp = el("input", { type: "search", class: "search-box__input", placeholder: "Komanda axtar (ls, grep, chmod, ss, tar, cron)..." });
    sbox.appendChild(inp); mainEl.appendChild(sbox);

    var cat = "all";
    var chips = el("div", { class: "chip-bar", style: "margin-bottom:16px;" });
    var grid = el("div", { class: "grid grid--2 grid--3" });
    function draw() {
      var q = inp.value.trim().toLowerCase();
      grid.textContent = "";
      (LG.refs || []).filter(function (r) {
        if (cat !== "all" && r.category !== cat) return false;
        if (!q) return true;
        return (r.name + " " + r.desc + " " + r.syntax).toLowerCase().indexOf(q) !== -1;
      }).forEach(function (r) {
        var c = el("div", { class: "card stack", style: "gap:8px;" });
        var top = el("div", { class: "row-wrap", style: "justify-content:space-between;" });
        top.appendChild(el("strong", { class: "mono" }, r.name));
        top.appendChild(el("span", { class: "badge badge--" + (r.category === "core" ? "core" : (r.category === "sys" ? "sys" : "pro")) }, r.category));
        c.appendChild(top);
        c.appendChild(el("p", { class: "small muted", style: "margin:0;" }, r.desc));
        c.appendChild(el("code", { class: "xs" }, r.syntax));
        var foot = el("div", { class: "row-wrap", style: "justify-content:space-between;" });
        foot.appendChild(el("a", { href: "#ders-" + r.lessonId, class: "btn btn--ghost btn--sm" }, "Dərs " + r.lessonId + " →"));
        var cp = el("button", { type: "button", class: "btn btn--secondary btn--sm" }, "Kopyala");
        cp.addEventListener("click", function () { copyText(r.syntax, cp); });
        foot.appendChild(cp);
        c.appendChild(foot);
        grid.appendChild(c);
      });
    }
    [["all", "Hamısı"], ["core", "Əsas (Core)"], ["sys", "Sistem & İcazə"], ["pro", "Pro & Şəbəkə"]].forEach(function (cItem) {
      var b = el("button", { type: "button", class: "chip" + (cat === cItem[0] ? " is-active" : "") }, cItem[1]);
      b.addEventListener("click", function () {
        cat = cItem[0];
        chips.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active"); draw();
      });
      chips.appendChild(b);
    });
    inp.addEventListener("input", draw);
    mainEl.appendChild(chips); mainEl.appendChild(grid);
    draw();
  }

  function renderTerminal() {
    mainEl.appendChild(el("h1", null, "İnteraktiv Linux Terminalı"));
    var host = el("div");
    mainEl.appendChild(host);
    if (LG.terminal) LG.terminal.mountTerminal(host);
  }

  function renderTools() {
    mainEl.appendChild(el("h1", null, "İnteraktiv Linux Alətləri"));
    var stack = el("div", { class: "stack" });
    var h1 = el("div"); if (LG.tools) LG.tools.mountChmodCalc(h1, copyText);
    var h2 = el("div"); if (LG.tools) LG.tools.mountAnatomy(h2);
    stack.appendChild(h1); stack.appendChild(h2);
    mainEl.appendChild(stack);
  }

  function renderProgress() {
    var st = LG.progress.getState();
    var lessons = LG.lessons || [];
    var pct = lessons.length ? Math.round((st.completed.length / lessons.length) * 100) : 0;
    mainEl.appendChild(el("h1", null, "İrəliləyiş və Nəticələr"));
    var card = el("div", { class: "card stack section-block" });
    card.appendChild(el("h2", { style: "margin:0;" }, "Tamamlanmış: " + st.completed.length + " / " + lessons.length + " dərs (" + pct + "%)"));
    var pb = el("div", { class: "progress-bar" });
    pb.appendChild(el("div", { class: "progress-bar__fill", style: "width:" + pct + "%;" }));
    card.appendChild(pb);
    card.appendChild(el("p", { class: "small muted", style: "margin:0;" }, "Terminal tapşırıqları: " + st.challenges.length + " / 10 tamamlandı."));
    var rBtn = el("button", { type: "button", class: "btn btn--danger btn--sm", style: "align-self:flex-start;" }, "Bütün irəliləyişi sıfırla");
    rBtn.addEventListener("click", function () { openOverlay(document.getElementById("reset-modal")); });
    card.appendChild(rBtn);
    mainEl.appendChild(card);

    var grid = el("div", { class: "grid grid--2 grid--3" });
    Object.keys(st.quizScores).forEach(function (lid) {
      var qs = st.quizScores[lid];
      var l = lessons.find(function (x) { return String(x.id) === String(lid); });
      var c = el("a", { href: "#ders-" + lid, class: "card", style: "color:inherit;text-decoration:none;" });
      c.appendChild(el("strong", null, "Dərs " + lid + (l ? ": " + l.title : "")));
      c.appendChild(el("div", { class: "small muted" }, "Test: " + qs.score + " / " + qs.total));
      grid.appendChild(c);
    });
    mainEl.appendChild(grid);
  }

  function buildTocSheet() {
    var box = document.getElementById("toc-sheet-links");
    if (!box) return;
    box.textContent = "";
    [["#home", "Ana səhifə"], ["#terminal", "Virtual Terminal"], ["#aletler", "chmod Kalkulyatoru"], ["#arayis", "Komanda Arayışı (" + (LG.refs || []).length + ")"], ["#irelileyis", "İrəliləyiş"]].forEach(function (it) {
      var a = el("a", { href: it[0], class: "btn btn--secondary btn--block", style: "justify-content:flex-start;" }, it[1]);
      a.addEventListener("click", closeOverlay);
      box.appendChild(a);
    });
    var themeRow = el("button", { type: "button", class: "btn btn--ghost btn--block", style: "justify-content:flex-start;" }, "Temanı dəyiş (Dark/Light)");
    themeRow.addEventListener("click", toggleTheme);
    box.appendChild(themeRow);
    (LG.sections || []).forEach(function (sec) {
      var first = (LG.lessons || []).find(function (l) { return l.sectionId === sec.id; });
      if (!first) return;
      var a = el("a", { href: "#ders-" + first.id, class: "btn btn--ghost btn--block", style: "justify-content:flex-start;" }, sec.title);
      a.addEventListener("click", closeOverlay);
      box.appendChild(a);
    });
  }

  function render() {
    closeOverlay();
    var r = LG.router.parse();
    setActiveNav(r);
    mainEl.textContent = "";
    if (r.view === "home") renderHome();
    else if (r.view === "lesson") renderLesson(r.id);
    else if (r.view === "ref") renderRef();
    else if (r.view === "terminal") renderTerminal();
    else if (r.view === "tools") renderTools();
    else if (r.view === "progress") renderProgress();
    window.scrollTo(0, 0);
  }

  function openSearch() {
    var m = document.getElementById("search-modal");
    var inp = document.getElementById("search-modal-input");
    var res = document.getElementById("search-modal-results");
    function draw() {
      var data = LG.search.query(inp.value);
      res.textContent = "";
      if (data.lessons.length) {
        res.appendChild(el("div", { class: "xs muted", style: "margin:6px 0;" }, "Dərslər"));
        data.lessons.forEach(function (l) {
          var a = el("a", { href: "#ders-" + l.id, class: "btn btn--ghost btn--block", style: "justify-content:flex-start;" }, l.id + ". " + l.title);
          a.addEventListener("click", closeOverlay);
          res.appendChild(a);
        });
      }
      if (data.refs.length) {
        res.appendChild(el("div", { class: "xs muted", style: "margin:8px 0 6px;" }, "Komandalar"));
        data.refs.forEach(function (r) {
          var row = el("div", { class: "row-wrap", style: "justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--border);" });
          var a = el("a", { href: "#ders-" + r.lessonId, class: "btn btn--ghost btn--sm" }, r.name + " — " + r.desc);
          a.addEventListener("click", closeOverlay);
          var cp = el("button", { type: "button", class: "btn btn--secondary btn--sm" }, "Kopyala");
          cp.addEventListener("click", function () { copyText(r.syntax, cp); });
          row.appendChild(a); row.appendChild(cp);
          res.appendChild(row);
        });
      }
      if (!data.lessons.length && !data.refs.length) res.appendChild(el("p", { class: "small muted" }, "Nəticə tapılmadı."));
    }
    inp.oninput = draw;
    draw();
    openOverlay(m);
  }

  document.getElementById("btn-theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("btn-focus-mode").addEventListener("click", function (e) {
    var on = document.body.classList.toggle("is-focus-mode");
    e.currentTarget.setAttribute("aria-pressed", String(on));
  });
  document.getElementById("btn-open-toc-sheet").addEventListener("click", function () { buildTocSheet(); openOverlay(document.getElementById("toc-sheet")); });
  document.getElementById("btn-open-search").addEventListener("click", openSearch);
  document.getElementById("btn-bottom-search").addEventListener("click", openSearch);
  document.querySelectorAll("[data-close-overlay]").forEach(function (b) { b.addEventListener("click", closeOverlay); });
  backdrop.addEventListener("click", closeOverlay);
  document.getElementById("btn-confirm-reset").addEventListener("click", function () {
    LG.progress.reset(); closeOverlay(); toast("İrəliləyiş sıfırlandı", "success"); render();
  });

  var btt = document.getElementById("btn-back-to-top");
  btt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  window.addEventListener("scroll", function () {
    var y = window.scrollY || 0;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var fill = document.getElementById("reading-progress-fill");
    if (fill) fill.style.width = (docH > 0 ? Math.min(100, (y / docH) * 100) : 0) + "%";
    headerEl.classList.toggle("is-scrolled", y > 16);
    if (window.innerWidth < 900) headerEl.classList.toggle("is-hidden", y > lastScrollY && y > 120);
    else headerEl.classList.remove("is-hidden");
    btt.classList.toggle("is-visible", y > 320);
    lastScrollY = y;
  }, { passive: true });

  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if (e.key === "Escape") { closeOverlay(); return; }
    if (typing) return;
    if (e.key === "/") { e.preventDefault(); openSearch(); }
    else if (e.key === "t") { location.hash = "#terminal"; }
    else if (e.key === "?") { openOverlay(document.getElementById("shortcuts-modal")); }
    else if (e.key === "[" || e.key === "]") {
      var r = LG.router.parse();
      if (r.view === "lesson") {
        var nextId = r.id + (e.key === "]" ? 1 : -1);
        if (nextId >= 1 && nextId <= (LG.lessons || []).length) location.hash = "#ders-" + nextId;
      }
    }
  });

  window.addEventListener("hashchange", render);
  initTheme();
  render();
})();
