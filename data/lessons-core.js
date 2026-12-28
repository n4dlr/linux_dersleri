/* ZERO TO HERO LINUX — Əsaslar, Fayl Sistemi & Mətn Axını (Dərs 1–12) */
window.LinuxGuide = window.LinuxGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.LinuxGuide.sections.push(
  { id: "start", title: "0. Sıfırdan Başlanğıc", order: 1, tag: "Core", description: "Linux, Terminal, Shell, fayl sistemi ağacı (/) və əsas naviqasiya." },
  { id: "files", title: "1. Fayl & Qovluq İdarəsi", order: 2, tag: "Core", description: "mkdir, touch, cp, mv, rm, cat, less, head və tail." },
  { id: "text", title: "2. Mətn, Axın & Axtarış", order: 3, tag: "Core", description: "Redirection (>, >>, 2>), Pipe (|), grep, wc və find." }
);

(function () {
  var L = window.LinuxGuide.lessons;
  function add(o) { o.track = "Core"; L.push(o); }

  add({
    id: 1, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "Linux nədir və niyə öyrənilir?", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["Linux əməliyyat sisteminin kernel və distributiv (distro) məntiqini anlayacaqsan.", "Server, bulud və Docker dünyasında Linux-un rolunu biləcəksən."],
    explanation: ["Linux — dünyanın əksər veb serverlərini, bulud infrastrukturunu, Android telefonlarını və container-ləri idarə edən açıq mənbəli əməliyyat sistemidir.", "Kernel əsas mühərrikdir; Ubuntu, Debian, Fedora, Arch kimi distributivlər isə bu mühərrikin üzərinə paket meneceri və alətlər əlavə edir."],
    analogy: { title: "Həyatdan bənzətmə: Mühərrik və avtomobil", body: "Linux kernel mühərrikdir. Ubuntu, Debian və Fedora isə eyni güclü mühərrikdən istifadə edən fərqli avtomobil modelləridir." },
    glossary: [{ term: "Kernel", def: "Avadanlıq (CPU, RAM, disk) ilə proqramlar arasındakı əsas nüvə." }, { term: "Distro", def: "Linux kernel + paket meneceri + sistem alətləri dəsti (Ubuntu, Debian)." }],
    syntax: "uname -a\ncat /etc/os-release",
    flags: [{ flag: "uname -a", desc: "Kernel adını, versiyasını və arxitekturasını göstərir.", example: "Linux host 6.x x86_64 GNU/Linux" }, { flag: "/etc/os-release", desc: "Distributiv adını və versiyasını saxlayır.", example: "cat /etc/os-release" }],
    examples: [
      { title: "1. Sistem və kernel haqqında məlumat", code: "uname -srm\ncat /etc/os-release | head -n 4", note: "Serverə ilk daxil olanda mühiti tanımaq üçün istifadə olunur." },
      { title: "2. Aktiv istifadəçi və host adı", code: "whoami && hostname", note: "Harada və kimin adından işlədiyini dərhal göstərir." }
    ],
    mistakes: [{ problem: "Windows/GUI vərdişi ilə Linux-da hər şeyi qrafik pəncərədə axtarmaq", solution: "Serverlərdə GUI yoxdur; terminal daha sürətli, dəqiq və avtomatlaşdırıla biləndir." }],
    task: { title: "Tapşırıq: Sistem yoxlaması", prompt: "Virtual terminalda uname -a yazıb kernel məlumatını oxu.", hint: "uname -a", answer: "uname -a" },
    summary: ["Kernel + alətlər = Linux distributivi.", "uname -a və /etc/os-release ilk diaqnostika əmrləridir."]
  });

  add({
    id: 2, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "Terminal, Shell və Prompt", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["Terminal ilə Shell (bash/zsh) arasındakı fərqi anlayacaqsan.", "Promptdakı user@host:path$ işarəsini və Tab/↑/Ctrl+C qısayollarını öyrənəcəksən."],
    explanation: ["Terminal pəncərədir; Shell (adətən Bash) isə sənin yazdığın komandaları oxuyub kernelə ötürən proqramdır.", "$ işarəsi adi istifadəçini, # işarəsi isə tam səlahiyyətli root istifadəçisini bildirir."],
    analogy: { title: "Həyatdan bənzətmə: Telefon və tərcüməçi", body: "Terminal telefon ekranıdır, Bash isə sənin əmrini sistemə çatdıran tərcüməçidir." },
    glossary: [{ term: "Shell (Bash)", def: "Mətn komandalarını şərh edən proqram." }, { term: "Prompt", def: "Komanda yazmağa hazır olan sətir: nadir@linux:~$." }],
    syntax: "echo \"Salam, Linux!\"\nclear\nhistory",
    flags: [{ flag: "Tab", desc: "Fayl və komanda adını avtomatik tamamlayır.", example: "cd Do<Tab>" }, { flag: "Ctrl+C", desc: "İşləyən prosesi dərhal dayandırır.", example: "Ctrl+C" }, { flag: "Ctrl+L", desc: "Ekranı təmizləyir (clear kimi).", example: "Ctrl+L" }],
    examples: [
      { title: "1. İlk komandalar", code: "echo \"Mən Linux öyrənirəm\"\ndate\nhistory", note: "↑ və ↓ oxları ilə əvvəlki komandalara qayıda bilərsən." },
      { title: "2. Komanda haqqında kömək", code: "man ls\nls --help | head -n 10", note: "man səhifəsindən çıxmaq üçün q düyməsini bas." }
    ],
    mistakes: [{ problem: "Səhvən uzun fayl adlarını əl ilə yazmaq", solution: "Həmişə Tab tamamlamasından istifadə et — həm sürətlidir, həm xətasız." }],
    task: { title: "Tapşırıq: Tarixçə", prompt: "Yazdığın son komandaları görmək üçün əmri daxil et.", hint: "history", answer: "history" },
    summary: ["$ = adi istifadəçi, # = root.", "Tab, ↑/↓, Ctrl+C və Ctrl+L gündəlik ən vacib qısayollardır."]
  });

  add({
    id: 3, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "Linux Fayl Sistemi Ağacı (/)", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["C:\\ diski əvəzinə vahid / (root) ağacını anlayacaqsan.", "/home, /etc, /var/log, /tmp və /usr qovluqlarının rolunu biləcəksən."],
    explanation: ["Linux-da C: və D: diskləri yoxdur — hər şey tək bir kök qovluqdan (/) başlayır. Başqa disklər də bu ağacın alt qovluqlarına mount edilir."],
    analogy: { title: "Həyatdan bənzətmə: Böyük bir ağac", body: "/ gövdədir. /home otaqların, /etc tənzimləmə qutusu, /var/log isə gündəlik qeyd dəftərləridir." },
    glossary: [{ term: "Root qovluq (/)", def: "Bütün fayl və qovluqların başlanğıc nöqtəsi." }, { term: "Home (~)", def: "İstifadəçinin şəxsi qovluğu (adətən /home/ad)." }],
    syntax: "ls /\nls /etc\nls /var/log",
    flags: [
      { flag: "/bin & /sbin", desc: "Əsas istifadəçi və admin komandaları.", example: "ls, cp, grep, ufw" },
      { flag: "/boot", desc: "Linux kernel (vmlinuz) və GRUB faylları.", example: "/boot/grub/grub.cfg" },
      { flag: "/dev", desc: "Aparat cihaz faylları (disk, null, tty).", example: "/dev/sda1, /dev/null" },
      { flag: "/etc", desc: "Sistem və servis konfiq faylları.", example: "/etc/nginx/nginx.conf" },
      { flag: "/home & /root", desc: "İstifadəçilərin (~) və root adminin ev qovluğu.", example: "/home/nadir" },
      { flag: "/lib", desc: "Sistem kitabxanaları (.so) və kernel modulları.", example: "/lib/modules" },
      { flag: "/opt", desc: "Əlavə 3-cü tərəf proqram paketləri.", example: "/opt/my-app" },
      { flag: "/proc & /sys", desc: "Canlı proses və kernel virtual məlumatı.", example: "/proc/meminfo" },
      { flag: "/srv & /var", desc: "Servis dataları, loqlar (/var/log), veb fayllar.", example: "/var/log/syslog" },
      { flag: "/tmp", desc: "Müvəqqəti fayllar (restart-da silinə bilər).", example: "/tmp/test.txt" },
      { flag: "/usr", desc: "Quraşdırılmış istifadəçi proqramları və sənədlər.", example: "/usr/bin/git" }
    ],
    examples: [
      { title: "1. Kök qovluğa baxmaq", code: "ls -la /", note: "Bütün sistem qovluqlarını görürsən." },
      { title: "2. Ev qovluğu qısayolu (~)", code: "echo $HOME\nls ~", note: "~ işarəsi həmişə sənin ev qovluğunu göstərir." }
    ],
    mistakes: [{ problem: "/ (root directory) ilə /root (admin ev qovluğu) qarışdırmaq", solution: "/ sistemin köküdür; /root isə yalnız root istifadəçisinin şəxsi qovluğudur." }],
    task: { title: "Tapşırıq: Log qovluğu", prompt: "Sistem loqlarının yerləşdiyi qovluğu ls ilə siyahıla.", hint: "/var/log", answer: "ls /var/log" },
    summary: ["Linux-da hər şey /-dən başlayır.", "/etc = konfiq, /var/log = loqlar, ~ = sənin ev qovluğun."]
  });

  add({
    id: 4, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "pwd və ls — Haradayam?", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["pwd ilə cari tam yolu öyrənəcəksən.", "ls -l, -a və -h flag-larını birləşdirib oxuya biləcəksən."],
    explanation: ["Terminalda ilk sual 'hazırda hansı qovluqdayam?' olur (pwd — Print Working Directory). Sonra 'burada nə var?' deyə ls işlədirik. Nöqtə (.) ilə başlayan fayllar gizlidir — onları yalnız -a göstərir."],
    analogy: { title: "Həyatdan bənzətmə: Xəritədə yerin", body: "pwd 'Sən buradasan' işarəsidir; ls isə ətrafındakı otaqların siyahısıdır." },
    glossary: [{ term: "Gizli fayl (dotfile)", def: ".bashrc və ya .env kimi nöqtə ilə başlayan fayl." }],
    syntax: "pwd\nls -lah",
    flags: [{ flag: "-l", desc: "Detallı siyahı (icazə, sahib, ölçü, tarix).", example: "ls -l" }, { flag: "-a", desc: "Gizli (. ilə başlayan) faylları da göstərir.", example: "ls -a" }, { flag: "-h", desc: "Ölçünü oxunaqlı göstərir (KB, MB, GB).", example: "ls -lh" }],
    examples: [
      { title: "1. Ən çox istifadə edilən ls", code: "ls -la", note: "Həm detallar, həm gizli fayllar görünür." },
      { title: "2. Fərqli qovluğu yerindən tərpənmədən görmək", code: "ls -l /var/log", note: "cd etmədən də istənilən qovluğa baxa bilərsən." }
    ],
    mistakes: [{ problem: ".env və ya .gitignore faylının itdiyini düşünmək", solution: "Gizli faylları görmək üçün ls -a və ya ls -la yaz." }],
    task: { title: "Tapşırıq: Gizli fayllar", prompt: "Cari qovluqdakı bütün (gizli daxil) faylları detallı göstər.", hint: "ls -la", answer: "ls -la" },
    summary: ["pwd cari yolu verir.", "ls -la (və ya -lah) ən faydalı gündəlik formadır."]
  });

  add({
    id: 5, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "cd — Qovluqlar Arası Keçid", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["Mütləq (/var/log) və nisbi (../docs) yol fərqini dəqiq biləcəksən.", "cd -, cd .. və cd ~ qısayollarını sürətlə işlədəcəksən."],
    explanation: ["Mütləq yol / işarəsi ilə başlayır və harada olursan ol eyni yeri göstərir. Nisbi yol isə hazırkı qovluğa görə hesablanır."],
    analogy: { title: "Həyatdan bənzətmə: Tam ünvan vs 'sağa dön'", body: "/home/nadir/layihe tam poçt ünvanıdır; ../sened isə 'bir mərtəbə yuxarı, sonra o biri qapıya' deməkdir." },
    glossary: [{ term: "Nisbi yol", def: "Cari qovluğa əsaslanan yol (məs: ./app, ../logs)." }, { term: "Mütləq yol", def: "Kök qovluqdan (/) başlayan tam yol." }],
    syntax: "cd /var/log\ncd ..\ncd -\ncd ~",
    flags: [{ flag: "..", desc: "Bir üst (valideyn) qovluq.", example: "cd .." }, { flag: ".", desc: "Cari qovluq.", example: "./script.sh" }, { flag: "-", desc: "Əvvəl olduğun qovluğa qayıdır.", example: "cd -" }],
    examples: [
      { title: "1. Ev qovluğuna dərhal qayıtmaq", code: "cd\n# və ya\ncd ~", note: "Harada olursan ol birbaşa /home/<user>-ə aparır." },
      { title: "2. İki qovluq arasında sürətli keçid", code: "cd /var/log\ncd /etc\ncd -", note: "cd - səni dərhal /var/log-a qaytarır." }
    ],
    mistakes: [{ problem: "Boşluqlu qovluq adını dırnaqsız yazmaq", solution: "cd \"My Files\" və ya cd My\\ Files şəklində yaz." }],
    task: { title: "Tapşırıq: Geri dönüş", prompt: "/etc qovluğuna keçib sonra əvvəlki qovluğa cd - ilə qayıt.", hint: "cd /etc && cd -", answer: "cd /etc" },
    summary: [".. = bir üst qovluq, ~ = ev, - = əvvəlki qovluq."]
  });

  add({
    id: 6, sectionId: "files", sectionTitle: "1. Fayl & Qovluq İdarəsi", title: "mkdir, touch və rm (Diqqətli silmə)", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["mkdir -p ilə iç-içə qovluqlar yaradacaqsan.", "touch ilə boş fayl yaradıb, rm-nin niyə Zibil Qutusuz sildiyini biləcəksən."],
    explanation: ["Linux terminalında rm ilə silinən fayl Zibil Qutusuna (Trash) düşmür — birbaşa silinir! Xüsusilə `rm -rf` istifadə edərkən yolu iki dəfə yoxla."],
    analogy: { title: "Həyatdan bənzətmə: Kağız doğrayan", body: "GUI-də silmək zibil qutusudur, terminalda rm isə birbaşa kağız doğrayandır." },
    glossary: [{ term: "Recursive (-r)", def: "Qovluğu və içindəki hər şeyi birlikdə əhatə edir." }],
    syntax: "mkdir -p layihe/src/css\ntouch qeyd.txt\nrm fayl.txt",
    flags: [{ flag: "mkdir -p", desc: "Çatışmayan valideyn qovluqları da yaradır.", example: "mkdir -p a/b/c" }, { flag: "rm -i", desc: "Silməzdən əvvəl təsdiq istəyir.", example: "rm -i qeyd.txt" }, { flag: "rm -rf", desc: "Təsdiqsiz tam silmə (TƏHLÜKƏLİ!).", example: "rm -rf ./tmp-build" }],
    examples: [
      { title: "1. Layihə qovluqlarını 1 əmrlə qurmaq", code: "mkdir -p app/src app/logs\ntouch app/src/index.sh", note: "Səliqəli başlanğıc strukturu." },
      { title: "2. Təhlükəsiz silmə yoxlaması", code: "ls ./kohne-qovluq\nrm -ri ./kohne-qovluq", note: "Əvvəl ls ilə içində nə olduğuna bax." }
    ],
    mistakes: [{ problem: "rm -rf / və ya boş dəyişənlə rm -rf $DIR/ işlətmək", solution: "Həmişə əvvəl yolu yoxla və ya rm -i işlət." }],
    task: { title: "Tapşırıq: İç-içə qovluq", prompt: "test/alt qovluğunu tək komanda ilə yarat.", hint: "mkdir -p", answer: "mkdir -p test/alt" },
    summary: ["mkdir -p çox rahatdır.", "rm geri qayıtmır — -rf-dən əvvəl həmişə ls et."]
  });

  add({
    id: 7, sectionId: "files", sectionTitle: "1. Fayl & Qovluq İdarəsi", title: "cp və mv — Kopyalama & Köçürmə", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["Fayl və qovluğu cp / cp -r ilə kopyalayacaqsan.", "mv ilə həm yerini dəyişməyi, həm ad dəyişməyi (rename) edəcəksən."],
    explanation: ["Linux-da ayrıca rename komandası yoxdur — mv həm köçürür, həm də adını dəyişir. Qovluq kopyalamaq üçün isə -r (recursive) mütləqdir."],
    analogy: { title: "Həyatdan bənzətmə: Fotokopiya və yer dəyişmə", body: "cp sənədin surətini çıxarır; mv isə orijinalı başqa rəfə qoyur və ya üstündəki etiketi dəyişir." },
    glossary: [{ term: "Backup surət (.bak)", def: "Konfiq dəyişməzdən əvvəl saxlanan ehtiyat nüsxə." }],
    syntax: "cp fayl.txt fayl.bak\ncp -r src/ backup/\nmv kohne.txt yeni.txt",
    flags: [{ flag: "cp -r", desc: "Qovluğu içindəkilərlə kopyalayır.", example: "cp -r app app-bak" }, { flag: "-i", desc: "Üstünə yazmazdan əvvəl soruşur.", example: "mv -i a.txt b.txt" }, { flag: "-v", desc: "Nə edildiyini ekranda göstərir.", example: "cp -v a b" }],
    examples: [
      { title: "1. Konfiq faylına ehtiyat nüsxə", code: "cp nginx.conf nginx.conf.bak", note: "Səhv etsən bir saniyəyə geri qaytarırsan." },
      { title: "2. Ad dəyişmək", code: "mv draft.txt final.txt", note: "Eyni qovluqda mv = rename." }
    ],
    mistakes: [{ problem: "cp qovluq qovluq2 yazanda -r unutmaq", solution: "Qovluq üçün həmişə cp -r işlət." }],
    task: { title: "Tapşırıq: Backup", prompt: "qeyd.txt faylını qeyd.bak kimi kopyala.", hint: "cp", answer: "cp qeyd.txt qeyd.bak" },
    summary: ["cp -r qovluq kopyalayır.", "mv həm köçürür, həm adını dəyişir."]
  });

  add({
    id: 8, sectionId: "files", sectionTitle: "1. Fayl & Qovluq İdarəsi", title: "cat, less, head və tail", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["Kiçik faylları cat, böyük faylları less ilə oxuyacaqsan.", "head və tail -f ilə canlı loqları izləyəcəksən."],
    explanation: ["500 MB-lıq loq faylını cat ilə açmaq terminalı doldurar. Onun əvəzinə less (səhifə-səhifə), head (ilk sətirlər) və tail -f (son sətirləri canlı izləmə) işlədilir."],
    analogy: { title: "Həyatdan bənzətmə: Qısa vərəq vs qalın kitab", body: "cat vərəqi birbaşa oxuyur; less isə kitabı səhifə-səhifə vərəqləməyə imkan verir." },
    glossary: [{ term: "tail -f", def: "Fayla yeni sətir yazılan kimi canlı göstərir (follow)." }],
    syntax: "cat app.log\nhead -n 10 app.log\ntail -n 20 app.log\ntail -f app.log",
    flags: [{ flag: "-n N", desc: "Neçə sətir göstəriləcəyini seçir.", example: "tail -n 20 app.log" }, { flag: "-f", desc: "Yeni əlavə edilən sətirləri canlı izləyir.", example: "tail -f /var/log/app.log" }],
    examples: [
      { title: "1. Sətir nömrəsi ilə oxumaq", code: "cat -n app.log", note: "Xətanın neçənci sətirdə olduğunu dərhal görürsən." },
      { title: "2. Son xətaları izləmək", code: "tail -n 5 /var/log/app.log", note: "Canlı rejimdən çıxmaq üçün Ctrl+C." }
    ],
    mistakes: [{ problem: "Böyük loq faylını cat ilə ekrana tökmək", solution: "less və ya tail -n 50 işlət." }],
    task: { title: "Tapşırıq: Son 3 sətir", prompt: "app.log faylının son 3 sətrini göstər.", hint: "tail -n 3", answer: "tail -n 3 app.log" },
    summary: ["Kiçik fayl = cat, böyük fayl = less, canlı loq = tail -f."]
  });

  add({
    id: 9, sectionId: "text", sectionTitle: "2. Mətn, Axın & Axtarış", title: "Redirection: >, >> və 2>", readTime: "6 dəq", difficulty: "Orta",
    goals: ["stdout (>) ilə yazma və (>>) ilə əlavə etmə fərqini dəqiq biləcəksən.", "Xəta çıxışını (stderr, 2>) ayrıca yönləndirəcəksən."],
    explanation: ["Hər Linux əmrinin 3 kanalı var: stdin (0, giriş), stdout (1, normal çıxış), stderr (2, xəta çıxışı). Tək `>` faylı sıfırdan yenidən yazır (köhnəni silir!), qoşa `>>` isə sonuna əlavə edir."],
    analogy: { title: "Həyatdan bənzətmə: Vərəqi dəyişmək vs yeni sətir yazmaq", body: "> səhifəni silib yenisini yazır; >> isə gündəliyin sonuna yeni qeyd artırır." },
    glossary: [{ term: "stdout (1) / stderr (2)", def: "Normal nəticə və xəta mesajları kanalları." }, { term: "/dev/null", def: "İstəmədiyin çıxışı yox edən 'qara dəlik'." }],
    syntax: "echo \"birinci\" > qeyd.txt\necho \"ikinci\" >> qeyd.txt\nls /yoxdur 2> xeta.log",
    flags: [{ flag: ">", desc: "Faylın üzərinə sıfırdan yazır (diqqətli ol!).", example: "echo hi > a.txt" }, { flag: ">>", desc: "Faylın sonuna əlavə edir.", example: "echo hi >> a.txt" }, { flag: "2>&1", desc: "Xətanı da normal çıxışla birləşdirir.", example: "cmd > out.log 2>&1" }],
    examples: [
      { title: "1. Təhlükəsiz loq əlavə etmək", code: "echo \"INFO server started\" >> app.log", note: "Əvvəlki loqlar silinmir." },
      { title: "2. Xətaları gizlətmək", code: "find / -name \"*.conf\" 2>/dev/null", note: "Permission denied sətirlərini təmizləyir." }
    ],
    mistakes: [{ problem: ">> əvəzinə > yazıb bütün faylı silmək", solution: "Mövcud loqa əlavə edəndə həmişə >> işlət." }],
    task: { title: "Tapşırıq: Əlavə et", prompt: "qeyd.txt faylının sonuna 'Salam' sətrini əlavə et.", hint: "echo Salam >> qeyd.txt", answer: "echo Salam >> qeyd.txt" },
    summary: ["> = üzərinə yaz, >> = sonuna artır, 2> = xəta çıxışı."]
  });

  add({
    id: 10, sectionId: "text", sectionTitle: "2. Mətn, Axın & Axtarış", title: "Pipe (|) — Komandaları Zəncirləmək", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Bir komandanın çıxışını | ilə növbəti komandanın girişinə bağlayacaqsan.", "Kiçik alətləri birləşdirib güclü analiz quracaqsan."],
    explanation: ["Unix fəlsəfəsi sadədir: hər alət bir işi əla görsün. Pipe (|) sayəsində ls, grep, sort, uniq və wc komandalarını Lego kimi birləşdirirsən."],
    analogy: { title: "Həyatdan bənzətmə: Su borusu", body: "İlk krandan çıxan data növbəti filtrdən (grep), sonra sayğacdan (wc -l) keçir." },
    glossary: [{ term: "Pipeline", def: "Pipe (|) ilə bir-birinə bağlanmış komandalar zənciri." }],
    syntax: "cat app.log | grep -i error | wc -l",
    flags: [{ flag: "|", desc: "Soldakı stdout-u sağdakı stdin-ə ötürür.", example: "ls -la | grep txt" }],
    examples: [
      { title: "1. Neçə error sətri olduğunu saymaq", code: "cat app.log | grep -i error | wc -l", note: "Böyük loqlarda saniyələr içində cavab verir." },
      { title: "2. İlk 5 nəticəni görmək", code: "ls -la | head -n 5", note: "Uzun çıxışları qısaldır." }
    ],
    mistakes: [{ problem: "Pipe (|) ilə > işarəsini qarışdırmaq", solution: "| komandaya ötürür, > isə fayla yazır." }],
    task: { title: "Tapşırıq: Zəncir qur", prompt: "Virtual terminalda cat app.log | grep -i error | wc -l işə sal.", hint: "cat app.log | grep -i error | wc -l", answer: "cat app.log | grep -i error | wc -l" },
    summary: ["Pipe = komandaları birləşdirən güc mərkəzidir."]
  });

  add({
    id: 11, sectionId: "text", sectionTitle: "2. Mətn, Axın & Axtarış", title: "grep və wc — Mətn Axtarışı", readTime: "6 dəq", difficulty: "Orta",
    goals: ["grep ilə fayl və qovluqlarda sürətli axtarış edəcəksən.", "wc -l ilə sətir sayını hesablayacaqsan."],
    explanation: ["grep minlərlə sətir içində sənə lazım olan sözü və ya xətanı anında tapır. -i böyük/kiçik hərf fərqini aradan qaldırır, -n sətir nömrəsini göstərir, -r bütün qovluqda axtarır."],
    analogy: { title: "Həyatdan bənzətmə: Ctrl+F turbo versiyası", body: "grep bütün qovluqlardakı fayllarda bir saniyəyə Ctrl+F edir." },
    glossary: [{ term: "wc -l", def: "Word Count: -l yalnız sətir sayını qaytarır." }],
    syntax: "grep -in \"error\" app.log\nwc -l app.log",
    flags: [{ flag: "-i", desc: "Böyük/kiçik hərfə həssas deyil.", example: "grep -i error app.log" }, { flag: "-n", desc: "Uyğun sətrin nömrəsini göstərir.", example: "grep -n TODO file.txt" }, { flag: "-r", desc: "Qovluq içində rekursiv axtarır.", example: "grep -rn \"API_KEY\" ." }],
    examples: [
      { title: "1. Bütün layihədə söz axtarmaq", code: "grep -rn \"localhost\" /etc", note: "Hansı konfiq faylında yazıldığını dərhal tapır." },
      { title: "2. Xətadan başqa sətirlər (-v)", code: "grep -v \"DEBUG\" app.log", note: "Lazımsız səs-küyü süzür." }
    ],
    mistakes: [{ problem: "Boşluqlu ifadəni dırnaqsız yazmaq", solution: "grep \"connection refused\" app.log şəklində dırnaqda yaz." }],
    task: { title: "Tapşırıq: Sətir sayı", prompt: "app.log faylında neçə sətir olduğunu tap.", hint: "wc -l", answer: "wc -l app.log" },
    summary: ["grep -i / -n / -r log analizinin ən əsas alətidir.", "wc -l nəticələri sayır."]
  });

  add({
    id: 12, sectionId: "text", sectionTitle: "2. Mətn, Axın & Axtarış", title: "find — Fayl və Qovluq Axtarışı", readTime: "6 dəq", difficulty: "Orta",
    goals: ["find ilə ada, tipə və ölçüyə görə fayl tapacaqsan.", "Böyük faylları və köhnə loqları aşkarlayacaqsan."],
    explanation: ["grep faylın içindəki mətni axtarır; find isə faylın özünü (adına, növünə, ölçüsünə və ya tarixinə görə) tapır."],
    analogy: { title: "Həyatdan bənzətmə: Qovluq etiketində axtarış", body: "find kitabxanada üzərində '.log' yazılmış bütün kitabları tapır." },
    glossary: [{ term: "-type f / d", def: "f = yalnız fayllar, d = yalnız qovluqlar." }],
    syntax: "find . -name \"*.log\"\nfind /var/log -type f -size +100M",
    flags: [{ flag: "-name", desc: "Fayl adına görə axtarış (wildcard ilə).", example: "-name \"*.sh\"" }, { flag: "-type f", desc: "Yalnız adi faylları göstərir.", example: "-type f" }, { flag: "-size +100M", desc: "100 MB-dan böyük fayllar.", example: "-size +100M" }],
    examples: [
      { title: "1. Bütün .log fayllarını tapmaq", code: "find . -name \"*.log\"", note: "Alt qovluqlara da baxır." },
      { title: "2. 7 gündən köhnə fayllar", code: "find /var/log -name \"*.log\" -mtime +7", note: "Disk təmizləməzdən əvvəl siyahıya bax." }
    ],
    mistakes: [{ problem: "find . -name *.log yazanda dırnaq unutmaq", solution: "Shell wildcard-ı vaxtından əvvəl açmasın deyə \"*.log\" dırnaqda yaz." }],
    task: { title: "Tapşırıq: Log axtarışı", prompt: "Cari qovluqda bütün .txt fayllarını tap.", hint: "find . -name \"*.txt\"", answer: "find . -name \"*.txt\"" },
    summary: ["grep = mətn axtarır, find = fayl axtarır."]
  });
})();
