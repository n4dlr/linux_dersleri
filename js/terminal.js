/* Interactive Virtual Linux Terminal (in-memory POSIX-like FS, NO real shell, NO eval) */
(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};

  var KNOWN_CMDS = ["ls", "pwd", "cd", "mkdir", "touch", "cat", "echo", "cp", "mv", "rm", "grep", "find", "head", "tail", "wc", "chmod", "whoami", "id", "uname", "hostname", "date", "ps", "df", "free", "uptime", "env", "history", "clear", "help", "man", "reset"];

  var MAN = {
    ls: "ls [-l] [-a] [-la] [yol] — qovluq məzmununu göstərir.",
    pwd: "pwd — hazırkı qovluğun tam yolunu göstərir.",
    cd: "cd [yol | .. | ~ | -] — qovluğa keçid edir.",
    mkdir: "mkdir [-p] <qovluq> — yeni qovluq yaradır.",
    touch: "touch <fayl> — boş fayl yaradır.",
    cat: "cat <fayl> — fayl məzmununu göstərir.",
    echo: "echo <mətn> [> | >> fayl] — mətni ekrana və ya fayla yazır.",
    cp: "cp [-r] <mənbə> <hədəf> — fayl/qovluq kopyalayır.",
    mv: "mv <mənbə> <hədəf> — köçürür və ya adını dəyişir.",
    rm: "rm [-r] [-f] <ad> — fayl/qovluğu daimi silir.",
    grep: "grep [-i] [-n] <söz> [fayl] — mətndə axtarış edir.",
    find: "find [yol] [-name şablon] — fayl adına görə axtarır.",
    head: "head [-n N] [fayl] — ilk N sətri göstərir.",
    tail: "tail [-n N] [fayl] — son N sətri göstərir.",
    wc: "wc [-l] [fayl] — sətir/söz sayını göstərir.",
    chmod: "chmod <755|644|600|+x> <fayl> — icazəni dəyişir.",
    df: "df -h — disk sahəsini göstərir.",
    free: "free -h — RAM istifadəsini göstərir.",
    ps: "ps — aktiv prosesləri göstərir.",
    uptime: "uptime — işləmə müddəti və load average."
  };

  function createInitialFs() {
    return {
      type: "dir", mode: "755", children: {
        home: {
          type: "dir", mode: "755", children: {
            nadir: {
              type: "dir", mode: "755", children: {
                "qeyd.txt": { type: "file", mode: "644", content: "Linux öyrənmə siyahısı:\n- pwd və ls\n- grep və pipe\n" },
                "app.log": { type: "file", mode: "644", content: "2026-12-28 INFO Server başladı\n2026-12-28 WARN Disk 78%\n2026-12-28 ERROR DB timeout\n2026-12-28 INFO Retry uğurlu\n2026-12-28 ERROR Port 8080 məşğuldur\n" },
                "deploy.sh": { type: "file", mode: "644", content: "#!/bin/bash\necho \"Deploy başlayır...\"\n" },
                ".bashrc": { type: "file", mode: "644", content: "alias ll='ls -lah'\nexport PATH=\"/usr/local/bin:/usr/bin:/bin\"\n" }
              }
            }
          }
        },
        etc: {
          type: "dir", mode: "755", children: {
            "os-release": { type: "file", mode: "644", content: "NAME=\"Ubuntu\"\nVERSION=\"24.04 LTS\"\nID=ubuntu\nPRETTY_NAME=\"Ubuntu 24.04 LTS (Simulyator)\"\n" },
            "hostname": { type: "file", mode: "644", content: "linux-lab\n" }
          }
        },
        var: {
          type: "dir", mode: "755", children: {
            log: {
              type: "dir", mode: "755", children: {
                "syslog": { type: "file", mode: "644", content: "INFO systemd started\nINFO sshd listening on 22\nERROR nginx reload failed\n" }
              }
            }
          }
        },
        tmp: { type: "dir", mode: "777", children: {} }
      }
    };
  }

  function normPath(cwd, input) {
    var p = (input || "").trim();
    if (!p || p === "~") return "/home/nadir";
    if (p.indexOf("~/") === 0) p = "/home/nadir/" + p.slice(2);
    var parts = (p[0] === "/" ? p : cwd + "/" + p).split("/");
    var out = [];
    parts.forEach(function (seg) {
      if (!seg || seg === ".") return;
      if (seg === "..") out.pop();
      else out.push(seg);
    });
    return "/" + out.join("/");
  }

  function getNode(fs, path) {
    if (path === "/") return fs;
    var parts = path.split("/").filter(Boolean);
    var cur = fs;
    for (var i = 0; i < parts.length; i++) {
      if (!cur || cur.type !== "dir" || !cur.children[parts[i]]) return null;
      cur = cur.children[parts[i]];
    }
    return cur;
  }

  function getParentAndName(fs, path) {
    var parts = path.split("/").filter(Boolean);
    if (!parts.length) return null;
    var name = parts.pop();
    var parent = getNode(fs, "/" + parts.join("/"));
    return { parent: parent, name: name };
  }

  function modeToSym(type, mode) {
    var m = String(mode || "644");
    var map = { "0": "---", "1": "--x", "2": "-w-", "3": "-wx", "4": "r--", "5": "r-x", "6": "rw-", "7": "rwx" };
    return (type === "dir" ? "d" : "-") + (map[m[0]] || "r--") + (map[m[1]] || "r--") + (map[m[2]] || "r--");
  }

  function renderTree(node, name, prefix, out) {
    var mark = node.type === "dir" ? "/" : (node.mode && node.mode[0] === "7" ? "*" : "");
    out.push(prefix + name + mark + "  [" + node.mode + "]");
    if (node.type === "dir") {
      var keys = Object.keys(node.children).sort();
      keys.forEach(function (k, idx) {
        if (k === ".bashrc" && name === "nadir") return;
        var nextPrefix = prefix + (idx === keys.length - 1 ? "  " : "| ");
        renderTree(node.children[k], k, prefix ? nextPrefix : "  ", out);
      });
    }
  }

  var CHALLENGES = [
    { id: "c1", label: "layihe qovluğunu yarat (mkdir layihe)", test: function (st) { return !!getNode(st.fs, "/home/nadir/layihe"); } },
    { id: "c2", label: "qeyd.txt faylına 'Salam' əlavə et (>>)", test: function (st) { var n = getNode(st.fs, "/home/nadir/qeyd.txt"); return n && n.content.indexOf("Salam") !== -1; } },
    { id: "c3", label: "app.log-da error sətrini grep ilə tap", test: function (st) { return st.lastCmd.indexOf("grep") !== -1 && st.lastCmd.indexOf("error") !== -1; } },
    { id: "c4", label: "deploy.sh faylına icra icazəsi ver (chmod +x / 755)", test: function (st) { var n = getNode(st.fs, "/home/nadir/deploy.sh"); return n && n.mode && parseInt(n.mode[0], 10) % 2 === 1; } },
    { id: "c5", label: "Disk və RAM yoxla (df -h)", test: function (st) { return st.usedCmds.indexOf("df") !== -1; } }
  ];

  function createSession() {
    return { fs: createInitialFs(), cwd: "/home/nadir", prevCwd: "/home/nadir", history: [], lastCmd: "", usedCmds: [] };
  }

  function tokenize(s) {
    var out = [], cur = "", quote = null;
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (quote) {
        if (ch === quote) quote = null;
        else cur += ch;
      } else if (ch === "\"" || ch === "'") {
        quote = ch;
      } else if (/\s/.test(ch)) {
        if (cur) { out.push(cur); cur = ""; }
      } else cur += ch;
    }
    if (cur) out.push(cur);
    return out;
  }

  function execStage(st, rawStage, stdin) {
    var redir = null, redirFile = null;
    var mApp = rawStage.match(/^(.*?)>>\s*(\S+)\s*$/);
    var mOver = !mApp ? rawStage.match(/^(.*?)>\s*(\S+)\s*$/) : null;
    if (mApp) { redir = ">>"; rawStage = mApp[1].trim(); redirFile = mApp[2]; }
    else if (mOver) { redir = ">"; rawStage = mOver[1].trim(); redirFile = mOver[2]; }

    var args = tokenize(rawStage);
    if (!args.length) return { out: "", err: "" };
    var cmd = args.shift();
    if (st.usedCmds.indexOf(cmd) === -1) st.usedCmds.push(cmd);
    var out = "", err = "";

    if (cmd === "pwd") out = st.cwd + "\n";
    else if (cmd === "whoami") out = "nadir\n";
    else if (cmd === "hostname") out = "linux-lab\n";
    else if (cmd === "id") out = "uid=1000(nadir) gid=1000(nadir) groups=1000(nadir),27(sudo),999(docker)\n";
    else if (cmd === "uname") out = args.indexOf("-a") !== -1 ? "Linux linux-lab 6.8.0-generic x86_64 GNU/Linux\n" : "Linux\n";
    else if (cmd === "date") out = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC\n";
    else if (cmd === "uptime") out = " 22:30:00 up 14 days,  3:12,  1 user,  load average: 0.18, 0.22, 0.15\n";
    else if (cmd === "df") out = "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        50G   14G   34G  29% /\ntmpfs           2.0G   12M  2.0G   1% /tmp\n";
    else if (cmd === "free") out = "               total        used        free      shared  buff/cache   available\nMem:           4.0Gi       1.1Gi       2.0Gi        32Mi       912Mi       2.7Gi\nSwap:          2.0Gi          0B       2.0Gi\n";
    else if (cmd === "ps") out = "  PID TTY          TIME CMD\n    1 ?        00:00:04 systemd\n  412 ?        00:00:01 sshd\n  820 ?        00:00:09 nginx\n 1044 pts/0    00:00:00 bash\n";
    else if (cmd === "env") out = "USER=nadir\nHOME=/home/nadir\nPWD=" + st.cwd + "\nSHELL=/bin/bash\nPATH=/usr/local/bin:/usr/bin:/bin\n";
    else if (cmd === "history") out = st.history.map(function (c, i) { return "  " + (i + 1) + "  " + c; }).join("\n") + "\n";
    else if (cmd === "help") out = "Dəstəklənən komandalar:\n" + KNOWN_CMDS.join(", ") + "\nPipe (|) və yönləndirmə (> , >>) işləyir. Ətraflı: man <komanda>\n";
    else if (cmd === "man") {
      var topic = args[0] || "";
      out = MAN[topic] ? MAN[topic] + "\n" : "Bu təlimat səhifəsi simulyatorda yoxdur: " + topic + "\n";
    } else if (cmd === "echo") {
      out = args.join(" ").replace(/\$HOME/g, "/home/nadir").replace(/\$USER/g, "nadir").replace(/\$PWD/g, st.cwd).replace(/\$PATH/g, "/usr/local/bin:/usr/bin:/bin") + "\n";
    } else if (cmd === "cd") {
      var target = args[0] === "-" ? st.prevCwd : normPath(st.cwd, args[0] || "~");
      var dn = getNode(st.fs, target);
      if (!dn) err = "cd: " + (args[0] || "") + ": Belə fayl və ya qovluq yoxdur\n";
      else if (dn.type !== "dir") err = "cd: " + args[0] + ": Qovluq deyil\n";
      else { st.prevCwd = st.cwd; st.cwd = target; }
    } else if (cmd === "ls") {
      var showAll = false, longFmt = false, pathArg = null;
      args.forEach(function (a) {
        if (a[0] === "-") { if (a.indexOf("a") !== -1) showAll = true; if (a.indexOf("l") !== -1) longFmt = true; }
        else pathArg = a;
      });
      var lp = normPath(st.cwd, pathArg || ".");
      var ln = getNode(st.fs, lp);
      if (!ln) err = "ls: '" + (pathArg || ".") + "' tapılmadı\n";
      else if (ln.type === "file") out = (pathArg || lp.split("/").pop()) + "\n";
      else {
        var keys = Object.keys(ln.children).sort().filter(function (k) { return showAll || k[0] !== "."; });
        if (longFmt) {
          out = keys.map(function (k) {
            var ch = ln.children[k];
            var sz = ch.type === "dir" ? 4096 : (ch.content || "").length;
            return modeToSym(ch.type, ch.mode) + "  nadir nadir  " + String(sz).padStart(4) + "  " + k + (ch.type === "dir" ? "/" : "");
          }).join("\n") + (keys.length ? "\n" : "");
        } else {
          out = keys.map(function (k) { return k + (ln.children[k].type === "dir" ? "/" : ""); }).join("  ") + (keys.length ? "\n" : "");
        }
      }
    } else if (cmd === "mkdir") {
      var pFlag = args.indexOf("-p") !== -1;
      var targets = args.filter(function (a) { return a !== "-p"; });
      targets.forEach(function (t) {
        var full = normPath(st.cwd, t);
        if (pFlag) {
          var segs = full.split("/").filter(Boolean), cur = st.fs;
          segs.forEach(function (s) { if (!cur.children[s]) cur.children[s] = { type: "dir", mode: "755", children: {} }; cur = cur.children[s]; });
        } else {
          var pn = getParentAndName(st.fs, full);
          if (!pn || !pn.parent || pn.parent.type !== "dir") err += "mkdir: '" + t + "' yaradıla bilmədi (-p sına)\n";
          else if (pn.parent.children[pn.name]) err += "mkdir: '" + t + "' artıq mövcuddur\n";
          else pn.parent.children[pn.name] = { type: "dir", mode: "755", children: {} };
        }
      });
    } else if (cmd === "touch") {
      args.forEach(function (t) {
        var pn = getParentAndName(st.fs, normPath(st.cwd, t));
        if (!pn || !pn.parent || pn.parent.type !== "dir") err += "touch: '" + t + "' yaradıla bilmədi\n";
        else if (!pn.parent.children[pn.name]) pn.parent.children[pn.name] = { type: "file", mode: "644", content: "" };
      });
    } else if (cmd === "cat") {
      if (!args.length && stdin !== null) out = stdin;
      else args.forEach(function (t) {
        if (t === "-n") return;
        var fn = getNode(st.fs, normPath(st.cwd, t));
        if (!fn) err += "cat: " + t + ": Fayl tapılmadı\n";
        else if (fn.type === "dir") err += "cat: " + t + ": Bu qovluqdur\n";
        else {
          var c = fn.content || "";
          if (args.indexOf("-n") !== -1) c = c.replace(/\n$/, "").split("\n").map(function (l, i) { return "  " + (i + 1) + "  " + l; }).join("\n") + "\n";
          out += c;
        }
      });
    } else if (cmd === "cp" || cmd === "mv") {
      var rec = args.indexOf("-r") !== -1 || args.indexOf("-R") !== -1;
      var pos = args.filter(function (a) { return a[0] !== "-"; });
      if (pos.length < 2) err = cmd + ": mənbə və hədəf göstərilməlidir\n";
      else {
        var srcP = normPath(st.cwd, pos[0]), dstP = normPath(st.cwd, pos[1]);
        var srcN = getNode(st.fs, srcP);
        if (!srcN) err = cmd + ": '" + pos[0] + "' tapılmadı\n";
        else if (cmd === "cp" && srcN.type === "dir" && !rec) err = "cp: qovluq kopyalamaq üçün -r lazımdır\n";
        else {
          var dstExisting = getNode(st.fs, dstP);
          var finalP = (dstExisting && dstExisting.type === "dir") ? (dstP === "/" ? "" : dstP) + "/" + srcP.split("/").pop() : dstP;
          var dp = getParentAndName(st.fs, finalP);
          if (!dp || !dp.parent) err = cmd + ": hədəf qovluq tapılmadı\n";
          else {
            dp.parent.children[dp.name] = JSON.parse(JSON.stringify(srcN));
            if (cmd === "mv") {
              var sp = getParentAndName(st.fs, srcP);
              if (sp && sp.parent) delete sp.parent.children[sp.name];
            }
          }
        }
      }
    } else if (cmd === "rm") {
      var rFlag = args.some(function (a) { return a[0] === "-" && (a.indexOf("r") !== -1 || a.indexOf("R") !== -1); });
      args.filter(function (a) { return a[0] !== "-"; }).forEach(function (t) {
        var full = normPath(st.cwd, t);
        if (full === "/") { err += "rm: '/' kök qovluğunu silmək bloklandı!\n"; return; }
        var pn = getParentAndName(st.fs, full);
        if (!pn || !pn.parent || !pn.parent.children[pn.name]) err += "rm: '" + t + "' tapılmadı\n";
        else if (pn.parent.children[pn.name].type === "dir" && !rFlag) err += "rm: '" + t + "' qovluqdur (-r lazımdır)\n";
        else delete pn.parent.children[pn.name];
      });
    } else if (cmd === "chmod") {
      if (args.length < 2) err = "chmod: istifadə — chmod <755|+x> <fayl>\n";
      else {
        var modeArg = args[0], fn2 = getNode(st.fs, normPath(st.cwd, args[1]));
        if (!fn2) err = "chmod: '" + args[1] + "' tapılmadı\n";
        else if (/^[0-7]{3}$/.test(modeArg)) { fn2.mode = modeArg; out = "İcazə yeniləndi: " + modeArg + " (" + modeToSym(fn2.type, modeArg) + ")\n"; }
        else if (modeArg === "+x") { var d = parseInt(fn2.mode[0], 10); fn2.mode = String(d | 1) + fn2.mode.slice(1); out = "İcra icazəsi verildi (" + fn2.mode + ")\n"; }
        else err = "chmod: dəstəklənən nümunələr: 755, 644, 600, +x\n";
      }
    } else if (cmd === "grep") {
      var icase = false, showNum = false, posG = [];
      args.forEach(function (a) {
        if (a[0] === "-") { if (a.indexOf("i") !== -1) icase = true; if (a.indexOf("n") !== -1) showNum = true; }
        else posG.push(a);
      });
      var pat = posG[0] || "";
      var srcText = "";
      if (posG[1]) {
        var gn = getNode(st.fs, normPath(st.cwd, posG[1]));
        if (!gn || gn.type !== "file") err = "grep: '" + posG[1] + "' tapılmadı\n";
        else srcText = gn.content;
      } else srcText = stdin || "";
      if (!err) {
        var needle = icase ? pat.toLowerCase() : pat;
        var hits = srcText.split("\n").map(function (ln, idx) {
          var hay = icase ? ln.toLowerCase() : ln;
          if (ln && hay.indexOf(needle) !== -1) return (showNum ? (idx + 1) + ":" : "") + ln;
          return null;
        }).filter(Boolean);
        out = hits.length ? hits.join("\n") + "\n" : "";
      }
    } else if (cmd === "wc") {
      var wcText = stdin || "";
      if (args.length && args[args.length - 1][0] !== "-") {
        var wn = getNode(st.fs, normPath(st.cwd, args[args.length - 1]));
        if (!wn || wn.type !== "file") err = "wc: fayl tapılmadı\n";
        else wcText = wn.content;
      }
      if (!err) {
        var linesCount = wcText ? wcText.replace(/\n$/, "").split("\n").length : 0;
        out = linesCount + "\n";
      }
    } else if (cmd === "head" || cmd === "tail") {
      var n = 10, fArg = null;
      for (var k = 0; k < args.length; k++) {
        if (args[k] === "-n" && args[k + 1]) { n = Number(args[k + 1]) || 10; k++; }
        else if (args[k][0] !== "-") fArg = args[k];
      }
      var htText = stdin || "";
      if (fArg) {
        var hn = getNode(st.fs, normPath(st.cwd, fArg));
        if (!hn || hn.type !== "file") err = cmd + ": fayl tapılmadı\n";
        else htText = hn.content;
      }
      if (!err) {
        var arr = htText.replace(/\n$/, "").split("\n");
        var sl = cmd === "head" ? arr.slice(0, n) : arr.slice(-n);
        out = sl.join("\n") + "\n";
      }
    } else if (cmd === "find") {
      var base = normPath(st.cwd, args[0] && args[0][0] !== "-" ? args[0] : ".");
      var nameIdx = args.indexOf("-name"), mask = nameIdx !== -1 ? (args[nameIdx + 1] || "*") : "*";
      var re = new RegExp("^" + mask.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
      var found = [];
      (function walk(nd, p) {
        var nm = p.split("/").pop();
        if (nm && re.test(nm)) found.push(p);
        if (nd.type === "dir") Object.keys(nd.children).sort().forEach(function (ck) { walk(nd.children[ck], (p === "/" ? "" : p) + "/" + ck); });
      })(getNode(st.fs, base) || { type: "file", children: {} }, base);
      out = found.join("\n") + (found.length ? "\n" : "");
    } else {
      err = cmd + ": naməlum komanda. 'help' yazıb dəstəklənənlərə bax.\n";
    }

    if (redir && redirFile && !err) {
      var rp = getParentAndName(st.fs, normPath(st.cwd, redirFile));
      if (!rp || !rp.parent || rp.parent.type !== "dir") err = redirFile + ": yol tapılmadı\n";
      else {
        if (!rp.parent.children[rp.name] || redir === ">") rp.parent.children[rp.name] = { type: "file", mode: "644", content: out };
        else rp.parent.children[rp.name].content += out;
        out = "";
      }
    }
    return { out: out, err: err };
  }

  function runCommand(st, raw) {
    var line = (raw || "").trim();
    if (!line) return { out: "", err: "", clear: false, reset: false };
    st.history.push(line);
    st.lastCmd = line.toLowerCase();
    if (line === "clear") return { out: "", err: "", clear: true, reset: false };
    if (line === "reset") return { out: "Fayl sistemi ilkin vəziyyətə qaytarıldı.\n", err: "", clear: false, reset: true };
    var stages = line.split("|");
    var data = null, allErr = "";
    for (var i = 0; i < stages.length; i++) {
      var res = execStage(st, stages[i].trim(), data);
      if (res.err) allErr += res.err;
      data = res.out;
    }
    return { out: data || "", err: allErr, clear: false, reset: false };
  }

  function mountTerminal(host) {
    host.textContent = "";
    var st = createSession();
    var hIdx = -1;

    var note = document.createElement("div"); note.className = "callout callout--note section-block";
    var np = document.createElement("p"); np.className = "callout__body";
    np.textContent = "Bu yaddaşdaxili (brauzer) Linux simulyatorudur — real əməliyyat sisteminə təsir etmir. ls, cd, mkdir, touch, echo (>/>>), cat, grep, pipe (|), find, wc, chmod, df, free, ps, uname və man dəstəklənir.";
    note.appendChild(np); host.appendChild(note);

    var chips = document.createElement("div"); chips.className = "chip-bar"; chips.style.marginBottom = "12px";
    ["ls -la", "mkdir layihe", "echo Salam >> qeyd.txt", "cat app.log | grep -i error | wc -l", "chmod +x deploy.sh", "df -h", "help", "reset"].forEach(function (cmdTxt) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = cmdTxt;
      b.addEventListener("click", function () { input.value = cmdTxt; submit(); });
      chips.appendChild(b);
    });
    host.appendChild(chips);

    var grid = document.createElement("div"); grid.className = "term-grid";

    var left = document.createElement("div"); left.className = "stack"; left.style.gap = "0";
    var chrome = document.createElement("div"); chrome.className = "preview-chrome";
    var dots = document.createElement("div"); dots.className = "window-dots"; dots.setAttribute("aria-hidden", "true");
    dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span"));
    var cTitle = document.createElement("span"); cTitle.className = "xs mono"; cTitle.textContent = "bash — simulyator";
    chrome.appendChild(dots); chrome.appendChild(cTitle);

    var screen = document.createElement("div"); screen.className = "term-screen";
    var log = document.createElement("div"); log.className = "term-log"; log.setAttribute("aria-live", "polite");
    var row = document.createElement("form"); row.className = "term-input-row";
    var promptEl = document.createElement("span"); promptEl.className = "term-prompt";
    var input = document.createElement("input"); input.type = "text"; input.className = "term-input";
    input.placeholder = "Komanda yaz (məs: ls -la)"; input.setAttribute("aria-label", "Linux terminal girişi");
    input.setAttribute("autocomplete", "off"); input.setAttribute("spellcheck", "false");
    row.appendChild(promptEl); row.appendChild(input);
    screen.appendChild(log); screen.appendChild(row);
    left.appendChild(chrome); left.appendChild(screen);

    var right = document.createElement("div"); right.className = "stack";
    var treeCard = document.createElement("div"); treeCard.className = "card";
    var tH = document.createElement("h3"); tH.textContent = "Canlı Fayl Sistemi (~)";
    var treeEl = document.createElement("div"); treeEl.className = "fs-tree";
    treeCard.appendChild(tH); treeCard.appendChild(treeEl);

    var chCard = document.createElement("div"); chCard.className = "card";
    var chH = document.createElement("h3"); chH.textContent = "İnteraktiv Tapşırıqlar";
    var chList = document.createElement("div"); chList.className = "stack"; chList.style.gap = "8px";
    chCard.appendChild(chH); chCard.appendChild(chList);
    right.appendChild(treeCard); right.appendChild(chCard);

    grid.appendChild(left); grid.appendChild(right);
    host.appendChild(grid);

    function append(txt, cls) {
      var d = document.createElement("div");
      d.className = "term-line" + (cls ? " " + cls : "");
      d.textContent = txt;
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
    }

    function updateSide() {
      promptEl.textContent = "nadir@linux:" + st.cwd.replace("/home/nadir", "~") + "$";
      var lines = [];
      renderTree(getNode(st.fs, "/home/nadir"), "nadir", "", lines);
      treeEl.textContent = lines.join("\n");
      chList.textContent = "";
      var saved = LG.progress ? LG.progress.getState().challenges : [];
      CHALLENGES.forEach(function (ch) {
        var ok = ch.test(st) || saved.indexOf(ch.id) !== -1;
        if (ok && LG.progress && saved.indexOf(ch.id) === -1) LG.progress.markChallenge(ch.id);
        var item = document.createElement("div"); item.className = "challenge-item" + (ok ? " is-done" : "");
        var lbl = document.createElement("span"); lbl.textContent = (ok ? "✓ " : "○ ") + ch.label;
        item.appendChild(lbl);
        chList.appendChild(item);
      });
    }

    function submit() {
      var val = input.value;
      input.value = "";
      hIdx = -1;
      append(promptEl.textContent + " " + val, "term-line--cmd");
      var res = runCommand(st, val);
      if (res.clear) log.textContent = "";
      if (res.reset) st = createSession();
      if (res.out) append(res.out.replace(/\n$/, ""));
      if (res.err) append(res.err.replace(/\n$/, ""), "term-line--err");
      updateSide();
    }

    row.addEventListener("submit", function (e) { e.preventDefault(); submit(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && st.history.length) {
        e.preventDefault();
        hIdx = hIdx === -1 ? st.history.length - 1 : Math.max(0, hIdx - 1);
        input.value = st.history[hIdx];
      } else if (e.key === "ArrowDown" && st.history.length) {
        e.preventDefault();
        if (hIdx === -1) return;
        hIdx++;
        if (hIdx >= st.history.length) { hIdx = -1; input.value = ""; }
        else input.value = st.history[hIdx];
      } else if (e.key === "Tab") {
        e.preventDefault();
        var cur = input.value.trim();
        var m = KNOWN_CMDS.filter(function (c) { return c.indexOf(cur) === 0; });
        if (m.length === 1) input.value = m[0] + " ";
      }
    });

    append("Linux Zero to Hero Virtual Terminal — başlamaq üçün 'help' yaz və ya yuxarıdakı çipə toxun.", "term-line--info");
    updateSide();
  }

  LG.terminal = { createSession: createSession, runCommand: runCommand, mountTerminal: mountTerminal };
})();
