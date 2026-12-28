/* ZERO TO HERO LINUX — İcazələr, Proseslər, Paketlər & Şəbəkə (Dərs 13–24) */
window.LinuxGuide = window.LinuxGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.LinuxGuide.sections.push(
  { id: "perms", title: "3. İstifadəçilər & İcazələr", order: 4, tag: "Sys", description: "sudo, whoami, id, chmod, chown, qruplar və istifadəçi idarəsi." },
  { id: "procs", title: "4. Proseslər & Systemd", order: 5, tag: "Sys", description: "ps, top, htop, kill siqnalları və systemctl servis idarəsi." },
  { id: "net", title: "5. Paketlər, Disk & Şəbəkə", order: 6, tag: "Sys", description: "apt/dnf, df/du/free, tar, ip/ping/ss/curl, SSH və UFW firewall." }
);

(function () {
  var L = window.LinuxGuide.lessons;
  function add(o) { o.track = "Sys"; L.push(o); }

  add({
    id: 13, sectionId: "perms", sectionTitle: "3. İstifadəçilər & İcazələr", title: "whoami, id və sudo", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["root və adi istifadəçi fərqini anlayacaqsan.", "sudo-dan yalnız lazım olan komandada istifadə edəcəksən."],
    explanation: ["Linux çoxistifadəçili sistemdir. Gündəlik işləri adi istifadəçi ilə et; yalnız sistem dəyişiklikləri (paket quraşdırmaq, servis yenidən başlatmaq) üçün sudo yaz."],
    analogy: { title: "Həyatdan bənzətmə: Master açar", body: "sudo evin master açarını yalnız 1 qapını açmaq üçün götürüb dərhal geri qoymaq kimidir." },
    glossary: [{ term: "UID 0", def: "root istifadəçisinin unikal identifikatoru." }, { term: "sudo", def: "Superuser Do — tək bir komandanı admin hüququ ilə icra edir." }],
    syntax: "whoami\nid\nsudo apt update",
    flags: [{ flag: "whoami", desc: "Hazırkı istifadəçi adını göstərir.", example: "nadir" }, { flag: "id", desc: "UID, GID və qrupları göstərir.", example: "uid=1000(nadir)" }, { flag: "sudo", desc: "Tək əmri admin səlahiyyəti ilə işlədir.", example: "sudo systemctl restart nginx" }],
    examples: [{ title: "1. İcazəni yoxlamaq", code: "id\ngroups", note: "Hansı qrupda (sudo, docker, www-data) olduğunu görürsən." }],
    mistakes: [{ problem: "Hər şeyi daimi root olaraq işlətmək", solution: "Səhv bir rm əmri bütün sistemi poza bilər; adi istifadəçi + sudo işlət." }],
    task: { title: "Tapşırıq: Kimliyini yoxla", prompt: "Virtual terminalda whoami və id əmrlərini sına.", hint: "id", answer: "id" },
    summary: ["Adi istifadəçi + lazım olanda sudo ən təhlükəsiz vərdişdir."]
  });

  add({
    id: 14, sectionId: "perms", sectionTitle: "3. İstifadəçilər & İcazələr", title: "chmod — İcazə Sistemi (755, 644)", readTime: "7 dəq", difficulty: "Orta",
    goals: ["r (4), w (2), x (1) məntiqini tam mənimsəyəcəksən.", "Skriptlərə +x, konfiqlərə 644, SSH açarına 600 verəcəksən."],
    explanation: ["Hər faylda 3 qrup var: Owner (sahib), Group (qrup), Other (digərləri). Hər qrup üçün Read=4, Write=2, Execute=1 toplanır: rwx=7, r-x=5, rw-=6, r--=4."],
    analogy: { title: "Həyatdan bənzətmə: Ev, ailə və qonaqlar", body: "755 = ev sahibi hər şeyi edir (7), ailə və qonaqlar oxuyub istifadə edir (5), amma dəyişə bilmir." },
    glossary: [{ term: "rwx (4+2+1)", def: "Read (oxu), Write (yaz), Execute (icra et)." }],
    syntax: "chmod 755 deploy.sh\nchmod +x script.sh\nchmod 600 ~/.ssh/id_ed25519",
    flags: [{ flag: "755", desc: "rwxr-xr-x — qovluqlar və icra edilən skriptlər üçün.", example: "chmod 755 deploy.sh" }, { flag: "644", desc: "rw-r--r-- — adi fayllar və HTML/CSS üçün.", example: "chmod 644 index.html" }, { flag: "600", desc: "rw------- — yalnız sahib (SSH açarı, .env).", example: "chmod 600 .env" }],
    examples: [{ title: "1. Skriptə icra icazəsi vermək", code: "chmod +x backup.sh\n./backup.sh", note: "İcazə kalkulyatorunu #aletler bölməsində canlı sına!" }],
    mistakes: [{ problem: "İcazə xətasında düşünmədən chmod 777 yazmaq", solution: "777 hamıya yazma icazəsi verir — böyük təhlükəsizlik riskidir! Uyğun minimum icazə (644/755) seç." }],
    task: { title: "Tapşırıq: İcazə hesabla", prompt: "rwxr-xr-x simvolik icazəsinin oktal (3 rəqəmli) qarşılığını yaz.", hint: "4+2+1=7, 4+1=5", answer: "755" },
    summary: ["Adi fayl = 644, skript/qovluq = 755, gizli açar = 600.", "777-dən uzaq dur!"]
  });

  add({
    id: 15, sectionId: "perms", sectionTitle: "3. İstifadəçilər & İcazələr", title: "chown və Qruplar", readTime: "5 dəq", difficulty: "Orta",
    goals: ["chown user:group ilə fayl sahibini dəyişəcəksən.", "Qovluqlar üçün -R (rekursiv) flag-ından düzgün istifadə edəcəksən."],
    explanation: ["Veb server (Nginx/PHP) faylları oxuya bilməyəndə tez-tez problem sahiblikdə olur. chown həm istifadəçini, həm qrupu eyni anda dəyişir."],
    analogy: { title: "Həyatdan bənzətmə: Tapşırıq qovluğunu təhvil vermək", body: "chown faylın üzərindəki 'kimin malıdır' etiketini yeniləyir." },
    glossary: [{ term: "www-data", def: "Debian/Ubuntu-da Nginx/Apache/PHP servis istifadəçisi." }],
    syntax: "sudo chown nadir:nadir fayl.txt\nsudo chown -R www-data:www-data /var/www/site",
    flags: [{ flag: "user:group", desc: "Həm sahibi, həm qrupu dəyişir.", example: "nadir:developers" }, { flag: "-R", desc: "Bütün alt fayl və qovluqlara tətbiq edir.", example: "chown -R" }],
    examples: [{ title: "1. Layihə sahibliyini almaq", code: "sudo chown -R $USER:$USER ./my-project", note: "Root ilə yaradılmış faylları düzəldir." }],
    mistakes: [{ problem: "chown -R / ... yazmaq", solution: "Yolu həmişə iki dəfə yoxla; səhv sahibliyi geri qaytarmaq çətindir." }],
    task: { title: "Tapşırıq: Sahib dəyişmə", prompt: "app.log faylının sahibini və qrupunu nadir:nadir edən əmri yaz.", hint: "sudo chown nadir:nadir", answer: "sudo chown nadir:nadir app.log" },
    summary: ["chmod = nə edə bilər, chown = kimə məxsusdur."]
  });

  add({
    id: 16, sectionId: "perms", sectionTitle: "3. İstifadəçilər & İcazələr", title: "İstifadəçi İdarəsi (useradd, usermod)", readTime: "5 dəq", difficulty: "Orta",
    goals: ["Yeni istifadəçi yaradıb şifrə təyin etməyi biləcəksən.", "usermod -aG ilə istifadəçini qrupa əlavə edəcəksən."],
    explanation: ["Production serverdə hər kəsə root parolu vermək əvəzinə hər kəs üçün ayrı istifadəçi hesabı açılır. Qrupa əlavə edəndə `-aG` (append!) yazmağı unutma."],
    analogy: { title: "Həyatdan bənzətmə: İşçi kartı", body: "usermod -aG docker nadir — kartına yeni otaq icazəsi əlavə edir, köhnələri silmir." },
    glossary: [{ term: "-aG (append Group)", def: "Mövcud qrupları silmədən yenisini əlavə edir." }],
    syntax: "sudo adduser aysel\nsudo usermod -aG sudo aysel\npasswd",
    flags: [{ flag: "-aG", desc: "Köhnə qrupları qoruyaraq yeni qrupa əlavə edir.", example: "usermod -aG docker nadir" }, { flag: "passwd", desc: "İstifadəçi şifrəsini dəyişir.", example: "passwd" }],
    examples: [{ title: "1. Docker qrupuna əlavə", code: "sudo usermod -aG docker $USER", note: "Qüvvəyə minməsi üçün çıxıb yenidən daxil ol." }],
    mistakes: [{ problem: "-a yazmadan usermod -G docker user etmək", solution: "-a olmadan köhnə qruplar (sudo daxil!) silinə bilər." }],
    task: { title: "Tapşırıq: Qrupa əlavə", prompt: "nadir istifadəçisini köhnə qrupları itirmədən sudo qrupuna əlavə et.", hint: "usermod -aG", answer: "sudo usermod -aG sudo nadir" },
    summary: ["Qrup əlavə edərkən həmişə -aG işlət."]
  });

  add({
    id: 17, sectionId: "procs", sectionTitle: "4. Proseslər & Systemd", title: "Proseslər: ps, top, htop və kill", readTime: "6 dəq", difficulty: "Orta",
    goals: ["İşləyən prosesləri ps aux və top/htop ilə görəcəksən.", "SIGTERM (15) və SIGKILL (9) fərqini biləcəksən."],
    explanation: ["Donan proqramı dayandırmaq üçün əvvəl PID nömrəsini tapıb `kill PID` (nəzakətli SIGTERM) göndər. Cavab verməzsə son çarə `kill -9 PID` (SIGKILL)."],
    analogy: { title: "Həyatdan bənzətmə: Qapını döymək vs işığı söndürmək", body: "SIGTERM 'işini yekunlaşdır və bağla' deyir; SIGKILL isə elektrik kəsintisidir." },
    glossary: [{ term: "PID", def: "Process ID — hər işləyən proqramın unikal nömrəsi." }],
    syntax: "ps aux | grep nginx\ntop\nkill 1234\nkill -9 1234",
    flags: [{ flag: "ps aux", desc: "Bütün işləyən proseslərin tam siyahısı.", example: "ps aux | grep node" }, { flag: "SIGTERM (15)", desc: "Təmiz dayanma siqnalı (defolt kill).", example: "kill 1234" }, { flag: "SIGKILL (9)", desc: "Dərhal məcburi dayandırma.", example: "kill -9 1234" }],
    examples: [{ title: "1. Müəyyən prosesin PID-ini tapmaq", code: "ps aux | grep python", note: "İkinci sütun PID nömrəsidir." }],
    mistakes: [{ problem: "İlk olaraq kill -9 işlətmək", solution: "Açıq fayllar və DB yarımçıq qala bilər; əvvəl adi kill (SIGTERM) sına." }],
    task: { title: "Tapşırıq: Proses yoxlama", prompt: "Virtual terminalda ps komandasını işə sal.", hint: "ps", answer: "ps" },
    summary: ["Əvvəl ps/top ilə PID tap, sonra kill (15), yalnız donanda kill -9."]
  });

  add({
    id: 18, sectionId: "procs", sectionTitle: "4. Proseslər & Systemd", title: "Systemd və systemctl Servisləri", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Servisi status, start, stop, restart, reload və enable ilə idarə edəcəksən.", "reload ilə restart fərqini biləcəksən."],
    explanation: ["Müasir Linux serverlərində (Ubuntu, Debian, Fedora) Nginx, MySQL, SSH və Docker servislərini systemd idarə edir."],
    analogy: { title: "Həyatdan bənzətmə: Avtopilot və pult", body: "start indi açır; enable isə server hər yenidən başlayanda avtomatik açılmasını təmin edir." },
    glossary: [{ term: "reload", def: "Servisi dayandırmadan (downtime-sız) konfiqi yenidən oxuyur." }],
    syntax: "sudo systemctl status nginx\nsudo systemctl restart nginx\nsudo systemctl enable --now nginx",
    flags: [{ flag: "status", desc: "Servisin vəziyyətini və son loqlarını göstərir.", example: "systemctl status ssh" }, { flag: "enable --now", desc: "Həm boot-da açılır, həm dərhal başlayır.", example: "enable --now docker" }],
    examples: [{ title: "1. Nginx konfiqini təhlükəsiz yeniləmək", code: "sudo nginx -t && sudo systemctl reload nginx", note: "Əvvəl sintaksis yoxlanır, sonra downtime olmadan reload edilir." }],
    mistakes: [{ problem: "start edib enable unutmaq", solution: "Server restart olanda servis qalxmır; enable --now işlət." }],
    task: { title: "Tapşırıq: Avtomatik başlama", prompt: "docker servisini həm indi başladan, həm boot-a əlavə edən komandanı yaz.", hint: "enable --now", answer: "sudo systemctl enable --now docker" },
    summary: ["status, reload, restart və enable --now gündəlik admin dəstidir."]
  });

  add({
    id: 19, sectionId: "net", sectionTitle: "5. Paketlər, Disk & Şəbəkə", title: "Paket Menecerləri: apt, dnf, pacman", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["Ubuntu/Debian-da apt update && apt upgrade axınını biləcəksən.", "Digər distributivlərdəki qarşılıqlarını tanıyacaqsan."],
    explanation: ["Linux-da proqramları internetdən .exe endirməklə yox, etibarlı rəsmi paket anbarlarından (repository) quraşdırırsan."],
    analogy: { title: "Həyatdan bənzətmə: Rəsmi mağaza", body: "apt Linux üçün təhlükəsiz və yoxlanmış App Store kimidir." },
    glossary: [{ term: "apt update", def: "Paket siyahısını yeniləyir (hələ heç nə quraşdırmır)." }],
    syntax: "sudo apt update && sudo apt upgrade -y\nsudo apt install curl git htop",
    flags: [{ flag: "apt update", desc: "Mövcud versiya siyahısını yeniləyir.", example: "sudo apt update" }, { flag: "apt install", desc: "Yeni paket quraşdırır.", example: "sudo apt install htop" }, { flag: "apt remove", desc: "Paketi silir.", example: "sudo apt remove nano" }],
    examples: [{ title: "1. Serverdə ilk yeniləmə", code: "sudo apt update && sudo apt install -y curl git ufw", note: "Təmiz serverdə standart ilk addımdır." }],
    mistakes: [{ problem: "apt update etmədən birbaşa install edib 404 almaq", solution: "Həmişə əvvəl apt update işlət." }],
    task: { title: "Tapşırıq: Paket siyahısı", prompt: "Ubuntu-da paket siyahısını yeniləyib git quraşdıran komandanı yaz.", hint: "apt update && apt install", answer: "sudo apt update && sudo apt install -y git" },
    summary: ["Debian/Ubuntu = apt, Fedora/RHEL = dnf, Arch = pacman."]
  });

  add({
    id: 20, sectionId: "net", sectionTitle: "5. Paketlər, Disk & Şəbəkə", title: "Disk və Yaddaş: df, du və free", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Diskin doluluğunu df -h ilə görəcəksən.", "Ən çox yer tutan qovluğu du -sh * və RAM-ı free -h ilə tapacaqsan."],
    explanation: ["Server yavaşlayanda və ya 'No space left on device' xətası çıxanda ilk 3 komanda df -h, du -sh * və free -h olur."],
    analogy: { title: "Həyatdan bənzətmə: Yanacaq göstəricisi", body: "df ümumi çəni, du hansı qovluğun ağır olduğunu, free isə RAM ehtiyatını göstərir." },
    glossary: [{ term: "Human-readable (-h)", def: "Bayt əvəzinə KB/MB/GB göstərir." }],
    syntax: "df -h\ndu -sh *\nfree -h",
    flags: [{ flag: "df -h", desc: "Disk bölmələrinin dolu/boş hissəsi.", example: "df -h" }, { flag: "du -sh *", desc: "Hər qovluğun cəmi ölçüsü.", example: "du -sh /var/log/*" }, { flag: "free -h", desc: "RAM və Swap istifadəsi.", example: "free -h" }],
    examples: [{ title: "1. Böyük qovluqları sıralamaq", code: "du -sh /var/* | sort -h", note: "Diski kimin doldurduğunu saniyələr içində tapır." }],
    mistakes: [{ problem: "-h yazmadan oxunmayan bayt rəqəmlərinə baxmaq", solution: "Həmişə df -h, free -h, du -sh yaz." }],
    task: { title: "Tapşırıq: Disk və RAM", prompt: "Virtual terminalda df -h və free -h komandalarını yoxla.", hint: "df -h", answer: "df -h" },
    summary: ["Disk = df -h / du -sh *, RAM = free -h."]
  });

  add({
    id: 21, sectionId: "net", sectionTitle: "5. Paketlər, Disk & Şəbəkə", title: "Arxivləmə: tar və gzip", readTime: "5 dəq", difficulty: "Orta",
    goals: ["tar -czvf ilə qovluğu sıxışdırıb arxivləyəcəksən.", "tar -xzvf ilə arxivi açacaqsan."],
    explanation: ["Backup və serverlər arası fayl daşımaq üçün Linux-da standart format `.tar.gz`-dir."],
    analogy: { title: "Həyatdan bənzətmə: Vakum çanta", body: "tar bütün paltarları bir qutuya yığır, gzip isə havasını çəkib kiçildir." },
    glossary: [{ term: "-czvf / -xzvf", def: "c=yarat, x=aç, z=gzip, v=göstər, f=fayl adı." }],
    syntax: "tar -czvf backup.tar.gz ./layihe\ntar -xzvf backup.tar.gz",
    flags: [{ flag: "-c", desc: "Yeni arxiv yaradır (create).", example: "-czvf" }, { flag: "-x", desc: "Arxivi açır (extract).", example: "-xzvf" }, { flag: "-z", desc: "gzip sıxışdırması işlədir.", example: ".tar.gz" }],
    examples: [{ title: "1. Arxivi açmadan içinə baxmaq", code: "tar -tzvf backup.tar.gz", note: "Faylları çıxarmadan siyahını göstərir." }],
    mistakes: [{ problem: "Səhvən -c və -x qarışdırıb mövcud arxivi boş faylla əzmək", solution: "Yaratmaq = c (create), açmaq = x (extract)." }],
    task: { title: "Tapşırıq: Arxiv aç", prompt: "data.tar.gz arxivini açan komandanı yaz.", hint: "tar -xzvf", answer: "tar -xzvf data.tar.gz" },
    summary: ["Yarat: tar -czvf | Aç: tar -xzvf | Bax: tar -tzvf."]
  });

  add({
    id: 22, sectionId: "net", sectionTitle: "5. Paketlər, Disk & Şəbəkə", title: "Şəbəkə: ip, ping, ss və curl", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Serverin IP ünvanını və açıq portlarını yoxlayacaqsan.", "curl -I ilə HTTP cavab başlıqlarını oxuyacaqsan."],
    explanation: ["Sayt açılmayanda problem şəbəkədədir, portdadır, yoxsa servisdə? ip a (IP), ping (əlaqə), ss -tulnp (açıq portlar) və curl (HTTP cavabı) bunu addım-addım göstərir."],
    analogy: { title: "Həyatdan bənzətmə: Telefon xətti testi", body: "ping 'eşidirsən?' deyir; ss -tulnp hansı qapıların açıq olduğunu göstərir." },
    glossary: [{ term: "ss -tulnp", def: "TCP/UDP üzrə dinləyən (LISTEN) portları və prosesləri göstərir." }],
    syntax: "ip a\nping -c 4 1.1.1.1\nss -tulnp\ncurl -I https://example.com",
    flags: [{ flag: "ss -tulnp", desc: "Açıq portları və sahib prosesi göstərir.", example: "ss -tulnp | grep 80" }, { flag: "curl -I", desc: "Yalnız HTTP status və header-ları göstərir.", example: "curl -I http://localhost:8080" }],
    examples: [{ title: "1. 8080 portunun açıq olub-olmadığını yoxlamaq", code: "ss -tulnp | grep 8080", note: "Heç nə çıxmırsa servis dinləmir." }],
    mistakes: [{ problem: "Sonsuz ping buraxmaq", solution: "Linux-da ping -c 4 yaz ki, 4 paketdən sonra dayansın." }],
    task: { title: "Tapşırıq: Açıq portlar", prompt: "TCP/UDP dinləyən portları göstərən komandanı yaz.", hint: "ss -tulnp", answer: "ss -tulnp" },
    summary: ["ip a → ping -c 4 → ss -tulnp → curl -I."]
  });

  add({
    id: 23, sectionId: "net", sectionTitle: "5. Paketlər, Disk & Şəbəkə", title: "SSH, SCP və rsync", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Uzaq serverə SSH açarı ilə parolsuz və təhlükəsiz qoşulacaqsan.", "scp / rsync ilə faylları şifrəli köçürəcəksən."],
    explanation: ["SSH (Secure Shell) uzaq Linux serverinə şifrəli terminal bağlantısıdır. Parol əvəzinə Ed25519 SSH açarı işlətmək həm daha təhlükəsiz, həm daha rahatdır."],
    analogy: { title: "Həyatdan bənzətmə: Şifrəli tunel", body: "SSH sənin kompüterinlə uzaq server arasında kənardan oxuna bilməyən tunel açır." },
    glossary: [{ term: "rsync -avz", def: "Yalnız dəyişmiş faylları sürətli sinxronlaşdırır." }],
    syntax: "ssh-keygen -t ed25519\nssh nadir@server-ip\nscp fayl.tar.gz nadir@server-ip:/tmp/",
    flags: [{ flag: "-t ed25519", desc: "Müasir və sürətli SSH açar növü.", example: "ssh-keygen -t ed25519" }, { flag: "-p PORT", desc: "Fərqli SSH portu ilə qoşulma.", example: "ssh -p 2222 user@ip" }],
    examples: [{ title: "1. Layihəni serverə rsync ilə ötürmək", code: "rsync -avz --delete ./dist/ nadir@server:/var/www/site/", note: "İkinci dəfə yalnız dəyişmiş fayllar gedir." }],
    mistakes: [{ problem: "id_ed25519 (gizli açarı) kiminləsə paylaşmaq", solution: "Yalnız .pub (açıq açar) serverə yazılır; gizli açar səndə qalır!" }],
    task: { title: "Tapşırıq: SSH açarı", prompt: "Ed25519 SSH açarı yaradan komandanı yaz.", hint: "ssh-keygen -t ed25519", answer: "ssh-keygen -t ed25519" },
    summary: ["SSH açarı = paroldan qat-qat təhlükəsiz.", "rsync = sürətli fayl sinxronu."]
  });

  add({
    id: 24, sectionId: "net", sectionTitle: "5. Paketlər, Disk & Şəbəkə", title: "UFW Firewall və Port Təhlükəsizliyi", readTime: "5 dəq", difficulty: "Orta",
    goals: ["ufw enable etməzdən əvvəl SSH-a icazə verməyi heç vaxt unutmayacaqsan.", "Yalnız 22, 80 və 443 portlarını açıq saxlayacaqsan."],
    explanation: ["Serveri internetə açanda lazımsız portları firewall ilə bağlamaq mütləqdir. Qızıl qayda: UFW-ni aktiv etməzdən əvvəl `sudo ufw allow OpenSSH` yaz, əks halda özün serverdən kənarda qalarsan!"],
    analogy: { title: "Həyatdan bənzətmə: Qapı mühafizəçisi", body: "Firewall qonaq siyahısında olmayan bütün portları avtomatik bağlayır." },
    glossary: [{ term: "UFW", def: "Uncomplicated Firewall — Ubuntu/Debian üçün sadə firewall." }],
    syntax: "sudo ufw allow OpenSSH\nsudo ufw allow 80,443/tcp\nsudo ufw enable\nsudo ufw status verbose",
    flags: [{ flag: "allow OpenSSH", desc: "22 (SSH) portuna icazə verir.", example: "sudo ufw allow OpenSSH" }, { flag: "status verbose", desc: "Aktiv qaydaları göstərir.", example: "sudo ufw status verbose" }],
    examples: [{ title: "1. Standart veb server qaydaları", code: "sudo ufw default deny incoming\nsudo ufw allow OpenSSH\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable", note: "Database (3306/5432) portlarını açma!" }],
    mistakes: [{ problem: "OpenSSH icazəsi vermədən ufw enable etmək", solution: "Mövcud SSH sessiyası qırıla bilər və yenidən girə bilməzsən." }],
    task: { title: "Tapşırıq: Veb portlar", prompt: "HTTP (80) və HTTPS (443) portlarına icazə verən UFW komandasını yaz.", hint: "ufw allow 80,443/tcp", answer: "sudo ufw allow 80,443/tcp" },
    summary: ["Həmişə əvvəl OpenSSH icazəsi, sonra ufw enable!"]
  });
})();
