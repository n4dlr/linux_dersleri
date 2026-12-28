/* Linux Mini Testlər — 32 dərs × 5 sual = 160 sual */
window.LinuxGuide = window.LinuxGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };
(function () {
  var Q = window.LinuxGuide.quizzes;
  function q(text, opts, ans, exp) { return { q: text, options: opts, answer: ans, explanation: exp }; }

  Q[1] = [
    q("Linux-un əsas nüvəsi nə adlanır?", ["Kernel", "Browser", "Theme", "Alias"], 0, "Kernel avadanlıqla proqramları əlaqələndirir."),
    q("Ubuntu və Debian nədir?", ["Linux distributivləri", "Web brauzerlər", "SQL bazaları", "Şriftlər"], 0, "Eyni Linux kerneli üzərində qurulan distributivlərdir."),
    q("Kernel versiyasını və arxitekturanı göstərən əmr?", ["uname -a", "rm -a", "cd -a", "ls -u"], 0, "uname -a tam sistem xülasəsini verir."),
    q("Distributiv adını saxlayan fayl?", ["/etc/os-release", "/tmp/os.txt", "/var/name", "/home/os"], 0, "cat /etc/os-release ilə oxunur."),
    q("Serverlərdə niyə terminal üstün tutulur?", ["Sürətli və avtomatlaşdırılır", "Rəngsiz olduğu üçün", "İnternet istəmir", "Fayl silmir"], 0, "Skriptlər və uzaq idarə üçün idealdır.")
  ];
  Q[2] = [
    q("Promptun sonundakı $ işarəsi kimi bildirir?", ["Adi istifadəçi", "root", "Qonaq wifi", "Xəta"], 0, "$ adi istifadəçini, # isə root istifadəçisini göstərir."),
    q("Fayl adını avtomatik tamamlayan düymə?", ["Tab", "CapsLock", "Shift", "Insert"], 0, "Xətasız və sürətli yazmaq üçün vacibdir."),
    q("İşləyən əmri dərhal dayandıran kombinasiya?", ["Ctrl+C", "Ctrl+A", "Ctrl+S", "Ctrl+Z"], 0, "SIGINT siqnalı göndərir."),
    q("Yazılmış komanda tarixçəsini göstərən əmr?", ["history", "past", "logs", "back"], 0, "↑/↓ oxları ilə də keçmək olur."),
    q("Komandanın rəsmi təlimatını nə açır?", ["man <komanda>", "help-all", "doc-web", "info-win"], 0, "Çıxmaq üçün q düyməsini bas.")
  ];
  Q[3] = [
    q("Linux-da bütün fayl ağacı haradan başlayır?", ["/ (root)", "C:\\", "D:\\", "/home"], 0, "Ayrı disk hərfləri yoxdur."),
    q("Konfiqurasiya faylları əsasən haradadır?", ["/etc", "/tmp", "/dev", "/bin"], 0, "/etc/nginx, /etc/ssh kimi."),
    q("Sistem və servis loqları harada saxlanır?", ["/var/log", "/usr/bin", "/boot", "/lib"], 0, "Diaqnostika zamanı ilk bura baxılır."),
    q("İstifadəçinin ev qovluğunun qısayolu?", ["~", "@", "#", "%"], 0, "Adətən /home/<istifadəçi>."),
    q("/tmp qovluğunun xüsusiyyəti?", ["Müvəqqəti fayllar", "Parol bazası", "Kernel faylları", "Backup diski"], 0, "Restart zamanı təmizlənə bilər.")
  ];
  Q[4] = [
    q("Hazırkı qovluğun tam yolunu göstərən əmr?", ["pwd", "where", "dir", "path"], 0, "Print Working Directory."),
    q("Gizli (. ilə başlayan) faylları göstərən flag?", ["-a", "-r", "-p", "-k"], 0, "ls -la ən populyar birləşmədir."),
    q("Fayl ölçüsünü KB/MB/GB göstərən ls flag-ı?", ["-h", "-c", "-d", "-x"], 0, "Human-readable deməkdir."),
    q("Detallı siyahı (icazə, sahib, tarix) flag-ı?", ["-l", "-f", "-m", "-s"], 0, "ls -lh."),
    q(".env faylı adi ls-də niyə görünmür?", ["Nöqtə ilə başlayır (gizlidir)", "Silinib", "Şifrələnib", "Boşdur"], 0, "ls -a ilə görünür.")
  ];
  Q[5] = [
    q("Bir üst qovluğa keçən komanda?", ["cd ..", "cd .", "cd /", "cd -"], 0, ".. valideyn qovluqdur."),
    q("Əvvəl olduğun qovluğa qayıdan komanda?", ["cd -", "cd ..", "cd ~", "cd back"], 0, "İki qovluq arasında sürətli keçid."),
    q("Mütləq yol nə ilə başlayır?", ["/", ".", "~", "-"], 0, "Məsələn, /var/log."),
    q("Ev qovluğuna aparan komanda?", ["cd ~", "cd ..", "cd /etc", "cd /"], 0, "Tək cd yazmaq da eyni işi görür."),
    q("Boşluqlu qovluq adını necə yazırıq?", ["Dırnaqda \"My Dir\"", "Böyük hərflə", "Vergüllə", "Nöqtə ilə"], 0, "Yaxud \\ ilə escape edirik.")
  ];
  Q[6] = [
    q("İç-içə qovluqları tək əmrlə yaradan flag?", ["mkdir -p", "mkdir -r", "mkdir -x", "mkdir -l"], 0, "Valideyn qovluqları da yaradır."),
    q("Boş fayl yaradan komanda?", ["touch", "make", "new", "open"], 0, "touch qeyd.txt."),
    q("rm ilə silinən fayl zibil qutusuna düşürmü?", ["Xeyr, birbaşa silinir", "Bəli, Trash-ə gedir", "30 gün qalır", "Yalnız root-da"], 0, "Ona görə diqqətli olmaq lazımdır."),
    q("Silməzdən əvvəl təsdiq istəyən flag?", ["-i", "-f", "-q", "-v"], 0, "rm -i fayl.txt."),
    q("Qovluğu içindəkilərlə silmək üçün?", ["-r", "-c", "-n", "-s"], 0, "recursive deməkdir.")
  ];
  Q[7] = [
    q("Qovluq kopyalamaq üçün cp-yə hansı flag lazımdır?", ["-r", "-f", "-n", "-l"], 0, "cp -r src/ dest/."),
    q("Linux-da faylın adını dəyişən komanda?", ["mv", "ren", "cp", "ls"], 0, "mv kohne.txt yeni.txt."),
    q("Üstünə yazmazdan əvvəl soruşan flag?", ["-i", "-p", "-a", "-z"], 0, "mv -i / cp -i."),
    q("Konfiq dəyişməzdən əvvəl yaxşı vərdiş?", ["Ehtiyat .bak surəti", "Birbaşa silmək", "chmod 777", "Reboot"], 0, "cp file file.bak."),
    q("Nə edildiyini ekranda göstərən flag?", ["-v", "-q", "-e", "-t"], 0, "verbose deməkdir.")
  ];
  Q[8] = [
    q("Loq faylını canlı izləmək üçün əmr?", ["tail -f", "head -f", "cat -f", "ls -f"], 0, "Yeni sətirlər dərhal görünür."),
    q("Faylın ilk 10 sətrini göstərən əmr?", ["head -n 10", "tail -n 10", "cat -10", "top -10"], 0, "Defolt olaraq da 10 sətir verir."),
    q("Böyük faylı səhifə-səhifə oxumaq üçün?", ["less", "cat", "touch", "rm"], 0, "Terminalı doldurmur."),
    q("cat əmrində sətir nömrələrini göstərən flag?", ["-n", "-l", "-a", "-f"], 0, "cat -n app.log."),
    q("tail -f rejimindən çıxmaq üçün?", ["Ctrl+C", "Esc", "Enter", "Tab"], 0, "İzləməni dayandırır.")
  ];
  Q[9] = [
    q("Faylın sonuna silmədən əlavə edən operator?", [">>", ">", "|", "<"], 0, "Tək > köhnə məzmunu silir."),
    q("Xəta çıxışının (stderr) nömrəsi?", ["2", "0", "1", "3"], 0, "0=stdin, 1=stdout, 2=stderr."),
    q("İstəmədiyin xəta mesajını hara göndəririk?", ["2>/dev/null", ">/tmp/a", "| less", ">> home"], 0, "/dev/null qara dəlikdir."),
    q("stderr-i stdout ilə birləşdirən yazı?", ["2>&1", "1>&2", "2|1", "&>0"], 0, "Hər ikisini eyni loqa yazmaq üçün."),
    q("Tək > operatoru mövcud fayla nə edir?", ["Üzərinə sıfırdan yazır", "Sonuna artırır", "Zibilə atır", "Heç nə"], 0, "Loq üçün həmişə >> işlət.")
  ];
  Q[10] = [
    q("Bir komandanın çıxışını digərinə bağlayan simvol?", ["|", ">", "&", ";"], 0, "Pipe (boru) adlanır."),
    q("cat app.log | grep error | wc -l nə edir?", ["error sətirlərini sayır", "Faylı silir", "Arxiv yaradır", "Port açır"], 0, "3 alət zəncirdə işləyir."),
    q("Çıxışı fayla yazmaq üçün hansı işlədilir?", [">", "|", "-", "$"], 0, "| komandaya ötürür."),
    q("Unix fəlsəfəsinin əsas prinsipi?", ["Kiçik alətləri birləşdir", "Tək nəhəng proqram yaz", "GUI məcburidir", "Loq yazma"], 0, "Hər komanda bir işi əla görür."),
    q("Uzun ls çıxışının ilk 5 sətrini görmək üçün?", ["ls -la | head -n 5", "ls -la > 5", "ls -5", "head ls"], 0, "Pipe + head.")
  ];
  Q[11] = [
    q("grep-də böyük/kiçik hərf fərqini ləğv edən flag?", ["-i", "-n", "-v", "-c"], 0, "ignore case."),
    q("Uyğun sətrin nömrəsini göstərən flag?", ["-n", "-i", "-r", "-l"], 0, "grep -n TODO file."),
    q("Qovluq daxilində rekursiv axtarış flag-ı?", ["-r", "-f", "-p", "-s"], 0, "grep -rn söz ."),
    q("Fayldakı sətir sayını verən əmr?", ["wc -l", "wc -w", "lc -a", "grep -s"], 0, "line count."),
    q("Sözü OLMAYAN sətirləri göstərən grep flag-ı?", ["-v", "-x", "-z", "-k"], 0, "invert match.")
  ];
  Q[12] = [
    q("Fayl adına görə axtarış komandası?", ["find", "grep", "ls", "pwd"], 0, "grep mətn, find fayl axtarır."),
    q("Yalnız adi faylları seçən find şərti?", ["-type f", "-type d", "-only f", "-file"], 0, "-type d yalnız qovluqları verir."),
    q("100 MB-dan böyük faylları tapmaq üçün?", ["-size +100M", "-big 100", "-len 100", "-mb 100"], 0, "+ işarəsi 'böyükdür' deməkdir."),
    q("find . -name \"*.log\" zamanı dırnaq niyə lazımdır?", ["Shell genişləndirməsin deyə", "Rəng üçün", "Sürət üçün", "Şifrə üçün"], 0, "Düzgün alt qovluq axtarışı üçün."),
    q("7 gündən köhnə faylları tapan şərt?", ["-mtime +7", "-old 7", "-day 7", "-age 7"], 0, "Modification time.")
  ];
  Q[13] = [
    q("root istifadəçisinin UID nömrəsi?", ["0", "1", "100", "1000"], 0, "Tam sistem səlahiyyəti."),
    q("Tək bir əmri admin kimi işlədən komanda?", ["sudo", "root", "admin", "exec"], 0, "Təhlükəsiz yanaşmadır."),
    q("UID, GID və qrupları göstərən əmr?", ["id", "me", "who", "ls"], 0, "Qrup üzvlüklərini göstərir."),
    q("Daimi root işləmək niyə risklidir?", ["Səhv əmr sistemi poza bilər", "İnternet kəsilir", "Ekran qaranlıq olur", "Font dəyişir"], 0, "Minimum hüquq prinsipi."),
    q("Aktiv istifadəçi adını verən əmr?", ["whoami", "hostname", "pwd", "uname"], 0, "whoami.")
  ];
  Q[14] = [
    q("rwx icazəsinin cəmi rəqəmi?", ["7", "6", "5", "4"], 0, "4 + 2 + 1 = 7."),
    q("rwxr-xr-x oktal forması?", ["755", "644", "600", "777"], 0, "Sahib=7, qrup=5, digərləri=5."),
    q("SSH gizli açarı və .env üçün ən təhlükəsiz icazə?", ["600", "777", "755", "666"], 0, "Yalnız sahibi oxuyub yaza bilər."),
    q("Skripti icra edilən etmək üçün qısa əmr?", ["chmod +x f.sh", "chmod -r f.sh", "chown +x f.sh", "run f.sh"], 0, "Sonra ./f.sh ilə işlədilir."),
    q("chmod 777 niyə pisdir?", ["Hamıya yazma icazəsi verir", "Faylı silir", "RAM-ı doldurur", "SSH-ı bağlayır"], 0, "Təhlükəsizlik boşluğu yaradır.")
  ];
  Q[15] = [
    q("Fayl sahibini dəyişən komanda?", ["chown", "chmod", "chgrp", "mv"], 0, "chown user:group file."),
    q("Bütün alt fayllara rekursiv tətbiq flag-ı?", ["-R", "-r", "-a", "-f"], 0, "chown -R (böyük R)."),
    q("Ubuntu-da Nginx/PHP adətən hansı istifadəçi ilə işləyir?", ["www-data", "guest", "nobody", "user1"], 0, "Veb qovluq sahibliyi."),
    q("chmod ilə chown arasındakı fərq?", ["İcazə vs sahiblik", "Eyni şeydir", "Fayl vs qovluq", "Disk vs RAM"], 0, "İkisi birlikdə icazəni idarə edir."),
    q("İstifadəçi və qrup arasındakı ayırıcı?", [": (qoşa nöqtə)", ",", ";", "/"], 0, "nadir:nadir.")
  ];
  Q[16] = [
    q("Köhnə qrupları itirmədən yeni qrupa əlavə edən flag?", ["-aG", "-G", "-R", "-u"], 0, "a = append."),
    q("Şifrə dəyişən komanda?", ["passwd", "password", "chpass", "auth"], 0, "passwd."),
    q("Yeni qrup üzvlüyü nə vaxt qüvvəyə minir?", ["Yenidən login olanda", "1 il sonra", "Reboot-suz dərhal", "Heç vaxt"], 0, "Çıxıb yenidən girmək lazımdır."),
    q("sudo usermod -G docker nadir təhlükəsi?", ["Köhnə qruplar silinə bilər", "Disk silinir", "IP dəyişir", "Kernel pozulur"], 0, "Həmişə -aG yaz."),
    q("Hər adminə ayrı hesab açmaq niyə yaxşıdır?", ["Kim nə etdiyini izləmək olur", "RAM artır", "Rəng gözəldir", "SSH sürətlənir"], 0, "Audit və təhlükəsizlik.")
  ];
  Q[17] = [
    q("Bütün işləyən prosesləri göstərən əmr?", ["ps aux", "ls -p", "df -a", "id"], 0, "ps aux | grep nginx."),
    q("Defolt kill (15) siqnalı nədir?", ["SIGTERM", "SIGKILL", "SIGINT", "SIGSTOP"], 0, "Təmiz dayanma istəyir."),
    q("Məcburi dayandırma (9) siqnalı?", ["SIGKILL", "SIGTERM", "SIGHUP", "SIGCONT"], 0, "Yalnız proses donanda işlət."),
    q("Hər prosesin unikal nömrəsi?", ["PID", "UID", "GID", "TTL"], 0, "Process ID."),
    q("Canlı CPU/RAM və proses monitoru?", ["top / htop", "cat", "pwd", "touch"], 0, "Çıxmaq üçün q.")
  ];
  Q[18] = [
    q("Servisi downtime olmadan konfiq yeniləmək üçün?", ["reload", "stop", "kill", "disable"], 0, "systemctl reload nginx."),
    q("Boot-da avtomatik başlayıb indi də açan flag?", ["enable --now", "start --boot", "run --auto", "init"], 0, "Bir əmrdə ikisi də edilir."),
    q("Servis vəziyyətini yoxlayan komanda?", ["systemctl status", "systemctl list", "ps status", "service ls"], 0, "Son loq sətirlərini də göstərir."),
    q("Konfiq yoxlanmadan Nginx reload etmək?", ["Risklidir, əvvəl nginx -t", "Əla vərdişdir", "Daha sürətlidir", "Məcburidir"], 0, "sudo nginx -t && sudo systemctl reload nginx."),
    q("Linux-da müasir servis meneceri?", ["systemd", "cron", "grep", "tar"], 0, "systemctl ilə idarə olunur.")
  ];
  Q[19] = [
    q("Ubuntu/Debian paket meneceri?", ["apt", "dnf", "pacman", "apk"], 0, "sudo apt update && upgrade."),
    q("apt update nə edir?", ["Paket siyahısını yeniləyir", "Kerneli silir", "Fayl arxivləyir", "SSH açır"], 0, "Hələ paket quraşdırmır."),
    q("Fedora/RHEL paket meneceri?", ["dnf", "apt", "pacman", "brew"], 0, "RPM əsaslı sistemlər."),
    q("Arch Linux paket meneceri?", ["pacman", "apt", "dnf", "zypper"], 0, "pacman -Syu."),
    q("Paket quraşdırmaq üçün apt əmri?", ["sudo apt install <ad>", "apt get <ad>", "apt add <ad>", "apt run <ad>"], 0, "Rəsmi repo-dan endirir.")
  ];
  Q[20] = [
    q("Disk doluluğunu oxunaqlı göstərən əmr?", ["df -h", "du -a", "free -h", "ls -d"], 0, "GB/MB formatında."),
    q("Qovluqların cəmi ölçüsünü göstərən əmr?", ["du -sh *", "df -sh", "free -s", "ls -r"], 0, "Böyük qovluğu tapır."),
    q("RAM və Swap istifadəsini göstərən əmr?", ["free -h", "df -h", "uname -r", "ps -m"], 0, "Memory monitoru."),
    q("-h flag-ı bu əmrlərdə nə deməkdir?", ["human-readable", "hidden", "help", "hard"], 0, "KB/MB/GB."),
    q("No space left on device zamanı ilk addım?", ["df -h və du -sh", "Reboot", "chmod 777", "apt upgrade"], 0, "Kimin disk doldurduğunu tap.")
  ];
  Q[21] = [
    q(".tar.gz arxivi yaradan komanda?", ["tar -czvf", "tar -xzvf", "tar -tzvf", "zip -x"], 0, "c = create."),
    q(".tar.gz arxivini açan komanda?", ["tar -xzvf", "tar -czvf", "tar -dzvf", "tar -rzvf"], 0, "x = extract."),
    q("Açmadan arxivin siyahısına baxmaq üçün?", ["tar -tzvf", "tar -czvf", "tar -xzvf", "tar -lzvf"], 0, "t = list."),
    q("tar-da -z flag-ı nə edir?", ["gzip sıxışdırması", "Silir", "Şifrələyir", "Kopyalayır"], 0, ".tar.gz."),
    q("tar-da -f flag-ından sonra nə yazılır?", ["Arxiv fayl adı", "İstifadəçi", "Port", "Tarix"], 0, "Həmişə fayl adı ilə bitir.")
  ];
  Q[22] = [
    q("Açıq dinləyən portları göstərən müasir əmr?", ["ss -tulnp", "ip port", "df -p", "cat port"], 0, "netstat-ın müasir əvəzidir."),
    q("HTTP header və status kodu üçün curl flag-ı?", ["-I", "-d", "-o", "-u"], 0, "curl -I https://..."),
    q("Linux-da ping-i 4 paketlə məhdudlaşdıran flag?", ["-c 4", "-n 4", "-p 4", "-t 4"], 0, "Əks halda sonsuz davam edir."),
    q("IP ünvanlarını göstərən komanda?", ["ip a", "ls ip", "ps ip", "df ip"], 0, "ip addr qısasıdır."),
    q("ss -tulnp çıxışı boşdursa nə deməkdir?", ["Heç bir servis dinləmir", "Disk dolub", "CPU yanır", "SSH qırıqdır"], 0, "Servisi systemctl status ilə yoxla.")
  ];
  Q[23] = [
    q("Müasir və tövsiyə olunan SSH açar tipi?", ["ed25519", "md5", "sha1", "plain"], 0, "ssh-keygen -t ed25519."),
    q("Serverə hansı açar faylı yazılır?", ["Açıq (.pub)", "Gizli açar", "Hər ikisi", "Heç biri"], 0, "Gizli açar heç vaxt paylaşılmır."),
    q("Yalnız dəyişmiş faylları sürətli sinxron edən əmr?", ["rsync -avz", "cat", "touch", "grep"], 0, "Böyük layihələrdə çox sürətlidir."),
    q("SSH üzərindən şifrəli fayl kopyalama əmri?", ["scp", "ftp", "telnet", "http"], 0, "SSH portundan işləyir."),
    q("Fərqli SSH portuna qoşulma flag-ı?", ["-p PORT", "-P PORT", "-u PORT", "-k PORT"], 0, "ssh -p 2222 user@host.")
  ];
  Q[24] = [
    q("ufw enable etməzdən əvvəl hansı icazə məcburidir?", ["allow OpenSSH", "allow 3306", "allow 5432", "deny all"], 0, "Əks halda SSH əlaqən kəsilər."),
    q("HTTP və HTTPS portları hansılardır?", ["80 və 443", "21 və 22", "3306 və 5432", "8080 və 9000"], 0, "sudo ufw allow 80,443/tcp."),
    q("Aktiv firewall qaydalarını göstərən əmr?", ["sudo ufw status verbose", "ufw list", "ufw ps", "ufw ls"], 0, "Təsdiqləmək üçün."),
    q("Database portlarını internetə açmaq düzgündürmü?", ["Xeyr, daxili qalmalıdır", "Bəli, hamıya aç", "Yalnız root-da", "Məcburidir"], 0, "Brute-force hücumlarına açılır."),
    q("UFW-nin açılışı?", ["Uncomplicated Firewall", "Ultra File Writer", "Unix Fast Web", "User Firewall"], 0, "Ubuntu/Debian standart firewall.")
  ];
  Q[25] = [
    q("Bash skriptinin ilk sətri (shebang)?", ["#!/bin/bash", "//bash", "<?bash", "#bash"], 0, "Hansı shell-in icra edəcəyini bildirir."),
    q("Xəta olan kimi skripti dayandıran ayar?", ["set -euo pipefail", "set -x", "ignore errors", "try all"], 0, "Təhlükəsiz production standartı."),
    q("Bash-da dəyişən təyini hansıdır?", ["NAME=\"Nadir\"", "NAME = \"Nadir\"", "var NAME=\"Nadir\"", "let NAME"], 0, "Bərabərlik ətrafında boşluq olmaz."),
    q("Dəyişəni niyə dırnaqda (\"$VAR\") yazırıq?", ["Boşluqlu adlar qırılmasın", "Rəng üçün", "Sürət üçün", "Şifrə üçün"], 0, "Təhlükəsizlik və dəqiqlik."),
    q("Tarixi YYYY-MM-DD verən əmr?", ["date +%F", "date -a", "time +%D", "day now"], 0, "Backup adlarında idealdır.")
  ];
  Q[26] = [
    q("Faylın varlığını yoxlayan Bash testi?", ["[ -f file ]", "[ -d file ]", "[ -x file ]", "[ -n file ]"], 0, "-f = file."),
    q("Qovluğun varlığını yoxlayan Bash testi?", ["[ -d dir ]", "[ -f dir ]", "[ -r dir ]", "[ -w dir ]"], 0, "-d = directory."),
    q("if [ ... ] mötərizələri ilə bağlı qayda?", ["İçəridə boşluq mütləqdir", "Boşluq qadağandır", "Vergül qoyulur", "Nöqtə qoyulur"], 0, "Əks halda syntax error verir."),
    q("if blokunu bağlayan söz?", ["fi", "end", "done", "close"], 0, "if tərsinə = fi."),
    q("for döngüsünü bağlayan söz?", ["done", "fi", "end", "next"], 0, "for ... do ... done.")
  ];
  Q[27] = [
    q("Cron cədvəlini redaktə edən komanda?", ["crontab -e", "crontab -l", "cron run", "cron add"], 0, "e = edit, l = list."),
    q("Cron-da 5 sahənin sırası?", ["dəq saat gün ay həftə", "il ay gün saat dəq", "saat dəq gün", "gün saat dəq"], 0, "0 3 * * * = hər gecə 03:00."),
    q("Hər 5 dəqiqədən bir cron ifadəsi?", ["*/5 * * * *", "5 * * * *", "* 5 * * *", "0 5 * * *"], 0, "*/5 = hər 5."),
    q("Cron komandasında niyə tam yol yazırıq?", ["Minimal PATH ilə işləyir", "Daha rənglidir", "Qısadır", "Tələb deyil"], 0, "/home/user/backup.sh."),
    q("Aktiv cron işlərini göstərən əmr?", ["crontab -l", "crontab -e", "crontab -r", "cron ls"], 0, "l = list.")
  ];
  Q[28] = [
    q("Linux-un komandaları axtardığı dəyişən?", ["$PATH", "$HOME", "$USER", "$PWD"], 0, "echo $PATH."),
    q("Dəyişəni alt proseslərə ötürən əmr?", ["export", "local", "echo", "set"], 0, "export MODE=prod."),
    q(".bashrc dəyişikliyini dərhal tətbiq edən əmr?", ["source ~/.bashrc", "rm ~/.bashrc", "cat ~/.bashrc", "cd ~/.bashrc"], 0, "Yenidən login lazım deyil."),
    q("Uzun əmrə qısa ad vermək üçün?", ["alias", "export", "find", "grep"], 0, "alias ll='ls -lah'."),
    q("Aktiv environment dəyişənlərini göstərən əmr?", ["env", "ps", "df", "id"], 0, "env | grep PATH.")
  ];
  Q[29] = [
    q("Tək servisin systemd loqlarını açan əmr?", ["journalctl -u nginx", "journalctl -f", "cat nginx", "ls log"], 0, "-u = unit."),
    q("Yalnız xəta səviyyəli loqlar üçün flag?", ["-p err", "-e all", "-x err", "-f err"], 0, "priority = error."),
    q("Son boot zamanı xətaları göstərən əmr?", ["journalctl -b -p err", "journalctl -a", "dmesg -c", "boot err"], 0, "-b = current boot."),
    q("journalctl-də canlı izləmə flag-ı?", ["-f", "-l", "-d", "-r"], 0, "tail -f kimi."),
    q("Vaxt üzrə filtr flag-ı?", ["--since today", "--after now", "--time 1", "--day 0"], 0, "Çıxışı sürətlə daraldır.")
  ];
  Q[30] = [
    q("İnternet kəsiləndə sessiyanı qoruyan alət?", ["tmux", "nano", "cat", "chmod"], 0, "Serverdə canlı qalır."),
    q("tmux sessiyasından öldürmədən ayrılmaq?", ["Ctrl+B, sonra D", "Ctrl+C", "exit", "kill"], 0, "Detach deməkdir."),
    q("Açıq tmux sessiyalarını göstərən əmr?", ["tmux ls", "tmux ps", "tmux show", "tmux list"], 0, "Adlarını görürsən."),
    q("Sessiyaya yenidən qoşulmaq üçün?", ["tmux attach -t ad", "tmux open ad", "tmux join", "tmux go"], 0, "Qaldığın yerdən davam edir."),
    q("Terminal bağlananda da işləyən əmr?", ["nohup cmd &", "run cmd", "cat cmd", "bg only"], 0, "Çıxışı fayla yönləndir.")
  ];
  Q[31] = [
    q("Birbaşa root SSH girişini bağlayan ayar?", ["PermitRootLogin no", "AllowRoot yes", "RootMode off", "NoRoot true"], 0, "/etc/ssh/sshd_config."),
    q("Parol əvəzinə yalnız SSH açarı işlədən ayar?", ["PasswordAuthentication no", "UseKey false", "NoAuth yes", "KeyOnly 0"], 0, "Brute-force hücumlarını kəsir."),
    q("Çoxlu səhv SSH cəhdini bloklayan alət?", ["fail2ban", "htop", "tar", "grep"], 0, "Hücumçu IP-ni müvəqqəti ban edir."),
    q("SSH reload-dan əvvəl sintaksis testi?", ["sudo sshd -t", "ssh test", "systemctl check", "ufw test"], 0, "Səhv konfiq səni kənarda qoya bilər."),
    q("PasswordAuthentication no etməzdən əvvəl?", ["Açarla girişi 2-ci terminalda yoxla", "Reboot et", "UFW söndür", "Log sil"], 0, "Kilidlənməməyin yeganə qarantı.")
  ];
  Q[32] = [
    q("Load average və işləmə müddətini verən əmr?", ["uptime", "df", "ls", "pwd"], 0, "1, 5 və 15 dəq ortalaması."),
    q("Server problemində ilk düzgün addım?", ["Sistemli diaqnoz (CPU/RAM/Disk/Log)", "Kor-koranə reboot", "Faylları sil", "chmod 777"], 0, "Səbəbi tapmadan düzəltmək olmaz."),
    q("Açıq portları yoxlayan əmr?", ["ss -tulnp", "df -h", "free -h", "cat"], 0, "Servisin dinlədiyini təsdiqləyir."),
    q("Son boot xətaları üçün?", ["journalctl -p err", "uptime", "whoami", "touch"], 0, "Xəta mesajını dəqiq göstərir."),
    q("Diskin 100% dolmasını təsdiqləyən əmr?", ["df -h", "free -h", "uname -a", "id"], 0, "Sonra du -sh * ilə böyük qovluğu tap.")
  ];

  /* Yeni komandalar üçün əlavə suallar */
  Q[7].push(q("Simvolik link (symlink) yaratmaq üçün ln flag-ı?", ["-s", "-h", "-r", "-l"], 0, "ln -s hədəf link."));
  Q[8].push(q("İki fayl arasındakı fərqi unified formatda göstərən əmr?", ["diff -u", "cmp -a", "cat -d", "wc -d"], 0, "+ və - sətirləri ilə fərqi göstərir."));
  Q[9].push(q("Çıxışı eyni anda həm ekrana, həm fayla yazan əmr?", ["tee", "cut", "tr", "nl"], 0, "tee -a mövcud faylın sonuna əlavə edir."));
  Q[10].push(
    q("uniq-dən əvvəl niyə adətən sort işlədilir?", ["uniq yalnız ardıcıl təkrarları tutur", "uniq faylı silir", "sort icazə verir", "uniq yalnız rəqəm alır"], 0, "Ardıcıl olmayan təkrarları sort birləşdirir."),
    q("Kiçik hərfləri böyüyə çevirən tr nümunəsi?", ["tr 'a-z' 'A-Z'", "tr -r 'a-z'", "tr +upper", "tr -c 'A-Z'"], 0, "Giriş axınındakı simvolları əvəz edir.")
  );
  Q[11].push(q("sed-də bir sətirdəki bütün uyğunluqları əvəz edən bayraq?", ["g", "p", "n", "d"], 0, "s/kohne/yeni/g (global)."));
  Q[14].push(q("stat çıxışında Access sahəsi nəyi göstərir?", ["Oktal və simvolik icazəni", "CPU yüklənməsini", "IP ünvanını", "Kernel versiyasını"], 0, "stat -c '%a %n' yalnız oktalı verir."));
  Q[15].push(q("Faylın yalnız qrupunu dəyişən komanda?", ["chgrp", "chmod", "cat", "ln"], 0, "chgrp qrup fayl."));
  Q[17].push(q("Proses adına görə PID nömrəsini tapan komanda?", ["pgrep", "pwd", "df", "tar"], 0, "pgrep -a proses adını da göstərir."));
  Q[20].push(q("Disk və bölmələri ağac şəklində göstərən əmr?", ["lsblk", "free", "ps", "whoami"], 0, "Block devices siyahısı."));
  Q[28].push(q("Komandanın $PATH üzrə tam yolunu göstərən əmr?", ["which", "where-all", "cat", "echo"], 0, "which grep → /usr/bin/grep."));
})();
