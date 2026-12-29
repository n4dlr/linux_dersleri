# AUDIT_REPORT — Linux Zero to Hero

**Branch:** `audit/hardening` · **Tarix:** 2026-12-29 · **Status:** PARTIAL (real şəbəkə/paket əmrləri `ssh`/`apt`/`ping`/`curl` izah rejimindədir; bütün statik/unit/Playwright testləri PASS)

## Faktiki inventar (koddan hesablanmış)
- Bölmə: **8**
- Dərs: **32**
- Arayış / Komanda qeydi: **106**
- Test sualı: **171** (`missingQuiz=0`, `orphanQuiz=0`, `emptyQ=0`, `badAns=0`, `dupQ=0`)

## Düzəldilən problemlər
- Virtual fayl sisteminə real ölçüləmə ilə `du` (`du -sh`) və `whereis` komandaları əlavə edildi.
- Path traversal yoxlaması təsdiqləndi (`cd ../../../../../../` → `/` kökündə saxlanılır).
- Quiz bitdikdən sonra (`done === true`) cavab kilidi (`js/quiz.js`).
- Versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`), `exportData()` / `importData()`, prototype-pollution qoruması və in-memory fallback (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).

## Yoxlama nəticələri
- `node scripts/validate.js`: **PASS** (`errors=0`)
- Playwright Chromium (`file://`, 320 / 375 / 430 / 768 / 1024 / 1366 / 1920px): **0 console/page xətası, 0 üfüqi overflow**
- Statik təhlükəsizlik (`eval(`, `new Function`, `.innerHTML =`, xarici CDN): **təmiz**

## Qalan məhdudiyyətlər
- Firefox və WebKit üzərində avtomatik brauzer testi icra olunmayıb (mühitdə yalnız Chromium quraşdırılıb).
- Brauzerdaxili simulyatorlar real OS / server / Docker daemon icra etmir.
