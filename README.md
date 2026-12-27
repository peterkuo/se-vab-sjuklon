# SE Sjuklön & VAB Calc

> **Region-locked `(A)` Sweden (`SE`) calculator** — Employer sick pay (*Sjuklön* & *Karensavdrag*) and Försäkringskassan child care benefit (*VAB / Tillfällig föräldrapenning*). 100% local, zero uploads, offline-ready PWA (`v001 · Beta`).

## Features

- **Statutory Sjuklön & Karensavdrag (Days 1–14)**:
  - Calculates hourly wage basis from monthly salary (`monthly × 12 / (52 × weeklyHours)`) or direct hourly wage.
  - 80% employer sick pay (*Sjuklön*) minus *Karensavdrag* (20% of average weekly sick pay).
  - Enforces *Spärrregel* (Karensavdrag cannot exceed earned gross Sjuklön).
  - **5-day relapse rule (*Återinsjuknanderegeln*)**: DST-safe `Date.UTC()` date gap detection (1–5 calendar days waives a second Karensavdrag).
  - Automatic Day 8 *Läkarintyg* (medical certificate) alert and Day 15+ Försäkringskassan *Sjukpenning* (10 PBB cap) transition estimate.
- **Försäkringskassan VAB (*Tillfällig föräldrapenning*)**:
  - Supports 2025 (`1 PBB = 58,800 SEK`, 7.5 PBB cap = `441,000 SEK/yr`) and 2026 (`1 PBB = 59,200 SEK`, 7.5 PBB cap = `444,000 SEK/yr`).
  - Exact integer-öre calculation (`cappedSGI × 0.97 × 0.80`) with visual 7.5 PBB ceiling meter and effective pay-replacement percentage.
- **Export & Print**:
  - Clean `@media print` A4 breakdown report.
  - UTF-8 BOM CSV export with formula-injection neutralization (`R190`) and one-tap text summary copy.
- **Offline & Privacy**:
  - All arithmetic runs locally in exact integer *öre* (`1 SEK = 100 öre`).
  - Works offline via Service Worker and downloadable standalone `offline.html`.

## Verification

```powershell
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs . --strict
node ../webapp-kit/tools/stability-smoke.mjs .
```

## Public Directory & License

- Public directory: [apps by TaiOne](https://peterkuo.github.io/webApps/)
- Source repository: `se-vab-sjuklon`
- License: [MIT License](./LICENSE)
