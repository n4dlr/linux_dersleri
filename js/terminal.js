/* Interactive Virtual Linux Terminal (in-memory POSIX-like FS, NO real shell, NO eval) */
(function () {
  "use strict";
  var LG = window.LinuxGuide = window.LinuxGuide || {};

  var SIM_CMDS = [
    "ls", "pwd", "cd", "mkdir", "rmdir", "touch", "cat", "nl", "less", "echo",
    "cp", "mv", "rm", "ln", "readlink", "realpath", "stat", "file", "tree",
    "diff", "tee", "grep", "sed", "awk", "cut", "sort", "uniq", "tr", "find",
    "head", "tail", "wc", "basename", "dirname", "chmod", "chown", "chgrp",
    "whoami", "id", "uname", "hostname", "date", "cal", "ps", "pgrep", "top",
    "kill", "df", "free", "lsblk", "dmesg", "uptime", "env", "export", "unset",
    "alias", "unalias", "source", "which", "history", "bash", "sh", "nano",
    "vim", "vi", "ss", "ip", "systemctl", "journalctl", "crontab",
    "clear", "help", "man", "reset", "jobs", "fg", "fhs", "du", "whereis"
  ];

  var INFO_ONLY_CMDS = [
    "ssh", "scp", "apt", "dnf", "pacman", "dpkg", "rpm",
    "ping", "curl", "wget", "dig", "traceroute",
    "mount", "umount", "nice", "watch", "reboot", "shutdown"
  ];

  var KNOWN_CMDS = SIM_CMDS.concat(INFO_ONLY_CMDS);

  var MAN = {
    ls: "ls [-l] [-a] [-la] [yol] — qovluq məzmununu göstərir.",
    pwd: "pwd — hazırkı qovluğun tam yolunu göstərir.",
    cd: "cd [yol | .. | ~ | -] — qovluğa keçid edir.",
    mkdir: "mkdir [-p] <qovluq> — yeni qovluq yaradır.",
    rmdir: "rmdir <qovluq> — yalnız boş qovluğu silir.",
    touch: "touch <fayl> — boş fayl yaradır.",
    cat: "cat [-n] <fayl> — fayl məzmununu göstərir.",
    nl: "nl [fayl] — hər sətri nömrələyərək göstərir.",
    less: "less <fayl> — böyük faylı səhifə-səhifə oxumaq üçün (real sistemdə q ilə çıxılır).",
    echo: "echo <mətn> [> | >> fayl] — mətni ekrana və ya fayla yazır.",
    cp: "cp [-r] <mənbə> <hədəf> — fayl/qovluq kopyalayır.",
    mv: "mv <mənbə> <hədəf> — köçürür və ya adını dəyişir.",
    rm: "rm [-r] [-f] <ad> — fayl/qovluğu daimi silir.",
    ln: "ln -s <hədəf> <link> — simvolik link (symlink) yaradır.",
    readlink: "readlink <link> — symlink hədəfini göstərir.",
    realpath: "realpath <yol> — tam mütləq yolu qaytarır.",
    stat: "stat [-c %a] <fayl> — fayl metadata və icazəsini göstərir.",
    file: "file <fayl> — faylın real növünü müəyyən edir.",
    tree: "tree [-L dərinlik] [yol] — qovluq strukturunu ağac kimi göstərir.",
    diff: "diff [-u] <fayl1> <fayl2> — iki fayl arasındakı fərqləri göstərir.",
    tee: "tee [-a] <fayl> — stdin-i həm ekrana, həm fayla yazır.",
    grep: "grep [-i] [-n] [-v] <söz> [fayl] — mətndə axtarış edir.",
    sed: "sed 's/kohnə/yeni/g' [fayl] — şablon üzrə mətn əvəzləməsi edir.",
    awk: "awk [-F'ayırıcı'] '{print $1, $2}' [fayl] — sütunlar üzrə mətn çıxarır.",
    cut: "cut -d' ' -f1,3 [fayl] | cut -c1-10 — sütun və ya simvol kəsir.",
    sort: "sort [-n] [-r] [-u] [fayl] — sətirləri sıralayır.",
    uniq: "uniq [-c] [-d] [fayl] — ardıcıl təkrarlanan sətirləri süzür.",
    tr: "tr 'a-z' 'A-Z' | tr -d 'simvol' | tr -s ' ' — simvolları çevirir və ya silir.",
    find: "find [yol] [-name şablon] — fayl adına görə axtarır.",
    head: "head [-n N] [fayl] — ilk N sətri göstərir.",
    tail: "tail [-n N] [fayl] — son N sətri göstərir.",
    wc: "wc [-l] [fayl] — sətir sayını göstərir.",
    basename: "basename <yol> [sonluq] — yoldan yalnız fayl adını çıxarır.",
    dirname: "dirname <yol> — yoldan yalnız qovluq hissəsini çıxarır.",
    chmod: "chmod <755|644|600|+x> <fayl> — icazəni dəyişir.",
    chown: "chown [-R] <sahib[:qrup]> <fayl> — fayl sahibini dəyişir.",
    chgrp: "chgrp [-R] <qrup> <fayl> — fayl qrupunu dəyişir.",
    ps: "ps [aux] — aktiv prosesləri göstərir.",
    pgrep: "pgrep [-a] <ad> — proses adına görə PID tapır.",
    top: "top — CPU/RAM və aktiv proses snapshot-u.",
    kill: "kill [-9] <PID> — prosesi dayandırır (SIGTERM/SIGKILL).",
    which: "which <komanda> — komandanın $PATH üzrə yerini göstərir.",
    alias: "alias [ad='komanda'] — qısa komanda ləqəbi yaradır.",
    export: "export AÇAR=DƏYƏR — mühit dəyişəni təyin edir.",
    df: "df -h — disk sahəsini göstərir.",
    free: "free -h — RAM istifadəsini göstərir.",
    lsblk: "lsblk — blok cihazlarını (disk/bölmə) göstərir.",
    dmesg: "dmesg — kernel mesajlarını göstərir.",
    uptime: "uptime — işləmə müddəti və load average.",
    cal: "cal — cari ayın təqvimini göstərir.",
    ss: "ss -tulnp — dinləyən TCP/UDP portlarını göstərir (simulyasiya).",
    ip: "ip a — şəbəkə interfeysləri və IP ünvanları (simulyasiya).",
    systemctl: "systemctl <status|start|stop|restart|reload|enable> <servis> (simulyasiya).",
    journalctl: "journalctl [-u servis] [-p err] [-n N] — systemd loqları (simulyasiya).",
    crontab: "crontab -l — planlaşdırılmış işlər siyahısı (simulyasiya).",
    bash: "bash <skript.sh> — skript faylının təhlükəsiz sətirlərini icra edir.",
    sh: "sh <skript.sh> — skript faylını icra edir.",
    nano: "nano <fayl> — terminaldaxili sadə mətn redaktorunu açır (Ctrl+O saxla, Ctrl+X çıx).",
    vim: "vim <fayl> — Vim qısa bələdçisini göstərir.",
    vi: "vi <fayl> — Vim qısa bələdçisini göstərir.",
    source: "source <fayl> — fayldakı alias/export sətirlərini cari sessiyaya yükləyir.",
    unalias: "unalias <ad> — yaradılmış alias-ı silir.",
    unset: "unset <VAR> — mühit dəyişənini silir.",
    jobs: "jobs — dayandırılmış (Ctrl+Z) arxa plan işlərini göstərir (simulyasiya).",
    fg: "fg — dayandırılmış işi ön plana qaytarır (simulyasiya).",
    fhs: "fhs — Linux kök (/) qovluqlarının nəyə yaradığını izah edən cədvəli göstərir.",
    du: "du [-sh] [yol] — fayl və qovluqların təxmini ölçüsünü hesablayır.",
    whereis: "whereis <komanda> — komandanın binary və man səhifəsi yerlərini göstərir."
  };

  function createInitialFs() {
    return {
      type: "dir", mode: "755", owner: "root", group: "root", children: {
        bin: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Əsas istifadəçi komandaları (ls, cp, cat, grep)", children: {
            "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/bin — bütün istifadəçilər üçün əsas icra faylları: ls, cp, mv, cat, grep, bash.\n" }
          }
        },
        boot: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Kernel (vmlinuz) və yükləyici (GRUB) faylları", children: {
            "vmlinuz-6.8.0": { type: "file", mode: "644", owner: "root", group: "root", content: "(Linux kernel ikili faylı — simulyator)\n" },
            grub: {
              type: "dir", mode: "755", owner: "root", group: "root", children: {
                "grub.cfg": { type: "file", mode: "644", owner: "root", group: "root", content: "# GRUB boot konfiqurasiyası\nset timeout=5\n" }
              }
            }
          }
        },
        dev: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Cihaz faylları (disk sda1, null, zero, tty)", children: {
            "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/dev — Linux-da hər aparat bir fayldır: /dev/sda1 (disk), /dev/null (qara dəlik).\n" },
            "null": { type: "file", mode: "666", owner: "root", group: "root", content: "" }
          }
        },
        etc: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Sistem və servis konfiqurasiya faylları", children: {
            "os-release": { type: "file", mode: "644", owner: "root", group: "root", content: "NAME=\"Ubuntu\"\nVERSION=\"24.04 LTS\"\nID=ubuntu\nPRETTY_NAME=\"Ubuntu 24.04 LTS (Simulyator)\"\n" },
            "hostname": { type: "file", mode: "644", owner: "root", group: "root", content: "linux-lab\n" },
            "hosts": { type: "file", mode: "644", owner: "root", group: "root", content: "127.0.0.1 localhost\n127.0.1.1 linux-lab\n" },
            "passwd": { type: "file", mode: "644", owner: "root", group: "root", content: "root:x:0:0:root:/root:/bin/bash\nnadir:x:1000:1000:Nadir:/home/nadir:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\n" },
            "crontab": { type: "file", mode: "644", owner: "root", group: "root", content: "0 3 * * * root /usr/local/bin/backup.sh\n" },
            nginx: {
              type: "dir", mode: "755", owner: "root", group: "root", children: {
                "nginx.conf": { type: "file", mode: "644", owner: "root", group: "root", content: "worker_processes auto;\nevents { worker_connections 1024; }\n" }
              }
            },
            ssh: {
              type: "dir", mode: "755", owner: "root", group: "root", children: {
                "sshd_config": { type: "file", mode: "644", owner: "root", group: "root", content: "PermitRootLogin no\nPasswordAuthentication no\nPort 22\n" }
              }
            }
          }
        },
        home: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Adi istifadəçilərin şəxsi ev qovluqları (~)", children: {
            nadir: {
              type: "dir", mode: "755", owner: "nadir", group: "nadir", children: {
                "qeyd.txt": { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "Linux öyrənmə siyahısı:\n- pwd və ls\n- grep və pipe\n" },
                "yeni.txt": { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "Linux öyrənmə siyahısı:\n- pwd və ls\n- grep, sed və awk\n" },
                "app.log": { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "2026-12-28 INFO Server başladı\n2026-12-28 WARN Disk 78%\n2026-12-28 ERROR DB timeout\n2026-12-28 INFO Retry uğurlu\n2026-12-28 ERROR Port 8080 məşğuldur\n" },
                "deploy.sh": { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "#!/bin/bash\necho \"Deploy başlayır...\"\n" },
                ".bashrc": { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "alias ll='ls -lah'\nexport PATH=\"/usr/local/bin:/usr/bin:/bin\"\n" },
                Documents: {
                  type: "dir", mode: "755", owner: "nadir", group: "nadir", children: {
                    "plan.md": { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "# Həftəlik Linux Planı\n- Fayl sistemi (FHS)\n- grep, sed, awk\n" }
                  }
                },
                Downloads: { type: "dir", mode: "755", owner: "nadir", group: "nadir", children: {} }
              }
            }
          }
        },
        lib: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Sistem kitabxanaları və kernel modulları", children: {
            "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/lib — /bin və /sbin proqramlarının istifadə etdiyi ortaq kitabxanalar (.so).\n" }
          }
        },
        mnt: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Müvəqqəti disk/USB qoşma (mount) nöqtəsi", children: {
            "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/mnt — adminlərin müvəqqəti disk və ya şəbəkə paylaşımı qoşduğu qovluq.\n" }
          }
        },
        opt: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Əlavə (3-cü tərəf) proqram paketləri", children: {
            "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/opt — kənar proqramlar (məs: Chrome, Docker Compose alətləri, xüsusi tətbiqlər).\n" }
          }
        },
        proc: {
          type: "dir", mode: "555", owner: "root", group: "root", desc: "Canlı proses və kernel məlumatı (virtual)", children: {
            "version": { type: "file", mode: "444", owner: "root", group: "root", content: "Linux version 6.8.0-generic (simulyator)\n" },
            "meminfo": { type: "file", mode: "444", owner: "root", group: "root", content: "MemTotal:        4194304 kB\nMemAvailable:    2831155 kB\n" }
          }
        },
        root: {
          type: "dir", mode: "700", owner: "root", group: "root", desc: "root (admin) istifadəçisinin şəxsi ev qovluğu", children: {
            "README.txt": { type: "file", mode: "600", owner: "root", group: "root", content: "/root — / (kök) ilə qarışdırma! Bu yalnız root istifadəçisinin ev qovluğudur.\n" }
          }
        },
        run: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Cari boot-un PID və socket faylları", children: {
            "nginx.pid": { type: "file", mode: "644", owner: "root", group: "root", content: "820\n" }
          }
        },
        sbin: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Sistem admin əmrləri (ufw, mount, reboot)", children: {
            "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/sbin — sistem idarəetmə və təmir üçün admin əmrləri (adətən sudo ilə).\n" }
          }
        },
        srv: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Serverin yayımladığı sayt/servis dataları", children: {
            www: {
              type: "dir", mode: "755", owner: "www-data", group: "www-data", children: {
                "index.html": { type: "file", mode: "644", owner: "www-data", group: "www-data", content: "<h1>Salam, Linux Server!</h1>\n" }
              }
            }
          }
        },
        sys: {
          type: "dir", mode: "555", owner: "root", group: "root", desc: "Aparat və kernel parametrləri (virtual)", children: {
            "README.txt": { type: "file", mode: "444", owner: "root", group: "root", content: "/sys — kernelin aparat cihazlarını təqdim etdiyi virtual fayl sistemi.\n" }
          }
        },
        tmp: {
          type: "dir", mode: "777", owner: "root", group: "root", desc: "Müvəqqəti fayllar (restart-da silinə bilər)", children: {}
        },
        usr: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "İstifadəçi proqramları, kitabxanalar və sənədlər", children: {
            bin: {
              type: "dir", mode: "755", owner: "root", group: "root", children: {
                "README.txt": { type: "file", mode: "644", owner: "root", group: "root", content: "/usr/bin — quraşdırılmış əksər proqramlar (git, python3, curl, htop).\n" }
              }
            },
            local: {
              type: "dir", mode: "755", owner: "root", group: "root", children: {
                bin: { type: "dir", mode: "755", owner: "root", group: "root", children: {} }
              }
            }
          }
        },
        var: {
          type: "dir", mode: "755", owner: "root", group: "root", desc: "Dəyişən data: loqlar, cache, veb fayllar", children: {
            log: {
              type: "dir", mode: "755", owner: "root", group: "root", children: {
                "syslog": { type: "file", mode: "644", owner: "root", group: "root", content: "INFO systemd started\nINFO sshd listening on 22\nERROR nginx reload failed\n" },
                nginx: {
                  type: "dir", mode: "755", owner: "www-data", group: "www-data", children: {
                    "access.log": { type: "file", mode: "644", owner: "www-data", group: "www-data", content: "127.0.0.1 GET / 200\n192.168.1.5 GET /about 200\n" },
                    "error.log": { type: "file", mode: "644", owner: "www-data", group: "www-data", content: "[error] upstream timeout on :9000\n" }
                  }
                }
              }
            },
            www: {
              type: "dir", mode: "755", owner: "www-data", group: "www-data", children: {
                html: {
                  type: "dir", mode: "755", owner: "www-data", group: "www-data", children: {
                    "index.html": { type: "file", mode: "644", owner: "www-data", group: "www-data", content: "<h1>Nginx /var/www/html</h1>\n" }
                  }
                }
              }
            },
            cache: { type: "dir", mode: "755", owner: "root", group: "root", children: {} }
          }
        }
      }
    };
  }

  function createSession() {
    return {
      fs: createInitialFs(),
      cwd: "/home/nadir",
      prevCwd: "/home/nadir",
      history: [],
      lastCmd: "",
      usedCmds: [],
      env: {
        USER: "nadir",
        HOME: "/home/nadir",
        SHELL: "/bin/bash",
        PATH: "/usr/local/bin:/usr/bin:/bin"
      },
      aliases: { ll: "ls -la" },
      procs: [
        { pid: 1, user: "root", cpu: "0.1", mem: "0.4", time: "00:00:04", cmd: "systemd" },
        { pid: 412, user: "root", cpu: "0.0", mem: "0.2", time: "00:00:01", cmd: "sshd" },
        { pid: 820, user: "www-data", cpu: "0.4", mem: "1.2", time: "00:00:09", cmd: "nginx" },
        { pid: 1044, user: "nadir", cpu: "0.0", mem: "0.3", time: "00:00:00", cmd: "bash" }
      ],
      services: {
        nginx: { active: true, enabled: true, desc: "High performance web server" },
        ssh: { active: true, enabled: true, desc: "OpenBSD Secure Shell server" },
        docker: { active: false, enabled: false, desc: "Docker Application Container Engine" }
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
    var t = type === "dir" ? "d" : (type === "symlink" ? "l" : "-");
    return t + (map[m[0]] || "r--") + (map[m[1]] || "r--") + (map[m[2]] || "r--");
  }

  function renderTree(node, name, prefix, out, depth, maxDepth) {
    var mark = node.type === "dir" ? "/" : (node.type === "symlink" ? " -> " + node.target : (node.mode && node.mode[0] === "7" ? "*" : ""));
    out.push(prefix + name + mark + "  [" + node.mode + "]");
    if (node.type === "dir" && (maxDepth == null || depth < maxDepth)) {
      var keys = Object.keys(node.children).sort();
      keys.forEach(function (k, idx) {
        if (k === ".bashrc" && name === "nadir") return;
        var nextPrefix = prefix + (idx === keys.length - 1 ? "  " : "| ");
        renderTree(node.children[k], k, prefix ? nextPrefix : "  ", out, depth + 1, maxDepth);
      });
    }
  }

  function setOwnerRecursive(node, owner, group) {
    if (owner) node.owner = owner;
    if (group) node.group = group;
    if (node.type === "dir") {
      Object.keys(node.children).forEach(function (k) { setOwnerRecursive(node.children[k], owner, group); });
    }
  }

  function expandCharRange(spec) {
    var res = "";
    for (var i = 0; i < spec.length; i++) {
      if (i + 2 < spec.length && spec[i + 1] === "-") {
        var c0 = spec.charCodeAt(i), c1 = spec.charCodeAt(i + 2);
        var step = c0 <= c1 ? 1 : -1;
        for (var c = c0; step > 0 ? c <= c1 : c >= c1; c += step) res += String.fromCharCode(c);
        i += 2;
      } else {
        res += spec[i];
      }
    }
    return res;
  }

  function readInputOrFile(st, args, stdin, cmdName) {
    var files = args.filter(function (a) { return a[0] !== "-"; });
    if (files.length) {
      var n = getNode(st.fs, normPath(st.cwd, files[0]));
      if (!n || n.type !== "file") return { err: cmdName + ": '" + files[0] + "' tapılmadı\n" };
      return { text: n.content || "" };
    }
    return { text: stdin || "" };
  }

  function parseRanges(spec) {
    var indices = [];
    spec.split(",").forEach(function (part) {
      var m = part.match(/^(\d+)(?:-(\d+))?$/);
      if (!m) return;
      var a = parseInt(m[1], 10), b = m[2] ? parseInt(m[2], 10) : a;
      for (var i = a; i <= b; i++) indices.push(i);
    });
    return indices;
  }

  function expandEnv(st, s) {
    return s.replace(/\$([A-Z_][A-Z0-9_]*)/g, function (_, k) {
      if (k === "PWD") return st.cwd;
      return Object.prototype.hasOwnProperty.call(st.env, k) ? st.env[k] : "";
    });
  }

  var CHALLENGES = [
    { id: "c1", label: "layihe qovluğunu yarat (mkdir layihe)", test: function (st) { return !!getNode(st.fs, "/home/nadir/layihe"); } },
    { id: "c2", label: "qeyd.txt faylına 'Salam' əlavə et (>>)", test: function (st) { var n = getNode(st.fs, "/home/nadir/qeyd.txt"); return n && n.content.indexOf("Salam") !== -1; } },
    { id: "c3", label: "app.log-da error sətrini grep ilə tap", test: function (st) { return st.lastCmd.indexOf("grep") !== -1 && st.lastCmd.indexOf("error") !== -1; } },
    { id: "c4", label: "deploy.sh faylına icra icazəsi ver (chmod +x / 755)", test: function (st) { var n = getNode(st.fs, "/home/nadir/deploy.sh"); return n && n.mode && parseInt(n.mode[0], 10) % 2 === 1; } },
    { id: "c5", label: "Disk və RAM yoxla (df -h)", test: function (st) { return st.usedCmds.indexOf("df") !== -1; } },
    { id: "c6", label: "Fayl sistemi cədvəlinə bax (fhs və ya ls -l /)", test: function (st) { return st.usedCmds.indexOf("fhs") !== -1 || st.lastCmd.indexOf("ls -l /") !== -1; } },
    { id: "c7", label: "Mətni dəyişdir və ya sütun çıxar (sed / awk)", test: function (st) { return st.usedCmds.indexOf("sed") !== -1 || st.usedCmds.indexOf("awk") !== -1; } },
    { id: "c8", label: "Simvolik link yarat (ln -s app.log son.log)", test: function (st) { return st.usedCmds.indexOf("ln") !== -1; } },
    { id: "c9", label: "Açıq portları yoxla (ss -tulnp)", test: function (st) { return st.usedCmds.indexOf("ss") !== -1; } },
    { id: "c10", label: "Servis və ya loq yoxla (systemctl / journalctl)", test: function (st) { return st.usedCmds.indexOf("systemctl") !== -1 || st.usedCmds.indexOf("journalctl") !== -1; } }
  ];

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
    if (st.aliases[cmd] && cmd !== "alias") {
      var expanded = tokenize(st.aliases[cmd]);
      cmd = expanded.shift();
      args = expanded.concat(args);
    }
    if (st.usedCmds.indexOf(cmd) === -1) st.usedCmds.push(cmd);
    var out = "", err = "";

    if (INFO_ONLY_CMDS.indexOf(cmd) !== -1) {
      out = "[Simulyator] '" + cmd + "' real Linux sistemində işləyər. Ətraflı sintaksis və nümunələr üçün #arayis bölməsinə bax.\n";
    } else if (cmd === "pwd") out = st.cwd + "\n";
    else if (cmd === "whoami") out = st.env.USER + "\n";
    else if (cmd === "hostname") out = args.indexOf("-I") !== -1 ? "192.168.1.42\n" : "linux-lab\n";
    else if (cmd === "id") out = "uid=1000(nadir) gid=1000(nadir) groups=1000(nadir),27(sudo),999(docker)\n";
    else if (cmd === "uname") out = args.indexOf("-a") !== -1 ? "Linux linux-lab 6.8.0-generic x86_64 GNU/Linux\n" : "Linux\n";
    else if (cmd === "date") {
      var now = new Date();
      var iso = now.toISOString();
      if (args[0] === "+%F") out = iso.slice(0, 10) + "\n";
      else if (args[0] === "+%H:%M") out = iso.slice(11, 16) + "\n";
      else out = iso.replace("T", " ").slice(0, 19) + " UTC\n";
    } else if (cmd === "cal") {
      var dt = new Date(), y = dt.getFullYear(), mo = dt.getMonth();
      var first = new Date(y, mo, 1).getDay();
      var days = new Date(y, mo + 1, 0).getDate();
      var names = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun", "İyul", "Avqust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
      var grid = names[mo] + " " + y + "\nBa Bə Ça Cə Ax Şə Br\n";
      var offset = (first + 6) % 7;
      var line = "   ".repeat(offset);
      for (var day = 1; day <= days; day++) {
        line += String(day).padStart(2) + " ";
        if ((offset + day) % 7 === 0) { grid += line.trimEnd() + "\n"; line = ""; }
      }
      if (line.trim()) grid += line.trimEnd() + "\n";
      out = grid;
    } else if (cmd === "uptime") out = " 22:30:00 up 14 days,  3:12,  1 user,  load average: 0.18, 0.22, 0.15\n";
    else if (cmd === "df") out = "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        50G   14G   34G  29% /\ntmpfs           2.0G   12M  2.0G   1% /tmp\n";
    else if (cmd === "free") out = "               total        used        free      shared  buff/cache   available\nMem:           4.0Gi       1.1Gi       2.0Gi        32Mi       912Mi       2.7Gi\nSwap:          2.0Gi          0B       2.0Gi\n";
    else if (cmd === "lsblk") out = "NAME   MAJ:MIN RM SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0  50G  0 disk\n└─sda1   8:1    0  50G  0 part /\n";
    else if (cmd === "dmesg") out = "[    0.000000] Linux version 6.8.0-generic (simulyator)\n[    1.241200] EXT4-fs (sda1): mounted filesystem\n[    2.104512] eth0: link becomes ready\n[   14.882101] systemd[1]: Started nginx.service\n";
    else if (cmd === "ip") out = "1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 192.168.1.42/24 brd 192.168.1.255 scope global eth0\n";
    else if (cmd === "ss") out = "Netid State   Local Address:Port   Peer Address:Port  Process\ntcp   LISTEN  0.0.0.0:22           0.0.0.0:*          users:((\"sshd\",pid=412))\ntcp   LISTEN  0.0.0.0:80           0.0.0.0:*          users:((\"nginx\",pid=820))\ntcp   LISTEN  0.0.0.0:443          0.0.0.0:*          users:((\"nginx\",pid=820))\n";
    else if (cmd === "crontab") {
      if (args.indexOf("-l") !== -1 || !args.length) out = "# dəq saat gün ay həftə  komanda\n0 3 * * * /home/nadir/backup.sh >> /var/log/backup.log 2>&1\n";
      else if (args.indexOf("-e") !== -1) out = "[Simulyator] Real sistemdə crontab -e redaktoru açır. Nümunə: 0 3 * * * /home/nadir/backup.sh\n";
      else err = "crontab: istifadə — crontab -l və ya crontab -e\n";
    } else if (cmd === "systemctl") {
      var act = args[0], svcName = args[1] || "nginx";
      var svc = st.services[svcName];
      if (!svc) err = "systemctl: Unit " + svcName + ".service tapılmadı (nginx, ssh, docker).\n";
      else if (!act || act === "status") {
        out = "● " + svcName + ".service - " + svc.desc + "\n   Loaded: loaded (" + (svc.enabled ? "enabled" : "disabled") + ")\n   Active: " + (svc.active ? "active (running)" : "inactive (dead)") + "\n";
      } else if (act === "start") { svc.active = true; out = svcName + ".service başladı.\n"; }
      else if (act === "stop") { svc.active = false; out = svcName + ".service dayandırıldı.\n"; }
      else if (act === "restart" || act === "reload") { svc.active = true; out = svcName + ".service yenidən yükləndi (" + act + ").\n"; }
      else if (act === "enable") { svc.enabled = true; if (args.indexOf("--now") !== -1) svc.active = true; out = svcName + ".service boot-da açılmağa ayarlandı.\n"; }
      else if (act === "disable") { svc.enabled = false; out = svcName + ".service boot-dan çıxarıldı.\n"; }
      else err = "systemctl: naməlum əməliyyat '" + act + "'.\n";
    } else if (cmd === "journalctl") {
      var jLogs = [
        { u: "systemd", p: "info", t: "Dec 28 22:10:01 linux-lab systemd[1]: Started System Logging Service." },
        { u: "ssh", p: "info", t: "Dec 28 22:12:04 linux-lab sshd[412]: Server listening on 0.0.0.0 port 22." },
        { u: "nginx", p: "info", t: "Dec 28 22:15:11 linux-lab nginx[820]: Started nginx web server." },
        { u: "nginx", p: "err", t: "Dec 28 22:21:44 linux-lab nginx[820]: [error] upstream timeout on :9000" },
        { u: "docker", p: "err", t: "Dec 28 22:25:09 linux-lab dockerd[910]: container exited with code 137" }
      ];
      var uIdx = args.indexOf("-u"), pIdx = args.indexOf("-p"), nIdx = args.indexOf("-n");
      if (uIdx !== -1 && args[uIdx + 1]) jLogs = jLogs.filter(function (l) { return l.u === args[uIdx + 1]; });
      if (pIdx !== -1 && args[pIdx + 1] === "err") jLogs = jLogs.filter(function (l) { return l.p === "err"; });
      if (nIdx !== -1 && args[nIdx + 1]) jLogs = jLogs.slice(-(Number(args[nIdx + 1]) || 10));
      out = jLogs.length ? jLogs.map(function (l) { return l.t; }).join("\n") + "\n" : "-- No entries --\n";
    } else if (cmd === "ps") {
      if (args.indexOf("aux") !== -1) {
        out = "USER       PID %CPU %MEM TIME     COMMAND\n" + st.procs.map(function (p) {
          return p.user.padEnd(10) + " " + String(p.pid).padStart(3) + "  " + p.cpu + "  " + p.mem + " " + p.time + " " + p.cmd;
        }).join("\n") + "\n";
      } else {
        out = "  PID TTY          TIME CMD\n" + st.procs.map(function (p) {
          return String(p.pid).padStart(5) + " ?        " + p.time + " " + p.cmd;
        }).join("\n") + "\n";
      }
    } else if (cmd === "pgrep") {
      var showCmd = args.indexOf("-a") !== -1;
      var qProc = (args.filter(function (a) { return a[0] !== "-"; })[0] || "").toLowerCase();
      var hitsP = st.procs.filter(function (p) { return p.cmd.toLowerCase().indexOf(qProc) !== -1; });
      out = hitsP.map(function (p) { return showCmd ? (p.pid + " " + p.cmd) : String(p.pid); }).join("\n") + (hitsP.length ? "\n" : "");
    } else if (cmd === "top") {
      out = "top - 22:30:00 up 14 days | Tasks: " + st.procs.length + " total | Mem: 4096M total, 1120M used\nPID   USER      %CPU %MEM  COMMAND\n" + st.procs.map(function (p) {
        return String(p.pid).padEnd(5) + " " + p.user.padEnd(9) + " " + p.cpu.padEnd(4) + " " + p.mem.padEnd(5) + " " + p.cmd;
      }).join("\n") + "\n[Simulyator: statik snapshot — real Linux-da 'q' ilə çıxılır]\n";
    } else if (cmd === "kill") {
      var pidArg = args.filter(function (a) { return /^\d+$/.test(a); })[0];
      var pidNum = parseInt(pidArg, 10);
      if (!pidArg) err = "kill: PID nömrəsi göstərilməlidir (məs: kill 820)\n";
      else if (pidNum === 1) err = "kill: PID 1 (systemd) dayandırmaq bloklandı!\n";
      else {
        var beforeLen = st.procs.length;
        st.procs = st.procs.filter(function (p) { return p.pid !== pidNum; });
        if (st.procs.length === beforeLen) err = "kill: (" + pidNum + ") - Belə proses tapılmadı\n";
        else out = "Proses dayandırıldı (PID " + pidNum + ").\n";
      }
    } else if (cmd === "env") {
      out = Object.keys(st.env).map(function (k) { return k + "=" + st.env[k]; }).join("\n") + "\nPWD=" + st.cwd + "\n";
    } else if (cmd === "export") {
      if (!args.length) out = Object.keys(st.env).map(function (k) { return "export " + k + "=\"" + st.env[k] + "\""; }).join("\n") + "\n";
      else args.forEach(function (pair) {
        var eq = pair.indexOf("=");
        if (eq > 0) st.env[pair.slice(0, eq)] = pair.slice(eq + 1);
      });
    } else if (cmd === "alias") {
      if (!args.length) out = Object.keys(st.aliases).map(function (k) { return "alias " + k + "='" + st.aliases[k] + "'"; }).join("\n") + "\n";
      else {
        var aStr = args.join(" "), eqA = aStr.indexOf("=");
        if (eqA > 0) st.aliases[aStr.slice(0, eqA).trim()] = aStr.slice(eqA + 1).trim().replace(/^['"]|['"]$/g, "");
        else out = st.aliases[aStr] ? "alias " + aStr + "='" + st.aliases[aStr] + "'\n" : "alias: '" + aStr + "' tapılmadı\n";
      }
    } else if (cmd === "unalias") {
      if (!args[0]) err = "unalias: ad göstərilməlidir\n";
      else if (st.aliases[args[0]]) delete st.aliases[args[0]];
      else err = "unalias: '" + args[0] + "' tapılmadı\n";
    } else if (cmd === "unset") {
      if (!args[0]) err = "unset: dəyişən adı göstərilməlidir\n";
      else delete st.env[args[0]];
    } else if (cmd === "nano") {
      var nPath = normPath(st.cwd, args[0] || "yeni.txt");
      var nPn = getParentAndName(st.fs, nPath);
      if (!nPn || !nPn.parent || nPn.parent.type !== "dir") err = "nano: qovluq tapılmadı\n";
      else return { out: "", err: "", editFile: nPath };
    } else if (cmd === "vim" || cmd === "vi") {
      out = [
        "Vim qısa bələdçisi (" + (args[0] || "fayl") + "):",
        "  i     → Yazma (INSERT) rejiminə keç",
        "  Esc   → Normal rejimə qayıt",
        "  :w    → Yadda saxla (write)",
        "  :q    → Çıx (quit)",
        "  :wq   → Saxla və çıx",
        "  :q!   → Saxlamadan məcburi çıx",
        "  dd    → Sətri sil | /söz → Axtar",
        "[Simulyator: faylı canlı redaktə etmək üçün 'nano " + (args[0] || "qeyd.txt") + "' yaz]"
      ].join("\n") + "\n";
    } else if (cmd === "bash" || cmd === "sh" || cmd === "source" || cmd.indexOf("./") === 0) {
      var isDirect = cmd.indexOf("./") === 0;
      var scFile = isDirect ? cmd : (args[0] || "");
      var scPath = normPath(st.cwd, scFile);
      var scNode = getNode(st.fs, scPath);
      if (!scFile) err = cmd + ": fayl adı göstərilməlidir\n";
      else if (!scNode || scNode.type !== "file") err = cmd + ": '" + scFile + "' tapılmadı\n";
      else if (isDirect && (parseInt((scNode.mode || "644")[0], 10) % 2 === 0)) {
        err = "bash: " + scFile + ": İcazə verilmədi (chmod +x " + scFile.replace(/^\.\//, "") + " yoxla)\n";
      } else {
        var scLines = (scNode.content || "").split(/\r?\n/);
        var scOut = "", scErr = "";
        scLines.forEach(function (sl) {
          var tr = sl.trim();
          if (!tr || tr[0] === "#" || tr.indexOf("set ") === 0) return;
          var mVar = tr.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.+)$/);
          if (mVar) { st.env[mVar[1]] = mVar[2].replace(/^['"]|['"]$/g, ""); return; }
          var sr = execStage(st, tr, null);
          if (sr.out) scOut += sr.out;
          if (sr.err) scErr += sr.err;
        });
        out = scOut; err = scErr;
      }
    } else if (cmd === "jobs") {
      out = st.stoppedJobs && st.stoppedJobs.length
        ? st.stoppedJobs.map(function (j, i) { return "[" + (i + 1) + "]+  Stopped                 " + j; }).join("\n") + "\n"
        : "(dayandırılmış iş yoxdur — Ctrl+Z ilə sına)\n";
    } else if (cmd === "fg") {
      if (st.stoppedJobs && st.stoppedJobs.length) {
        var resumed = st.stoppedJobs.pop();
        out = resumed + "\n[Simulyator: iş ön plana qaytarıldı və bitdi]\n";
      } else {
        err = "fg: cari iş yoxdur\n";
      }
    } else if (cmd === "fhs") {
      var rootChildren = st.fs.children;
      out = "Linux Fayl Sistemi Ağacı (FHS — /):\n" + Object.keys(rootChildren).sort().map(function (k) {
        return "  /" + k.padEnd(8) + " — " + (rootChildren[k].desc || "");
      }).join("\n") + "\n";
    } else if (cmd === "du") {
      function calcSize(nd) {
        if (!nd) return 0;
        if (nd.type === "file") return (nd.content || "").length;
        if (nd.type === "symlink") return (nd.target || "").length;
        if (nd.type === "dir") {
          var sum = 4096;
          Object.keys(nd.children || {}).forEach(function (ck) { sum += calcSize(nd.children[ck]); });
          return sum;
        }
        return 0;
      }
      function fmtBytes(b) {
        if (b >= 1048576) return (b / 1048576).toFixed(1) + "M";
        if (b >= 1024) return (b / 1024).toFixed(1) + "K";
        return b + "B";
      }
      var duPath = args.filter(function (a) { return a[0] !== "-"; })[0] || ".";
      var duNode = getNode(st.fs, normPath(st.cwd, duPath));
      if (!duNode) err = "du: '" + duPath + "' tapılmadı\n";
      else out = fmtBytes(calcSize(duNode)) + "\t" + duPath + "\n";
    } else if (cmd === "whereis") {
      var wiCmd = args[0] || "";
      if (!wiCmd) err = "whereis: komanda adı göstərilməlidir\n";
      else if (KNOWN_CMDS.indexOf(wiCmd) !== -1) {
        out = wiCmd + ": /usr/bin/" + wiCmd + (MAN[wiCmd] ? " /usr/share/man/man1/" + wiCmd + ".1.gz" : "") + "\n";
      } else out = wiCmd + ":\n";
    } else if (cmd === "which") {
      var wCmd = args[0] || "";
      if (st.aliases[wCmd]) out = wCmd + ": aliased to '" + st.aliases[wCmd] + "'\n";
      else if (KNOWN_CMDS.indexOf(wCmd) !== -1) out = "/usr/bin/" + wCmd + "\n";
      else err = "which: '" + wCmd + "' $PATH daxilində tapılmadı\n";
    } else if (cmd === "history") {
      out = st.history.map(function (c, i) { return "  " + (i + 1) + "  " + c; }).join("\n") + "\n";
    } else if (cmd === "help") {
      out = [
        "Fayl & Qovluq: ls, pwd, cd, mkdir, rmdir, touch, cp, mv, rm, ln, readlink, realpath, stat, file, tree, diff",
        "Redaktor & Skript: nano, vim/vi, bash, sh, ./skript.sh, source, && zəncirləmə",
        "Mətn & Pipe (|): echo (>/>>), cat, nl, less, head, tail, wc, grep, sed, awk, cut, sort, uniq, tr, tee, find",
        "İcazə & Sistem: chmod, chown, chgrp, whoami, id, uname, hostname, date, cal, ps, pgrep, top, kill, jobs, fg, df, free, lsblk, dmesg, uptime",
        "Servis & Şəbəkə (simulyasiya): ss, ip, systemctl, journalctl, crontab",
        "Mühit & Kömək: env, export, unset, alias, unalias, which, history, man, clear, reset",
        "Qısayollar: Ctrl+C (ləğv), Ctrl+Z (dondur), Ctrl+L (təmizlə), Ctrl+U (sətri sil), Ctrl+W (sözü sil), Ctrl+D (logout izahı), Tab, ↑/↓",
        "Yalnız izah (real sistemdə işləyər): " + INFO_ONLY_CMDS.join(", ")
      ].join("\n") + "\n";
    } else if (cmd === "man") {
      var topic = args[0] || "";
      out = MAN[topic] ? MAN[topic] + "\n" : "Bu təlimat səhifəsi simulyatorda yoxdur: " + topic + "\n";
    } else if (cmd === "echo") {
      out = expandEnv(st, args.join(" ")) + "\n";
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
      else if (ln.type !== "dir") {
        out = longFmt
          ? modeToSym(ln.type, ln.mode) + "  " + (ln.owner || "nadir") + " " + (ln.group || "nadir") + "  " + String((ln.content || "").length).padStart(4) + "  " + lp.split("/").pop() + (ln.type === "symlink" ? " -> " + ln.target : "") + "\n"
          : lp.split("/").pop() + "\n";
      } else {
        var keys = Object.keys(ln.children).sort().filter(function (k) { return showAll || k[0] !== "."; });
        if (longFmt) {
          out = keys.map(function (k) {
            var ch = ln.children[k];
            var sz = ch.type === "dir" ? 4096 : (ch.content || "").length;
            var suffix = ch.type === "dir" ? "/" : (ch.type === "symlink" ? " -> " + ch.target : "");
            var desc = (lp === "/" && ch.desc) ? "  # " + ch.desc : "";
            return modeToSym(ch.type, ch.mode) + "  " + (ch.owner || "nadir").padEnd(8) + " " + (ch.group || "nadir").padEnd(8) + " " + String(sz).padStart(4) + "  " + k + suffix + desc;
          }).join("\n") + (keys.length ? "\n" : "");
        } else {
          out = keys.map(function (k) { return k + (ln.children[k].type === "dir" ? "/" : ""); }).join("  ") + (keys.length ? "\n" : "");
        }
      }
    } else if (cmd === "tree") {
      var lIdx = args.indexOf("-L"), maxD = lIdx !== -1 ? parseInt(args[lIdx + 1], 10) : null;
      var tPath = args.filter(function (a, i) { return a[0] !== "-" && !(lIdx !== -1 && i === lIdx + 1); })[0] || ".";
      var tn = getNode(st.fs, normPath(st.cwd, tPath));
      if (!tn) err = "tree: '" + tPath + "' tapılmadı\n";
      else {
        var tOut = [];
        renderTree(tn, normPath(st.cwd, tPath).split("/").pop() || "/", "", tOut, 0, maxD);
        out = tOut.join("\n") + "\n";
      }
    } else if (cmd === "mkdir") {
      var pFlag = args.indexOf("-p") !== -1;
      args.filter(function (a) { return a !== "-p"; }).forEach(function (t) {
        var full = normPath(st.cwd, t);
        if (pFlag) {
          var segs = full.split("/").filter(Boolean), cur = st.fs;
          segs.forEach(function (s) { if (!cur.children[s]) cur.children[s] = { type: "dir", mode: "755", owner: "nadir", group: "nadir", children: {} }; cur = cur.children[s]; });
        } else {
          var pn = getParentAndName(st.fs, full);
          if (!pn || !pn.parent || pn.parent.type !== "dir") err += "mkdir: '" + t + "' yaradıla bilmədi (-p sına)\n";
          else if (pn.parent.children[pn.name]) err += "mkdir: '" + t + "' artıq mövcuddur\n";
          else pn.parent.children[pn.name] = { type: "dir", mode: "755", owner: "nadir", group: "nadir", children: {} };
        }
      });
    } else if (cmd === "rmdir") {
      args.forEach(function (t) {
        var full = normPath(st.cwd, t);
        var pn = getParentAndName(st.fs, full);
        if (!pn || !pn.parent || !pn.parent.children[pn.name]) err += "rmdir: '" + t + "' tapılmadı\n";
        else if (pn.parent.children[pn.name].type !== "dir") err += "rmdir: '" + t + "' qovluq deyil\n";
        else if (Object.keys(pn.parent.children[pn.name].children).length) err += "rmdir: '" + t + "' boş deyil\n";
        else delete pn.parent.children[pn.name];
      });
    } else if (cmd === "touch") {
      args.forEach(function (t) {
        var pn = getParentAndName(st.fs, normPath(st.cwd, t));
        if (!pn || !pn.parent || pn.parent.type !== "dir") err += "touch: '" + t + "' yaradıla bilmədi\n";
        else if (!pn.parent.children[pn.name]) pn.parent.children[pn.name] = { type: "file", mode: "644", owner: "nadir", group: "nadir", content: "" };
      });
    } else if (cmd === "ln") {
      if (args.indexOf("-s") === -1 || args.length < 3) err = "ln: istifadə — ln -s <hədəf> <link>\n";
      else {
        var posL = args.filter(function (a) { return a !== "-s"; });
        var lParent = getParentAndName(st.fs, normPath(st.cwd, posL[1]));
        if (!lParent || !lParent.parent || lParent.parent.type !== "dir") err = "ln: link yolu tapılmadı\n";
        else lParent.parent.children[lParent.name] = { type: "symlink", mode: "777", owner: "nadir", group: "nadir", target: posL[0] };
      }
    } else if (cmd === "readlink") {
      var rl = getNode(st.fs, normPath(st.cwd, args[0] || ""));
      if (!rl || rl.type !== "symlink") err = "readlink: simvolik link deyil və ya tapılmadı\n";
      else out = rl.target + "\n";
    } else if (cmd === "realpath") {
      var curPath = normPath(st.cwd, args[0] || ".");
      var seenSym = {}, hops = 0, loopErr = false;
      while (hops < 16) {
        if (seenSym[curPath]) { loopErr = true; break; }
        var rn = getNode(st.fs, curPath);
        if (!rn || rn.type !== "symlink") break;
        seenSym[curPath] = true;
        var parentDir = curPath.split("/").slice(0, -1).join("/") || "/";
        curPath = normPath(parentDir, rn.target);
        hops++;
      }
      if (loopErr || hops >= 16) err = "realpath: '" + (args[0] || ".") + "': çoxlu simvolik link dövrü (ELOOP)\n";
      else out = curPath + "\n";
    } else if (cmd === "basename") {
      var bp = (args[0] || "").replace(/\/+$/, "").split("/").pop() || "/";
      if (args[1] && bp.endsWith(args[1])) bp = bp.slice(0, -args[1].length);
      out = bp + "\n";
    } else if (cmd === "dirname") {
      var dIn = (args[0] || "").replace(/\/+$/, "");
      var idxSl = dIn.lastIndexOf("/");
      out = (idxSl === -1 ? "." : (idxSl === 0 ? "/" : dIn.slice(0, idxSl))) + "\n";
    } else if (cmd === "stat") {
      var cIdx = args.indexOf("-c");
      var stFile = args.filter(function (a, i) { return a[0] !== "-" && !(cIdx !== -1 && i === cIdx + 1); })[0] || "";
      var stNode = getNode(st.fs, normPath(st.cwd, stFile));
      if (!stNode) err = "stat: '" + stFile + "' tapılmadı\n";
      else if (cIdx !== -1 && args[cIdx + 1] === "%a") out = stNode.mode + "\n";
      else out = "  File: " + stFile + "\n  Type: " + stNode.type + "  Size: " + (stNode.type === "dir" ? 4096 : (stNode.content || "").length) + "\nAccess: (0" + stNode.mode + "/" + modeToSym(stNode.type, stNode.mode) + ")  Uid: (" + (stNode.owner || "nadir") + ")  Gid: (" + (stNode.group || "nadir") + ")\n";
    } else if (cmd === "file") {
      var fNode = getNode(st.fs, normPath(st.cwd, args[0] || ""));
      if (!fNode) err = "file: '" + (args[0] || "") + "' tapılmadı\n";
      else if (fNode.type === "dir") out = args[0] + ": directory\n";
      else if (fNode.type === "symlink") out = args[0] + ": symbolic link to " + fNode.target + "\n";
      else if ((fNode.content || "").indexOf("#!/bin/bash") === 0) out = args[0] + ": Bourne-Again shell script, ASCII text executable\n";
      else out = args[0] + ": Unicode text, UTF-8 text\n";
    } else if (cmd === "diff") {
      var dPos = args.filter(function (a) { return a[0] !== "-"; });
      if (dPos.length < 2) err = "diff: iki fayl göstərilməlidir\n";
      else {
        var f1 = getNode(st.fs, normPath(st.cwd, dPos[0]));
        var f2 = getNode(st.fs, normPath(st.cwd, dPos[1]));
        if (!f1 || !f2 || f1.type !== "file" || f2.type !== "file") err = "diff: fayl tapılmadı\n";
        else {
          var l1 = (f1.content || "").replace(/\n$/, "").split("\n");
          var l2 = (f2.content || "").replace(/\n$/, "").split("\n");
          var diffs = [];
          var maxL = Math.max(l1.length, l2.length);
          for (var di = 0; di < maxL; di++) {
            if (l1[di] !== l2[di]) {
              if (l1[di] !== undefined) diffs.push("- " + l1[di]);
              if (l2[di] !== undefined) diffs.push("+ " + l2[di]);
            }
          }
          out = diffs.length ? "--- " + dPos[0] + "\n+++ " + dPos[1] + "\n" + diffs.join("\n") + "\n" : "";
        }
      }
    } else if (cmd === "tee") {
      var appTee = args.indexOf("-a") !== -1;
      var tFile = args.filter(function (a) { return a[0] !== "-"; })[0];
      var tData = stdin || "";
      if (tFile) {
        var tp = getParentAndName(st.fs, normPath(st.cwd, tFile));
        if (!tp || !tp.parent || tp.parent.type !== "dir") err = "tee: yol tapılmadı\n";
        else {
          if (!tp.parent.children[tp.name] || !appTee) tp.parent.children[tp.name] = { type: "file", mode: "644", owner: "nadir", group: "nadir", content: tData };
          else tp.parent.children[tp.name].content += tData;
        }
      }
      out = tData;
    } else if (cmd === "cat" || cmd === "nl" || cmd === "less") {
      var showN = cmd === "nl" || args.indexOf("-n") !== -1;
      var srcObj = readInputOrFile(st, args, stdin, cmd);
      if (srcObj.err) err = srcObj.err;
      else {
        var cText = srcObj.text;
        if (showN && cText) cText = cText.replace(/\n$/, "").split("\n").map(function (l, i) { return "  " + (i + 1) + "\t" + l; }).join("\n") + "\n";
        if (cmd === "less") cText += "[Simulyator: real Linux-da Space/b ilə səhifələ, 'q' ilə çıx]\n";
        out = cText;
      }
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
    } else if (cmd === "chown" || cmd === "chgrp") {
      var recO = args.indexOf("-R") !== -1;
      var oPos = args.filter(function (a) { return a[0] !== "-"; });
      if (oPos.length < 2) err = cmd + ": istifadə — " + cmd + " <sahib/qrup> <fayl>\n";
      else {
        var oNode = getNode(st.fs, normPath(st.cwd, oPos[1]));
        if (!oNode) err = cmd + ": '" + oPos[1] + "' tapılmadı\n";
        else {
          var ow = cmd === "chown" ? oPos[0].split(":")[0] : null;
          var gr = cmd === "chgrp" ? oPos[0] : (oPos[0].indexOf(":") !== -1 ? oPos[0].split(":")[1] : null);
          if (recO) setOwnerRecursive(oNode, ow, gr);
          else { if (ow) oNode.owner = ow; if (gr) oNode.group = gr; }
          out = "Sahiblik yeniləndi: " + (oNode.owner || "nadir") + ":" + (oNode.group || "nadir") + "\n";
        }
      }
    } else if (cmd === "grep") {
      var icase = false, showNum = false, invert = false, posG = [];
      args.forEach(function (a) {
        if (a[0] === "-") { if (a.indexOf("i") !== -1) icase = true; if (a.indexOf("n") !== -1) showNum = true; if (a.indexOf("v") !== -1) invert = true; }
        else posG.push(a);
      });
      var pat = posG[0] || "", srcText = "";
      if (posG[1]) {
        var gn = getNode(st.fs, normPath(st.cwd, posG[1]));
        if (!gn || gn.type !== "file") err = "grep: '" + posG[1] + "' tapılmadı\n";
        else srcText = gn.content;
      } else srcText = stdin || "";
      if (!err) {
        var needle = icase ? pat.toLowerCase() : pat;
        var hits = srcText.replace(/\n$/, "").split("\n").map(function (ln, idx) {
          var hay = icase ? ln.toLowerCase() : ln;
          var matched = hay.indexOf(needle) !== -1;
          if (ln && (invert ? !matched : matched)) return (showNum ? (idx + 1) + ":" : "") + ln;
          return null;
        }).filter(Boolean);
        out = hits.length ? hits.join("\n") + "\n" : "";
      }
    } else if (cmd === "sed") {
      var sNoPrint = args.indexOf("-n") !== -1;
      var sPos = args.filter(function (a) { return a !== "-n"; });
      var script = sPos[0] || "";
      var sSrc = readInputOrFile(st, sPos.slice(1), stdin, "sed");
      if (sSrc.err) err = sSrc.err;
      else {
        var sLines = sSrc.text.replace(/\n$/, "").split("\n");
        var mSub = script.match(/^s(.)(.*?)\1(.*?)\1(g?)$/);
        var mRange = script.match(/^(\d+)(?:,(\d+))?p$/);
        if (mSub) {
          var flags = mSub[4] === "g" ? "g" : "";
          var reSub = new RegExp(mSub[2].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);
          out = sLines.map(function (l) { return l.replace(reSub, mSub[3]); }).join("\n") + "\n";
        } else if (mRange && sNoPrint) {
          var r0 = parseInt(mRange[1], 10) - 1, r1 = mRange[2] ? parseInt(mRange[2], 10) : r0 + 1;
          out = sLines.slice(r0, r1).join("\n") + "\n";
        } else err = "sed: nümunə — sed 's/ERROR/XƏTA/g' app.log və ya sed -n '1,3p' app.log\n";
      }
    } else if (cmd === "awk") {
      var delim = null, aPos = [];
      for (var ai = 0; ai < args.length; ai++) {
        if (args[ai].indexOf("-F") === 0) {
          delim = args[ai].length > 2 ? args[ai].slice(2) : (args[++ai] || " ");
        } else aPos.push(args[ai]);
      }
      var aProg = aPos[0] || "";
      var aSrc = readInputOrFile(st, aPos.slice(1), stdin, "awk");
      if (aSrc.err) err = aSrc.err;
      else {
        var mPr = aProg.match(/\{\s*print\s+([^}]+)\}/);
        if (!mPr) err = "awk: nümunə — awk '{print $1, $3}' app.log\n";
        else {
          var fields = mPr[1].split(",").map(function (x) { return x.trim(); });
          var aLines = aSrc.text.replace(/\n$/, "").split("\n");
          out = aLines.map(function (ln) {
            var cols = delim ? ln.split(delim) : ln.trim().split(/\s+/);
            return fields.map(function (f) {
              if (f === "$0") return ln;
              var fm = f.match(/^\$(\d+)$/);
              return fm ? (cols[parseInt(fm[1], 10) - 1] || "") : f.replace(/^['"]|['"]$/g, "");
            }).join(" ");
          }).join("\n") + "\n";
        }
      }
    } else if (cmd === "cut") {
      var cDelim = "\t", fSpec = null, cSpec = null, cFiles = [];
      for (var ci = 0; ci < args.length; ci++) {
        if (args[ci].indexOf("-d") === 0) cDelim = args[ci].length > 2 ? args[ci].slice(2) : (args[++ci] || "\t");
        else if (args[ci].indexOf("-f") === 0) fSpec = args[ci].length > 2 ? args[ci].slice(2) : (args[++ci] || "");
        else if (args[ci].indexOf("-c") === 0) cSpec = args[ci].length > 2 ? args[ci].slice(2) : (args[++ci] || "");
        else cFiles.push(args[ci]);
      }
      var cuSrc = readInputOrFile(st, cFiles, stdin, "cut");
      if (cuSrc.err) err = cuSrc.err;
      else {
        var cuLines = cuSrc.text.replace(/\n$/, "").split("\n");
        if (fSpec) {
          var fIdx = parseRanges(fSpec);
          out = cuLines.map(function (ln) {
            var parts = ln.split(cDelim);
            return fIdx.map(function (idx1) { return parts[idx1 - 1] || ""; }).join(cDelim);
          }).join("\n") + "\n";
        } else if (cSpec) {
          var cm = cSpec.match(/^(\d+)-(\d+)$/);
          var c0 = cm ? parseInt(cm[1], 10) - 1 : 0, c1 = cm ? parseInt(cm[2], 10) : 10;
          out = cuLines.map(function (ln) { return ln.slice(c0, c1); }).join("\n") + "\n";
        } else err = "cut: -f və ya -c göstərilməlidir\n";
      }
    } else if (cmd === "sort") {
      var soSrc = readInputOrFile(st, args, stdin, "sort");
      if (soSrc.err) err = soSrc.err;
      else {
        var soLines = soSrc.text ? soSrc.text.replace(/\n$/, "").split("\n") : [];
        if (args.indexOf("-n") !== -1) soLines.sort(function (a, b) { return (parseFloat(a) || 0) - (parseFloat(b) || 0); });
        else soLines.sort();
        if (args.indexOf("-r") !== -1) soLines.reverse();
        if (args.indexOf("-u") !== -1) soLines = soLines.filter(function (v, i, arr) { return arr.indexOf(v) === i; });
        out = soLines.join("\n") + (soLines.length ? "\n" : "");
      }
    } else if (cmd === "uniq") {
      var uCount = args.indexOf("-c") !== -1, uDup = args.indexOf("-d") !== -1;
      var uSrc = readInputOrFile(st, args, stdin, "uniq");
      if (uSrc.err) err = uSrc.err;
      else {
        var uLines = uSrc.text ? uSrc.text.replace(/\n$/, "").split("\n") : [];
        var uRes = [];
        for (var ui = 0; ui < uLines.length; ui++) {
          var cnt = 1;
          while (ui + 1 < uLines.length && uLines[ui + 1] === uLines[ui]) { cnt++; ui++; }
          if (uDup && cnt < 2) continue;
          uRes.push(uCount ? (String(cnt).padStart(4) + " " + uLines[ui]) : uLines[ui]);
        }
        out = uRes.join("\n") + (uRes.length ? "\n" : "");
      }
    } else if (cmd === "tr") {
      var tIn = stdin || "";
      if (args[0] === "-d" && args[1]) {
        var delSet = expandCharRange(args[1]);
        out = tIn.split("").filter(function (ch) { return delSet.indexOf(ch) === -1; }).join("");
      } else if (args[0] === "-s" && args[1]) {
        var sq = args[1][0];
        out = tIn.replace(new RegExp(sq.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "+", "g"), sq);
      } else if (args.length >= 2) {
        var fromS = expandCharRange(args[0]), toS = expandCharRange(args[1]);
        out = tIn.split("").map(function (ch) {
          var fi = fromS.indexOf(ch);
          return fi !== -1 ? (toS[fi] || toS[toS.length - 1] || ch) : ch;
        }).join("");
      } else err = "tr: istifadə — echo 'salam' | tr 'a-z' 'A-Z'\n";
    } else if (cmd === "wc") {
      var wcObj = readInputOrFile(st, args, stdin, "wc");
      if (wcObj.err) err = wcObj.err;
      else out = (wcObj.text ? wcObj.text.replace(/\n$/, "").split("\n").length : 0) + "\n";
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
        if (!rp.parent.children[rp.name] || redir === ">") rp.parent.children[rp.name] = { type: "file", mode: "644", owner: "nadir", group: "nadir", content: out };
        else rp.parent.children[rp.name].content += out;
        out = "";
      }
    }
    return { out: out, err: err };
  }

  function splitOutsideQuotes(str, sep) {
    var parts = [], cur = "", q = null;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (q) { if (ch === q) q = null; cur += ch; }
      else if (ch === "\"" || ch === "'") { q = ch; cur += ch; }
      else if (str.slice(i, i + sep.length) === sep) {
        parts.push(cur.trim()); cur = ""; i += sep.length - 1;
      } else cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function runCommand(st, raw) {
    var line = (raw || "").trim();
    if (!line) return { out: "", err: "", clear: false, reset: false };
    st.history.push(line);
    st.lastCmd = line.toLowerCase();
    if (line === "clear") return { out: "", err: "", clear: true, reset: false };
    if (line === "reset") return { out: "Fayl sistemi ilkin vəziyyətə qaytarıldı.\n", err: "", clear: false, reset: true };

    var commands = splitOutsideQuotes(line, "&&");
    var totalOut = "", totalErr = "", editFile = null;
    for (var c = 0; c < commands.length; c++) {
      var stages = splitOutsideQuotes(commands[c], "|");
      var data = null, cmdErr = "";
      for (var i = 0; i < stages.length; i++) {
        var res = execStage(st, stages[i], data);
        if (res.editFile) { editFile = res.editFile; break; }
        if (res.err) cmdErr += res.err;
        data = res.out;
      }
      if (data) totalOut += data;
      if (cmdErr) { totalErr += cmdErr; break; }
      if (editFile) break;
    }
    return { out: totalOut, err: totalErr, clear: false, reset: false, editFile: editFile };
  }

  function mountTerminal(host) {
    host.textContent = "";
    var st = createSession();
    var hIdx = -1;

    var note = document.createElement("div"); note.className = "callout callout--note section-block";
    var np = document.createElement("p"); np.className = "callout__body";
    np.textContent = "Yaddaşdaxili (brauzer) Linux simulyatoru — real sistemə təsir etmir. " + SIM_CMDS.length + " komanda interaktiv işləyir (sed, awk, cut, sort, uniq, tr, tree, ln, systemctl, journalctl, ss, crontab daxil); real şəbəkə/paket komandaları izah verir.";
    note.appendChild(np); host.appendChild(note);

    var chips = document.createElement("div"); chips.className = "chip-bar"; chips.style.marginBottom = "12px";
    ["ls -la", "nano qeyd.txt", "vim app.log", "bash deploy.sh", "chmod +x deploy.sh && ./deploy.sh", "tree", "ss -tulnp", "help", "reset"].forEach(function (cmdTxt) {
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
    var cTitle = document.createElement("span"); cTitle.className = "xs mono"; cTitle.textContent = "bash — simulyator (" + SIM_CMDS.length + " komanda)";
    chrome.appendChild(dots); chrome.appendChild(cTitle);

    var screen = document.createElement("div"); screen.className = "term-screen";
    var log = document.createElement("div"); log.className = "term-log"; log.setAttribute("aria-live", "polite");
    var row = document.createElement("form"); row.className = "term-input-row";
    var promptEl = document.createElement("span"); promptEl.className = "term-prompt";
    var input = document.createElement("input"); input.type = "text"; input.className = "term-input";
    input.placeholder = "Komanda yaz (məs: tree, sed, ss -tulnp)"; input.setAttribute("aria-label", "Linux terminal girişi");
    input.setAttribute("autocomplete", "off"); input.setAttribute("spellcheck", "false");
    row.appendChild(promptEl); row.appendChild(input);
    screen.appendChild(log); screen.appendChild(row);
    var hintBar = document.createElement("div"); hintBar.className = "xs muted mono";
    hintBar.style.marginTop = "6px";
    hintBar.textContent = "Qısayollar: Ctrl+C ləğv · Ctrl+Z dondur · Ctrl+L təmizlə · Ctrl+U sətri sil · Ctrl+W sözü sil · Tab tamamla · ↑/↓ tarixçə";
    left.appendChild(chrome); left.appendChild(screen); left.appendChild(hintBar);

    var nanoBox = document.createElement("div"); nanoBox.className = "card stack"; nanoBox.hidden = true; nanoBox.style.marginTop = "12px";
    var nanoHead = document.createElement("div"); nanoHead.className = "row-wrap"; nanoHead.style.justifyContent = "space-between";
    var nanoTitle = document.createElement("strong"); nanoTitle.className = "mono small";
    var nanoArea = document.createElement("textarea"); nanoArea.className = "term-input";
    nanoArea.style.width = "100%"; nanoArea.style.minHeight = "160px"; nanoArea.style.background = "var(--terminal-bg)";
    nanoArea.style.border = "1px solid var(--border)"; nanoArea.style.borderRadius = "var(--r-input)"; nanoArea.style.padding = "12px";
    nanoArea.setAttribute("aria-label", "Nano redaktor mətni");
    var nanoBtns = document.createElement("div"); nanoBtns.className = "row-wrap";
    var nanoSave = document.createElement("button"); nanoSave.type = "button"; nanoSave.className = "btn btn--primary btn--sm"; nanoSave.textContent = "Yadda saxla (Ctrl+O)";
    var nanoExit = document.createElement("button"); nanoExit.type = "button"; nanoExit.className = "btn btn--secondary btn--sm"; nanoExit.textContent = "Çıx (Ctrl+X)";
    nanoBtns.appendChild(nanoSave); nanoBtns.appendChild(nanoExit);
    nanoHead.appendChild(nanoTitle); nanoHead.appendChild(nanoBtns);
    nanoBox.appendChild(nanoHead); nanoBox.appendChild(nanoArea);
    left.appendChild(nanoBox);
    var editingPath = null;

    function openNano(filePath) {
      editingPath = filePath;
      var existing = getNode(st.fs, filePath);
      nanoTitle.textContent = "GNU nano (simulyator) — " + filePath.replace("/home/nadir", "~");
      nanoArea.value = existing && existing.type === "file" ? (existing.content || "") : "";
      nanoBox.hidden = false;
      nanoArea.focus();
    }
    function saveNano() {
      if (!editingPath) return;
      var pn = getParentAndName(st.fs, editingPath);
      if (pn && pn.parent && pn.parent.type === "dir") {
        var val = nanoArea.value.endsWith("\n") || !nanoArea.value ? nanoArea.value : (nanoArea.value + "\n");
        if (!pn.parent.children[pn.name]) pn.parent.children[pn.name] = { type: "file", mode: "644", owner: "nadir", group: "nadir", content: val };
        else pn.parent.children[pn.name].content = val;
        append("[nano] Yadda saxlanıldı: " + editingPath.replace("/home/nadir", "~"), "term-line--info");
        updateSide();
      }
    }
    function closeNano() { editingPath = null; nanoBox.hidden = true; input.focus(); }
    nanoSave.addEventListener("click", saveNano);
    nanoExit.addEventListener("click", closeNano);
    nanoArea.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "o") { e.preventDefault(); saveNano(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "x") { e.preventDefault(); closeNano(); }
    });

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
      renderTree(getNode(st.fs, "/home/nadir"), "nadir", "", lines, 0, null);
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
      if (res.reset) { st = createSession(); closeNano(); }
      if (res.out) append(res.out.replace(/\n$/, ""));
      if (res.err) append(res.err.replace(/\n$/, ""), "term-line--err");
      if (res.editFile) openNano(res.editFile);
      updateSide();
    }

    row.addEventListener("submit", function (e) { e.preventDefault(); submit(); });
    input.addEventListener("keydown", function (e) {
      if (e.ctrlKey && !e.metaKey && !e.altKey) {
        var k = e.key.toLowerCase();
        if (k === "c") {
          if (input.selectionStart !== input.selectionEnd) return;
          e.preventDefault();
          append(promptEl.textContent + " " + input.value + "^C", "term-line--cmd");
          input.value = "";
          hIdx = -1;
          return;
        }
        if (k === "z") {
          e.preventDefault();
          var jobName = input.value.trim() || "task";
          st.stoppedJobs = st.stoppedJobs || [];
          st.stoppedJobs.push(jobName);
          append(promptEl.textContent + " " + input.value + "^Z", "term-line--cmd");
          append("[" + st.stoppedJobs.length + "]+  Stopped                 " + jobName + "  (jobs / fg ilə yoxla)", "term-line--info");
          input.value = "";
          hIdx = -1;
          return;
        }
        if (k === "l") {
          e.preventDefault();
          log.textContent = "";
          return;
        }
        if (k === "d") {
          e.preventDefault();
          if (!input.value) {
            append("logout (simulyatoru sıfırlamaq üçün 'reset' yaz)", "term-line--info");
          }
          return;
        }
        if (k === "u") {
          e.preventDefault();
          input.value = input.value.slice(input.selectionStart || 0);
          input.setSelectionRange(0, 0);
          return;
        }
        if (k === "w") {
          e.preventDefault();
          var pos = input.selectionStart || 0;
          var before = input.value.slice(0, pos).replace(/\s+$/, "").replace(/\S+$/, "");
          var after = input.value.slice(pos);
          input.value = before + after;
          input.setSelectionRange(before.length, before.length);
          return;
        }
      }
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
        var rawVal = input.value;
        var hasTrailingSpace = /\s$/.test(rawVal);
        var parts = rawVal.trimStart().split(/\s+/);
        var completingCmd = parts.length === 1 && !hasTrailingSpace;

        function commonPrefix(list) {
          if (!list.length) return "";
          var p = list[0];
          for (var i = 1; i < list.length; i++) {
            while (list[i].indexOf(p) !== 0 && p.length) p = p.slice(0, -1);
          }
          return p;
        }

        if (completingCmd) {
          var prefix = parts[0];
          var pool = KNOWN_CMDS.concat(Object.keys(st.aliases || {}))
            .filter(function (v, i, arr) { return arr.indexOf(v) === i; });
          var matches = pool.filter(function (c) { return c.indexOf(prefix) === 0; }).sort();
          if (matches.length === 1) {
            input.value = matches[0] + " ";
          } else if (matches.length > 1) {
            var cp = commonPrefix(matches);
            if (cp.length > prefix.length) input.value = cp;
            else {
              append(promptEl.textContent + " " + rawVal, "term-line--cmd");
              append(matches.join("  "), "term-line--info");
            }
          }
        } else {
          var lastTok = hasTrailingSpace ? "" : parts[parts.length - 1];
          var slashIdx = lastTok.lastIndexOf("/");
          var dirPrefix = slashIdx === -1 ? "" : lastTok.slice(0, slashIdx + 1);
          var namePrefix = slashIdx === -1 ? lastTok : lastTok.slice(slashIdx + 1);
          var dirPath = dirPrefix ? normPath(st.cwd, dirPrefix) : st.cwd;
          var dirNode = getNode(st.fs, dirPath);
          if (dirNode && dirNode.type === "dir") {
            var names = Object.keys(dirNode.children).sort().filter(function (nm) {
              if (nm[0] === "." && (!namePrefix || namePrefix[0] !== ".")) return false;
              return nm.indexOf(namePrefix) === 0;
            });
            var baseBefore = hasTrailingSpace ? rawVal : rawVal.slice(0, rawVal.length - lastTok.length);
            if (names.length === 1) {
              var only = names[0];
              var isDir = dirNode.children[only].type === "dir";
              input.value = baseBefore + dirPrefix + only + (isDir ? "/" : " ");
            } else if (names.length > 1) {
              var ncp = commonPrefix(names);
              if (ncp.length > namePrefix.length) {
                input.value = baseBefore + dirPrefix + ncp;
              } else {
                append(promptEl.textContent + " " + rawVal, "term-line--cmd");
                append(names.map(function (nm) { return nm + (dirNode.children[nm].type === "dir" ? "/" : ""); }).join("  "), "term-line--info");
              }
            }
          }
        }
      }
    });

    append("Linux Zero to Hero Virtual Terminal — başlamaq üçün 'help' yaz və ya yuxarıdakı çipə toxun.", "term-line--info");
    updateSide();
  }

  LG.terminal = { createSession: createSession, runCommand: runCommand, mountTerminal: mountTerminal, SIM_CMDS: SIM_CMDS, INFO_ONLY_CMDS: INFO_ONLY_CMDS };
})();
