<div align="center">
  <img src="assets/hero-linux.svg" alt="Linux interaktiv terminal pəncərəsi illüstrasiyası" width="320">

  <h1>🐧 Linux Zero to Hero — İnteraktiv Dərslik</h1>
  <p><strong>Sıfırdan başlayanlar üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv Linux dərsliyi: virtual terminal, canlı fayl sistemi ağacı, <code>nano</code> redaktoru, <code>chmod</code> kalkulyatoru, 32 dərs, 171 test və 106 komanda arayışı.</strong></p>

  <p>
    <strong>8 bölmə</strong> · <strong>32 dərs</strong> · <strong>171 qarışdırılan test</strong> · <strong>106 komanda arayışı</strong> · <strong>Virtual Terminal (74 simulyasiya)</strong> · <strong>chmod Kalkulyatoru</strong>
  </p>

  <p>
    <em>Framework yoxdur · Backend yoxdur · Build addımı yoxdur · Xarici CDN yoxdur · Orijinal SVG qrafika</em>
  </p>
</div>

---

## ✨ Niyə daha interaktivdir?

- **Virtual Linux Terminalı (`#terminal`):** Brauzerdaxili yaddaşda işləyən POSIX-tipli fayl sistemi — **66 interaktiv komanda** (`ls`, `cd`, `pwd`, `mkdir`, `rmdir`, `touch`, `cat`, `nl`, `less`, `echo` `>`/`>>`, `cp`, `mv`, `rm`, `ln -s`, `readlink`, `realpath`, `stat`, `file`, `tree`, `diff`, `tee`, `grep`, `sed`, `awk`, `cut`, `sort`, `uniq`, `tr`, `find`, `head`, `tail`, `wc`, `basename`, `dirname`, `chmod`, `chown`, `chgrp`, `ps`, `pgrep`, `top`, `kill`, `df`, `free`, `lsblk`, `dmesg`, `uptime`, `cal`, `env`, `export`, `alias`, `which`, `ss`, `ip a`, `systemctl`, `journalctl`, `crontab`, `man`, `|`, `Tab`, `↑/↓`) + **18 izah rejimi komandası** (`ssh`, `scp`, `apt`, `dnf`, `pacman`, `ping`, `curl`, `wget`, `dig` və s.).
- **Canlı Fayl Sistemi Ağacı:** Hər komandadan sonra `~` qovluğunun strukturu və icazələri real vaxtda yenilənir.
- **5 Avtomatik Terminal Tapşırığı:** Doğru komandanı yazdıqda tapşırıq avtomatik yaşıl işarələnir və `localStorage`-da saxlanır.
- **İnteraktiv `chmod` Kalkulyatoru (`#aletler` və Dərs 14):** `Owner / Group / Other × r / w / x` düymələrinə toxun, oktal (`755`) və simvolik (`rwxr-xr-x`) kodu canlı gör və kopyala.
- **Komanda Anatomiyası Explorer:** `sudo grep -in "error" /var/log/syslog` nümunəsində hər hissəyə toxunub rolunu öyrən.

---

## 🗺️ Öyrənmə yol xəritəsi (8 bölmə, 32 dərs)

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
    title "Linux Dərs və Arayış paylanması"
    "Core (Dərs 1–12)" : 12
    "Sistem & Şəbəkə (Dərs 13–24)" : 12
    "Bash & Admin Pro (Dərs 25–32)" : 8
    "Arayış Komandaları (106)" : 106
```

## 🔍 Server diaqnostika axını (Dərs 32)

```mermaid
flowchart TD
    A["Problem: Sayt yavaşdır / açılmır"] --> B["uptime (CPU yükü)"]
    B --> C["free -h (RAM)"]
    C --> D["df -h / du -sh (Disk)"]
    D --> E["ss -tulnp (Açıq portlar)"]
    E --> F["journalctl -u servis -p err (Loqlar)"]
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/linux_dersleri.git
cd linux_dersleri
```

Sonra **`index.html`** faylını birbaşa istənilən brauzerdə (`file://`) açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>t</kbd> | Virtual Terminal |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə seçim |
| <kbd>?</kbd> | Qısayollar |
| <kbd>Esc</kbd> | Bağla |

> **Qeyd:** Virtual terminal tədris məqsədli brauzerdaxili simulyasiyadır; real əməliyyat sistemində heç bir komanda icra etmir.
