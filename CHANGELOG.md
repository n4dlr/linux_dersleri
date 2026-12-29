# CHANGELOG — Linux Zero to Hero

## [audit/hardening] — 2026-12-29
### Fixed & Added
- Virtual fayl sisteminə real ölçüləmə ilə `du` (`du -sh`) və `whereis` komandaları əlavə edildi.
- Path traversal yoxlaması təsdiqləndi (`cd ../../../../../../` → `/` kökündə saxlanılır).
- Quiz bitdikdən sonra (`done === true`) cavab kilidi (`js/quiz.js`).
- Versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`), `exportData()` / `importData()`, prototype-pollution qoruması və in-memory fallback (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Əlavə sənədlər: `AUDIT_REPORT.md`, `TESTING.md`, `SECURITY.md`, `ARCHITECTURE.md`.

## [phase2/engineering] — 2026-12-29
- `realpath` symlink dövrü qoruması (`ELOOP`), path traversal/quoting testləri (8/8), strict `validate.js` + `validation-report.json`.
