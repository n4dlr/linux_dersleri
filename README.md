<div align="center">
  <img src="assets/hero-linux.svg" alt="Linux Zero to Hero interaktiv terminal" width="340">

  <h1>🐧 Terminaldan Qorxma — Linux-a Hakim Ol!</h1>
  <p><strong>Heç nə quraşdırmadan, birbaşa brauzerdə (<code>file://</code>) aç və 79 real kimi işləyən Linux əmri ilə məşq et.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/D%C9%99rs-32-10B981?style=for-the-badge" alt="32 dərs">
    <img src="https://img.shields.io/badge/Terminal-79%20%C6%8Fmr-22D3EE?style=for-the-badge" alt="79 əmr">
    <img src="https://img.shields.io/badge/Test-171-F59E0B?style=for-the-badge" alt="171 test">
    <img src="https://img.shields.io/badge/Aray%C4%B1%C5%9F-106-34D399?style=for-the-badge" alt="106 arayış">
    <img src="https://img.shields.io/badge/Oflayn-100%25-0F172A?style=for-the-badge" alt="100% Oflayn">
  </p>

  <p>
    <em>Zero setup · Zero internet · <code>index.html</code> aç → öyrənməyə başla</em>
  </p>
</div>

---

## 🎯 30 saniyədə nə hiss edəcəksən?

```bash
nadir@linux:~$ fhs
  /etc      — Sistem və servis konfiqurasiya faylları
  /var      — Dəyişən data: loqlar, cache, veb fayllar
  /home     — Adi istifadəçilərin şəxsi ev qovluqları (~)

nadir@linux:~$ cat app.log | awk '{print $2}' | sort | uniq -c
   2 ERROR
   2 INFO
   1 WARN

nadir@linux:~$ chmod +x deploy.sh && ./deploy.sh
İcra icazəsi verildi (744)
Deploy başlayır...
```

> **"Əzbərləmə, əlin öyrəşsin."** — Hər mövzunu oxuyan kimi elə yanındakı virtual terminalda sına, **`Tab`** ilə tamamla, **`nano`** ilə faylı redaktə et və **10 avtomatik tapşırığı** yaşıl ✓ et!

---

## ⚡ Səni gözləyən interaktiv alətlər

| Alət | Nə edir? |
|---|---|
| 🖥️ **Virtual Linux Terminali** | **79 simulyasiya əmri** (`ls`, `cd`, `mkdir`, `sed`, `awk`, `cut`, `sort`, `uniq`, `tr`, `diff`, `tee`, `ln -s`, `du -sh`, `whereis`, `ss -tulnp`, `systemctl`, `journalctl`, `crontab`, `bash`/`./script.sh`, `&&`, `\|`, `jobs`, `fg`) + **18 izah rejimi əmri** |
| 🌳 **Tam `/` FHS Ağacı** | **17 standart kök qovluq** (`bin`, `boot`, `dev`, `etc`, `home`, `lib`, `mnt`, `opt`, `proc`, `root`, `run`, `sbin`, `srv`, `sys`, `tmp`, `usr`, `var`) — `ls -l /` və `fhs` ilə canlı izah |
| 📝 **`nano` & `vim`** | `nano <fayl>` canlı redaktor açır (`Ctrl+O` saxla, `Ctrl+X` çıx); `vim`/`vi` isə qısa yaddaş vərəqini göstərir |
| ⌨️ **Əsl Bash qısayolları** | `Tab` (komanda, fayl, qovluq, dotfile), `Ctrl+C`, `Ctrl+Z`, `Ctrl+L`, `Ctrl+D`, `Ctrl+U`, `Ctrl+W`, `↑/↓` tarixçə |
| 🔐 **`chmod` Kalkulyatoru** | `r / w / x` düymələrinə toxun → `755` / `644` / `600` kodunu canlı gör və kopyala |
| 🧠 **171 qarışdırılan test** | Hər cəhddə variantlar qarışdırılır, klaviaturada `1–4` işləyir, bitdikdən sonra bal kilidlənir |

---

## 🗺️ Yol xəritəsi: Sıfırdan Server Admininə

```mermaid
flowchart LR
    A["0. Başlanğıc<br/>(Dərs 1–5)"] --> B["1. Fayllar<br/>(Dərs 6–8)"]
    B --> C["2. Mətn & Pipe<br/>(Dərs 9–12)"]
    C --> D["3. İcazələr<br/>(Dərs 13–16)"]
    D --> E["4. Proses & Systemd<br/>(Dərs 17–18)"]
    E --> F["5. Şəbəkə & SSH<br/>(Dərs 19–24)"]
    F --> G["6. Bash & Cron<br/>(Dərs 25–28)"]
    G --> H["7. Admin Pro<br/>(Dərs 29–32)"]
```

<details>
<summary><strong>📚 Tam tədris proqramını aç (8 bölmə, 32 dərs)</strong></summary>

| Bölmə | Dərslər | Əsas mövzular |
|---|---|---|
| 0. Sıfırdan Başlanğıc | 1–5 | Kernel/Distro, Shell, `/` FHS ağacı, `pwd`, `ls`, `cd` |
| 1. Fayl & Qovluq İdarəsi | 6–8 | `mkdir -p`, `touch`, `rm`, `cp`, `mv`, `cat`, `less`, `head`, `tail` |
| 2. Mətn, Axın & Axtarış | 9–12 | `>`, `>>`, `2>`, `\|`, `grep`, `wc`, `find`, `sed`, `awk`, `cut`, `sort`, `uniq`, `tr`, `tee` |
| 3. İstifadəçilər & İcazələr | 13–16 | `whoami`, `id`, `sudo`, `chmod`, `chown`, `useradd`, `usermod -aG` |
| 4. Proseslər & Systemd | 17–18 | `ps`, `top`, `kill`, `systemctl` (`status/reload/enable`) |
| 5. Paketlər, Disk & Şəbəkə | 19–24 | `apt`/`dnf`/`pacman`, `df`/`du`/`free`, `tar`, `ip`/`ping`/`ss`/`curl`, SSH, UFW |
| 6. Bash Skript & Avtomatlaşdırma | 25–28 | Shebang, `if`/`for`, `cron`, `$PATH`, `export`, `alias` |
| 7. Production & Admin Pro | 29–32 | `journalctl`, `tmux`, `nohup`, hardening, diaqnostika checklist |

</details>

---

## 🚀 2 addımda başla

```bash
git clone https://github.com/n4dlr/linux_dersleri.git
cd linux_dersleri
```

**`index.html`** faylını istənilən brauzerdə aç — vəssalam!

## ✅ Keyfiyyət və Yoxlama (Phase 2)

```bash
node scripts/validate.js
```

- **Quiz & statik validator (`validation-report.json`):** `32` dərs, `171` sual, `0` xəta
- **Virtual FS & Security testləri:** `8 / 8 PASS` (`ELOOP` symlink dövrü qoruması, path traversal `/`, quoting)
- **Playwright Chromium:** `320px → 1920px`, `0` console xətası, `0` overflow
- **Sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

> **Qeyd:** Virtual terminal brauzerdaxili tədris simulyatorudur — real əməliyyat sisteminə və şəbəkəyə təsir etmir.

---

## 🔗 Tam Full-Stack & DevOps Dərslik Seriyası

| Sıra | Layihə | Nə öyrənirsən? | Həcmi |
|---|---|---|---|
| 1 | **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Terminal, Bash, Fayl sistemi, Server Admin | 32 dərs · 171 test · 106 arayış |
| 2 | **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | HTML5, CSS3, JS ES6+, Canlı Sandbox | 38 dərs · 190 test · 72 arayış |
| 3 | **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | PHP 8, OOP, PDO, Təhlükəsizlik, MVC | 36 dərs · 180 test · 72 arayış |
| 4 | **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Docker, Compose, Swarm, CI/CD, HTTPS | 46 dərs · 230 test · 121 komanda |
