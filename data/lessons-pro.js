/* ZERO TO HERO LINUX — Bash Skript, Cron, Loglar & Hardening (Dərs 25–32) */
window.LinuxGuide = window.LinuxGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.LinuxGuide.sections.push(
  { id: "bash", title: "6. Bash Skript & Avtomatlaşdırma", order: 7, tag: "Pro", description: "Shebang, dəyişənlər, şərtlər, döngülər, cron və ENV dəyişənləri." },
  { id: "ops", title: "7. Production & Admin Pro", order: 8, tag: "Pro", description: "journalctl, tmux, nohup, hardening və real server checklist." }
);

(function () {
  var L = window.LinuxGuide.lessons;
  function add(o) { o.track = "Pro"; L.push(o); }

  add({
    id: 25, sectionId: "bash", sectionTitle: "6. Bash Skript & Avtomatlaşdırma", title: "İlk Bash Skripti (#!/bin/bash)", readTime: "6 dəq", difficulty: "Orta",
    goals: ["#!/bin/bash və set -euo pipefail başlığını yazacaqsan.", "Dəyişənləri dırnaqda (\"$VAR\") istifadə etməyin vacibliyini biləcəksən."],
    explanation: ["Eyni 5–10 komandanı hər gün təkrar yazmaq əvəzinə onları bir `.sh` faylına yığıb `chmod +x` ilə icra edilən proqrama çeviririk."],
    analogy: { title: "Həyatdan bənzətmə: Makro / resept", body: "Bash skripti addımları bir dəfə yazılmış avtomatik reseptdir." },
    glossary: [{ term: "Shebang (#!)", def: "Skriptin hansı interpretatorla (məs: /bin/bash) işləyəcəyini bildirir." }, { term: "set -euo pipefail", def: "Xəta olan kimi skripti dayandıran təhlükəsiz rejim." }],
    syntax: "#!/bin/bash\nset -euo pipefail\nNAME=\"Nadir\"\necho \"Salam, $NAME!\"",
    flags: [{ flag: "set -e", desc: "Hər hansı komanda uğursuz olsa skript dayanır.", example: "set -e" }, { flag: "\"$VAR\"", desc: "Boşluqlu dəyişənlərin qırılmasını önləyir.", example: "echo \"$NAME\"" }],
    examples: [{ title: "1. Tarixli backup skripti", code: "#!/bin/bash\nset -euo pipefail\nSTAMP=$(date +%F)\ntar -czf \"backup-$STAMP.tar.gz\" ./app", note: "Hər gün unikal adlı backup faylı yaradır." }],
    mistakes: [{ problem: "NAME = \"Nadir\" (bərabərlik ətrafında boşluq)", solution: "Bash-da boşluq olmaz: NAME=\"Nadir\"." }],
    task: { title: "Tapşırıq: Shebang", prompt: "Bash skriptinin ilk sətrində nə yazılmalıdır?", hint: "#!/bin/bash", answer: "#!/bin/bash" },
    summary: ["#!/bin/bash + set -euo pipefail + \"$VAR\" qızıl standartdır."]
  });

  add({
    id: 26, sectionId: "bash", sectionTitle: "6. Bash Skript & Avtomatlaşdırma", title: "Şərtlər (if) və Döngülər (for)", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Faylın varlığını [ -f file ] ilə yoxlayacaqsan.", "for f in *.log döngüsü ilə kütləvi əməliyyat edəcəksən."],
    explanation: ["Bash skriptlərini ağıllı edən if/else və for döngüləridir. Diqqət: `[` və `]` mötərizələrinin yanında həmişə boşluq olmalıdır!"],
    analogy: { title: "Həyatdan bənzətmə: Konveyer yoxlaması", body: "Əgər fayl varsa backup et, yoxdursa xəbərdarlıq ver." },
    glossary: [{ term: "-f / -d", def: "-f = fayl var, -d = qovluq var." }],
    syntax: "if [ -f \"app.log\" ]; then\n  echo \"Tapıldı\"\nfi\n\nfor f in *.log; do\n  echo \"$f\"\ndone",
    flags: [{ flag: "-f", desc: "Adi faylın mövcudluğunu yoxlayır.", example: "[ -f .env ]" }, { flag: "-d", desc: "Qovluğun mövcudluğunu yoxlayır.", example: "[ -d ./dist ]" }],
    examples: [{ title: "1. Bütün .log fayllarının sətir sayı", code: "for f in *.log; do\n  echo \"$f: $(wc -l < \"$f\") sətir\"\ndone", note: "Tək bir döngü ilə onlarla faylı analiz edir." }],
    mistakes: [{ problem: "if [$a = 1]; then (boşluqsuz)", solution: "if [ \"$a\" = \"1\" ]; then şəklində boşluq qoy." }],
    task: { title: "Tapşırıq: Qovluq yoxlaması", prompt: "dist qovluğunun mövcud olduğunu yoxlayan Bash şərtini yaz.", hint: "[ -d dist ]", answer: "if [ -d dist ]; then echo \"Var\"; fi" },
    summary: ["[ -f ] fayl, [ -d ] qovluq yoxlayır; mötərizə kənarlarında boşluq mütləqdir."]
  });

  add({
    id: 27, sectionId: "bash", sectionTitle: "6. Bash Skript & Avtomatlaşdırma", title: "Cron — Planlaşdırılmış İşlər", readTime: "6 dəq", difficulty: "Orta",
    goals: ["5 ulduzlu cron vaxt formatını oxuyub yaza biləcəksən.", "crontab -e və -l ilə avtomatik backup quracaqsan."],
    explanation: ["Cron müəyyən vaxtda (hər gecə 03:00, hər 5 dəqiqədən bir) skriptini özü işə salır. Sıra: dəqiqə saat gün ay həftə_günü."],
    analogy: { title: "Həyatdan bənzətmə: Zəngli saat", body: "Cron serverin avtomatik zəngli saatıdır — sən yatarkən də backup alır." },
    glossary: [{ term: "crontab -e", def: "İstifadəçinin cron cədvəlini redaktə edir." }],
    syntax: "# dəq saat gün ay həftə  komanda\n0 3 * * * /home/nadir/backup.sh >> /var/log/backup.log 2>&1",
    flags: [{ flag: "*/5 * * * *", desc: "Hər 5 dəqiqədən bir.", example: "*/5 * * * *" }, { flag: "0 3 * * *", desc: "Hər gün gecə saat 03:00-da.", example: "0 3 * * *" }],
    examples: [{ title: "1. Cron siyahısına baxmaq", code: "crontab -l", note: "Skriptlərdə həmişə tam yol (/usr/bin/..., /home/...) yaz." }],
    mistakes: [{ problem: "Nisbi yol (./backup.sh) yazmaq", solution: "Cron-da tam yol yaz və PATH məsələlərindən qaç." }],
    task: { title: "Tapşırıq: Hər gecə 02:30", prompt: "Hər gün gecə saat 02:30 üçün 5 sahəli cron ifadəsini yaz.", hint: "30 2 * * *", answer: "30 2 * * *" },
    summary: ["dəqiqə saat gün ay həftə_günü — və həmişə tam yol + log!"]
  });

  add({
    id: 28, sectionId: "bash", sectionTitle: "6. Bash Skript & Avtomatlaşdırma", title: "Environment Dəyişənləri və PATH", readTime: "5 dəq", difficulty: "Orta",
    goals: ["export, env və echo $PATH məntiqini biləcəksən.", ".bashrc-yə daimi PATH və alias əlavə edəcəksən."],
    explanation: ["Terminala `ls` yazanda Linux onun harada olduğunu $PATH siyahısındakı qovluqlarda axtarır. Gizli açarları koda deyil, environment dəyişənlərinə yazırıq."],
    analogy: { title: "Həyatdan bənzətmə: Telefon sürətli yığım", body: "PATH Linux-un proqramları avtomatik tapdığı ünvan kitabçasıdır." },
    glossary: [{ term: "alias", def: "Uzun komanda üçün qısa ad (məs: alias ll='ls -lah')." }],
    syntax: "echo $PATH\nexport API_MODE=prod\nalias ll='ls -lah'",
    flags: [{ flag: "env", desc: "Bütün aktiv environment dəyişənlərini göstərir.", example: "env | grep PATH" }, { flag: "export", desc: "Dəyişəni alt proseslərə də ötürür.", example: "export NODE_ENV=production" }],
    examples: [{ title: "1. .bashrc dəyişikliyini tətbiq etmək", code: "echo \"alias ll='ls -lah'\" >> ~/.bashrc\nsource ~/.bashrc", note: "Terminalı bağlayıb açmadan aktiv olur." }],
    mistakes: [{ problem: "Dəyişəni yalnız cari sessiyada export edib reboot sonrası itirmək", solution: "Daimi olması üçün ~/.bashrc və ya systemd EnvironmentFile istifadə et." }],
    task: { title: "Tapşırıq: Qovluq axtarış yolu", prompt: "Linux-un komandaları axtardığı PATH dəyişənini çap et.", hint: "echo $PATH", answer: "echo $PATH" },
    summary: ["export cari sessiyada, ~/.bashrc isə daimi saxlayır."]
  });

  add({
    id: 29, sectionId: "ops", sectionTitle: "7. Production & Admin Pro", title: "journalctl — Sistem Loq Analizi", readTime: "6 dəq", difficulty: "İrəli",
    goals: ["journalctl -u nginx ilə tək servisin loqunu oxuyacaqsan.", "-p err və --since today ilə xətaları anında süzəcəksən."],
    explanation: ["Systemd ilə işləyən bütün servislərin loqları vahid journalda toplanır. journalctl ilə istənilən vaxt aralığına və xəta səviyyəsinə görə filtr edə bilərsən."],
    analogy: { title: "Həyatdan bənzətmə: Qara qutu", body: "journalctl serverin uçuş qeyd cihazıdır — qəza zamanı nə baş verdiyini dəqiq göstərir." },
    glossary: [{ term: "-u (unit)", def: "Konkret systemd servis adını seçir (nginx, ssh, docker)." }],
    syntax: "sudo journalctl -u nginx -n 50\nsudo journalctl -p err --since today",
    flags: [{ flag: "-u name", desc: "Yalnız həmin servisin loqları.", example: "-u ssh" }, { flag: "-f", desc: "Canlı izləmə (tail -f kimi).", example: "journalctl -u nginx -f" }, { flag: "-p err", desc: "Yalnız error və daha kritik mesajlar.", example: "-p err" }],
    examples: [{ title: "1. Son boot xətaları", code: "sudo journalctl -b -p err", note: "Server açılışında nəyin yıxıldığını göstərir." }],
    mistakes: [{ problem: "Bütün journalı filtrsiz açmaq", solution: "Həmişə -u, -n və ya --since ilə daralt." }],
    task: { title: "Tapşırıq: SSH loqu", prompt: "ssh servisinin son 20 loq sətrini göstərən komandanı yaz.", hint: "journalctl -u ssh -n 20", answer: "sudo journalctl -u ssh -n 20" },
    summary: ["journalctl -u <servis> -n 50 -f ən sürətli diaqnostika yoludur."]
  });

  add({
    id: 30, sectionId: "ops", sectionTitle: "7. Production & Admin Pro", title: "tmux və Arxa Plan İşləri (&, nohup)", readTime: "6 dəq", difficulty: "İrəli",
    goals: ["İnternet kəsiləndə uzun işlərin dayanmaması üçün tmux istifadə edəcəksən.", "Arxa plan işlərini jobs, fg və nohup ilə idarə edəcəksən."],
    explanation: ["SSH ilə serverə qoşulub 2 saatlıq backup və ya import başladanda internet kəsilsə, proses yarımçıq qalır. tmux sessiyası serverdə canlı qalır — sonra qoşulub qaldığın yerdən davam edirsən."],
    analogy: { title: "Həyatdan bənzətmə: Ekranı söndürüb işə davam etmək", body: "tmux serverdə yaşayan virtual iş masasıdır." },
    glossary: [{ term: "Detach (Ctrl+B, D)", def: "tmux sessiyasını öldürmədən ayrılmaq." }],
    syntax: "tmux new -s deploy\ntmux ls\ntmux attach -t deploy\nnohup ./task.sh > task.log 2>&1 &",
    flags: [{ flag: "tmux new -s", desc: "Adlı yeni sessiya açır.", example: "tmux new -s work" }, { flag: "tmux attach -t", desc: "Mövcud sessiyaya geri qoşulur.", example: "tmux attach -t work" }],
    examples: [{ title: "1. Sessiyadan ayrılıb qayıtmaq", code: "# İçəridə: Ctrl+B, sonra D\ntmux ls\ntmux attach -t deploy", note: "İnternet getsə də proses işləməyə davam edir." }],
    mistakes: [{ problem: "Uzun miqrasiyanı adi SSH pəncərəsində buraxmaq", solution: "Həmişə tmux içində başlat." }],
    task: { title: "Tapşırıq: Sessiya siyahısı", prompt: "Açıq tmux sessiyalarını göstərən komandanı yaz.", hint: "tmux ls", answer: "tmux ls" },
    summary: ["Uzun server işi = tmux və ya nohup."]
  });

  add({
    id: 31, sectionId: "ops", sectionTitle: "7. Production & Admin Pro", title: "Linux Hardening & Təhlükəsizlik", readTime: "6 dəq", difficulty: "İrəli",
    goals: ["SSH root loginini bağlamaq və parol girişini söndürməyin vacibliyini biləcəksən.", "fail2ban, avtomatik yeniləmə və minimum icazə prinsipini tətbiq edəcəksən."],
    explanation: ["İnternetə açıq hər serverə ilk dəqiqələrdən botlar SSH parolu sınayır. Əsas 4 qalxan: SSH key only, root login bağlı, UFW firewall və müntəzəm təhlükəsizlik yeniləmələri."],
    analogy: { title: "Həyatdan bənzətmə: Zirehli qapı + kamera", body: "SSH açarı zirehli qapı, fail2ban isə dəfələrlə səhv vuranı bloklayan mühafizədir." },
    glossary: [{ term: "fail2ban", def: "Çoxlu uğursuz SSH cəhdindən sonra IP-ni müvəqqəti bloklayır." }],
    syntax: "# /etc/ssh/sshd_config\nPermitRootLogin no\nPasswordAuthentication no",
    flags: [{ flag: "PermitRootLogin no", desc: "Birbaşa root SSH girişini bağlayır.", example: "PermitRootLogin no" }, { flag: "PasswordAuthentication no", desc: "Yalnız SSH açarı qəbul edir.", example: "PasswordAuthentication no" }],
    examples: [{ title: "1. SSH konfiqini yoxlayıb tətbiq etmək", code: "sudo sshd -t && sudo systemctl reload ssh", note: "Köçürmədən əvvəl ikinci terminalda yeni açarla girişi mütləq yoxla!" }],
    mistakes: [{ problem: "SSH açar girişini test etmədən PasswordAuthentication no etmək", solution: "Özünü serverdən kilidləyə bilərsən; əvvəl ikinci sessiyada yoxla." }],
    task: { title: "Tapşırıq: SSH sintaksis testi", prompt: "SSH daemon konfiq faylını reload-dan əvvəl yoxlayan komandanı yaz.", hint: "sshd -t", answer: "sudo sshd -t" },
    summary: ["SSH key + no root login + UFW + fail2ban + updates."]
  });

  add({
    id: 32, sectionId: "ops", sectionTitle: "7. Production & Admin Pro", title: "Real Server Diaqnostika Ssenarisi", readTime: "7 dəq", difficulty: "İrəli",
    goals: ["Server yavaşlayanda və ya sayt yatanda ilk 6 komandalıq ardıcıllığı biləcəksən.", "Öyrəndiyin bütün Linux biliklərini vahid workflow-da birləşdirəcəksən."],
    explanation: ["Real işdə panika etmədən sistemli yoxlama apar: (1) uptime/load, (2) RAM (free -h), (3) Disk (df -h), (4) Proses (top/ps), (5) Port (ss -tulnp), (6) Log (journalctl / tail)."],
    analogy: { title: "Həyatdan bənzətmə: Həkim müayinəsi", body: "Əvvəl nəbz və təzyiq (CPU/RAM/Disk), sonra analizlər (port və loq)." },
    glossary: [{ term: "Load Average", def: "Son 1, 5 və 15 dəqiqədə CPU növbəsindəki orta iş yükü." }],
    syntax: "uptime\nfree -h\ndf -h\nss -tulnp\nsudo journalctl -p err -n 30",
    flags: [{ flag: "uptime", desc: "Serverin işləmə müddəti və load average.", example: "load average: 0.42, 0.35, 0.28" }],
    examples: [{ title: "1. 10 saniyəlik tam sağlamlıq yoxlaması", code: "uptime && free -h && df -h /", note: "İstənilən server probleminin başlanğıc nöqtəsidir." }],
    mistakes: [{ problem: "Loq oxumadan serveri kor-koranə reboot etmək", solution: "Reboot səbəbi gizlədir və problem yenidən qayıdır; əvvəl diaqnoz qoy." }],
    task: { title: "Tapşırıq: Yekun yoxlama", prompt: "Virtual terminalda bütün 5 interaktiv tapşırığı tamamla və chmod kalkulyatorunda 755 və 600 yarat!", hint: "mkdir, echo, grep, chmod", answer: "uptime && free -h && df -h" },
    summary: ["uptime → free -h → df -h → ss -tulnp → journalctl."]
  });
})();
