<div align="center">
  <img src="assets/hero-linux.svg" alt="Linux Zero to Hero interaktiv terminal illüstrasiyası" width="320">

  <h1>Linux Zero to Hero — İnteraktiv Dərslik</h1>
  <p><strong>Sıfırdan başlayanlar üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv Linux dərsliyi, virtual terminal, <code>nano</code> redaktoru, <code>chmod</code> kalkulyatoru və 106 komanda arayışı.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/B%C3%B6lm%C9%99-8-10B981?style=flat-square" alt="8 bölmə">
    <img src="https://img.shields.io/badge/D%C9%99rs-32-10B981?style=flat-square" alt="32 dərs">
    <img src="https://img.shields.io/badge/Test-171-22D3EE?style=flat-square" alt="171 test">
    <img src="https://img.shields.io/badge/Aray%C4%B1%C5%9F-106-F59E0B?style=flat-square" alt="106 komanda">
    <img src="https://img.shields.io/badge/Oflayn-file%3A%2F%2F-0F172A?style=flat-square" alt="Oflayn file://">
    <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-34D399?style=flat-square" alt="HTML CSS JS">
  </p>

  <p>
    <a href="#-%C9%99sas-imkanlar">İmkanlar</a> ·
    <a href="#-%C3%B6yr%C9%99nm%C9%99-yol-x%C9%99rit%C9%99si">Yol xəritəsi</a> ·
    <a href="#-layih%C9%99-strukturu">Struktur</a> ·
    <a href="#-ba%C5%9Flatmaq">Başlatmaq</a> ·
    <a href="#-klaviatura-q%C4%B1sayollar%C4%B1">Qısayollar</a> ·
    <a href="#-d%C9%99rslik-seriyas%C4%B1">Seriya</a>
  </p>
</div>

---

## ✨ Əsas imkanlar

| İmkan | Təsvir |
|---|---|
| **Virtual Linux Terminali (`#terminal`)** | **79 interaktiv komanda** (`ls`, `cd`, `mkdir`, `ln -s`, `stat`, `file`, `tree`, `sed`, `awk`, `cut`, `sort`, `uniq`, `tr`, `diff`, `tee`, `chown`, `chgrp`, `ps`, `pgrep`, `kill`, `ss`, `ip`, `systemctl`, `journalctl`, `crontab`, `bash`/`sh`/`./script.sh`, `&&`, `|`, `jobs`, `fg`, `fhs`) + **18 izah rejimi komandası** (`ssh`, `scp`, `apt`, `dnf`, `pacman`, `ping`, `curl`, `wget`, `dig` və s.). |
| **Tam FHS fayl ağacı (`/`)** | **17 standart kök qovluq** (`bin`, `boot`, `dev`, `etc`, `home`, `lib`, `mnt`, `opt`, `proc`, `root`, `run`, `sbin`, `srv`, `sys`, `tmp`, `usr`, `var`), nümunə fayllar, **`ls -l /`** zamanı `# izah` və **`fhs`** cədvəli. |
| **`nano` redaktoru və `vim` bələdçisi** | `nano <fayl>` terminaldaxili redaktor paneli açır (`Ctrl+O` saxla, `Ctrl+X` çıx); `vim`/`vi` isə qısa istifadə bələdçisini göstərir. |
| **Bash-tipli qısayollar və `Tab`** | `Tab` (komanda, fayl, qovluq, gizli dotfile və çoxlu variant siyahısı), `Ctrl+C`, `Ctrl+Z`, `Ctrl+L`, `Ctrl+D`, `Ctrl+U`, `Ctrl+W`, `↑/↓` tarixçə. |
| **`chmod` kalkulyatoru (`#aletler`)** | `Owner / Group / Other × r / w / x` düymələri ilə canlı oktal (`755`) və simvolik (`rwxr-xr-x`) hesablama + kopyalama. |
| **171 qarışdırılan test** | Hər cəhddə variantlar qarışdırılır, klaviaturada `1–4` işləyir, izahlar dərhal göstərilir. |
| **Tam oflayn və əlçatan UI/UX** | Framework, backend, CDN və `fetch` yoxdur. Dark/Light tema, `320px → 1366px+` sıfır üfüqi scroll, bütün toxunma sahələri `≥ 48px`. |

---

## 🗺️ Öyrənmə yol xəritəsi

```mermaid
flowchart LR
    S0["0. Başlanğıc<br/>(Dərs 1–5)"] --> S1["1. Fayl & Qovluq<br/>(Dərs 6–8)"]
    S1 --> S2["2. Mətn & Pipe<br/>(Dərs 9–12)"]
    S2 --> S3["3. İcazələr<br/>(Dərs 13–16)"]
    S3 --> S4["4. Proses & Systemd<br/>(Dərs 17–18)"]
    S4 --> S5["5. Paket & Şəbəkə<br/>(Dərs 19–24)"]
    S5 --> S6["6. Bash & Cron<br/>(Dərs 25–28)"]
    S6 --> S7["7. Admin Pro<br/>(Dərs 29–32)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "Linux Zero to Hero məzmunu"
    "Core dərslər (1–12)" : 12
    "Sistem & Şəbəkə (13–24)" : 12
    "Bash & Admin Pro (25–32)" : 8
    "Arayış komandaları (106)" : 106
```

## 🔍 Server diaqnostika axını (Dərs 32)

```mermaid
flowchart TD
    A["Problem: Sayt yavaşdır / açılmır"] --> B["uptime (CPU yükü)"]
    B --> C["free -h (RAM)"]
    C --> D["df -h / du -sh * (Disk)"]
    D --> E["ss -tulnp (Açıq portlar)"]
    E --> F["journalctl -u servis -p err (Loqlar)"]
```

---

## 📚 Tədris proqramı

| Bölmə | Dərslər | Əsas mövzular |
|---|---|---|
| 0. Sıfırdan Başlanğıc | 1–5 | Kernel/Distro, Shell, `/` FHS ağacı, `pwd`, `ls`, `cd` |
| 1. Fayl & Qovluq İdarəsi | 6–8 | `mkdir -p`, `touch`, `rm`, `cp`, `mv`, `cat`, `less`, `head`, `tail` |
| 2. Mətn, Axın & Axtarış | 9–12 | `>`, `>>`, `2>`, `|`, `grep`, `wc`, `find` (+ terminalda `sed`, `awk`, `cut`, `sort`, `uniq`, `tr`, `tee`) |
| 3. İstifadəçilər & İcazələr | 13–16 | `whoami`, `id`, `sudo`, `chmod`, `chown`, `useradd`, `usermod -aG` |
| 4. Proseslər & Systemd | 17–18 | `ps`, `top`, `kill`, `systemctl` (`status/reload/enable`) |
| 5. Paketlər, Disk & Şəbəkə | 19–24 | `apt`/`dnf`/`pacman`, `df`/`du`/`free`, `tar`, `ip`/`ping`/`ss`/`curl`, SSH, UFW |
| 6. Bash Skript & Avtomatlaşdırma | 25–28 | Shebang, `if`/`for`, `cron`, `$PATH`, `export`, `alias` |
| 7. Production & Admin Pro | 29–32 | `journalctl`, `tmux`, `nohup`, hardening, diaqnostika checklist |

---

## 🗂️ Layihə strukturu

```text
linux_dersleri/
├── index.html             # Giriş səhifəsi (file:// ilə birbaşa açılır)
├── assets/
│   └── hero-linux.svg     # Orijinal terminal illüstrasiyası
├── css/
│   ├── tokens.css         # Dark/Light tema dəyişənləri (WCAG ≥ 4.5:1)
│   ├── base.css           # Tipoqrafiya və ambient grid fon
│   ├── layout.css         # Sticky header, 3-sütunlu dərs layout-u, bottom nav
│   ├── components.css     # Kart, cədvəl, kod bloku, terminal, chmod kalkulyatoru
│   ├── animations.css     # prefers-reduced-motion dəstəyi
│   └── responsive.css     # Mobile-first (320px → 1366px+)
├── data/
│   ├── lessons-core.js    # Bölmə 0–2 (Dərs 1–12)
│   ├── lessons-sys.js     # Bölmə 3–5 (Dərs 13–24)
│   ├── lessons-pro.js     # Bölmə 6–7 (Dərs 25–32)
│   ├── reference.js       # 106 komanda arayışı
│   └── quizzes.js         # 171 test sualı
└── js/
    ├── app.js             # Səhifə renderi və UI idarəsi
    ├── router.js          # Hash routing (#ders-1, #terminal, #aletler...)
    ├── search.js          # Ctrl+K / '/' axtarış palitrası
    ├── terminal.js        # Yaddaşdaxili virtual Linux terminalı & nano
    ├── tools.js           # chmod kalkulyatoru & komanda anatomiyası
    ├── quiz.js            # Qarışdırma və nəticə hesablaması
    └── progress.js        # localStorage irəliləyiş yaddaşı
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/linux_dersleri.git
cd linux_dersleri
```

**`index.html`** faylını istənilən müasir brauzerdə (`file://`) açmaq kifayətdir — server, build və ya `npm install` tələb olunmur.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>t</kbd> | Virtual Terminal |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |

> **Qeyd:** Virtual terminal tədris məqsədli brauzerdaxili simulyasiyadır; real əməliyyat sisteminə və ya şəbəkəyə heç bir əmr göndərmir.

---

## ✅ Test, CI və Sənədlər

```bash
node scripts/validate.js
```

- **Avtomatik CI:** `.github/workflows/ci.yml` hər `push` və `pull_request`-də sintaksis, link, təhlükəsizlik (`eval`/`new Function`/`innerHTML`), quiz bütövlüyü və qarışdırma məntiqini yoxlayır.
- **Yaddaş:** `js/progress.js` — versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`), `exportData()` / `importData()`, prototype-pollution qoruması və in-memory fallback.
- **Terminal əlavələri:** `du -sh`, `whereis`, **10 avtomatik tapşırıq** və `js/quiz.js`-də test bitdikdən sonra cavab kilidi.
- **Əlavə sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🔗 Dərslik seriyası

| Layihə | Mövzu | Həcmi |
|---|---|---|
| **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | Frontend (HTML5, CSS3, JS ES6+) | 38 dərs · 190 test · 72 arayış |
| **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | Backend (PHP 8, OOP, PDO, Təhlükəsizlik) | 36 dərs · 180 test · 72 arayış |
| **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Konteynerlər (Docker, Compose, CI/CD) | 46 dərs · 230 test · 121 komanda |
| **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Sistem & Terminal (Linux, Bash, Admin) | 32 dərs · 171 test · 106 arayış |
