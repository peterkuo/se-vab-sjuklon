# LAW-SPEC: Sweden 2026 Sick Pay (Sjuklön 80% & 20% Karensavdrag) & VAB (2026 PBB SEK 59,200) (`se-vab-sjuklon`)

## 1. Metadata & Effective Window
- **App Slug**: `se-vab-sjuklon`
- **Jurisdiction**: Sweden (SE — Försäkringskassan / Regeringen)
- **Statute / Scheme**: Sjuklönelagen (1991:1047) & Socialförsäkringsbalken (2026 PBB = SEK 59,200 — Employer Sjuklön 80% Days 1–14 Minus 20% Weekly-Sjuklön Karensavdrag; VAB 77.6% Statutory / ~80% Benchmark Capped at 7.5 PBB = SEK 444,000/yr; Sjukpenning SGI Cap 10 PBB = SEK 592,000/yr)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: SEK (kr); exact BigInt integer öre (`1 SEK = 100 öre`), rounded `HALF_UP` to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Regeringskansliet / SCB | Prisbasbelopp 2026 (59 200 kr -> 7,5 PBB VAB-tak = 444 000 kr; 10 PBB SGI-tak = 592 000 kr) | https://www.regeringen.se/ |
| S2 | Försäkringskassan | Sjuklön (80 % & 20 % karensavdrag dag 1–14) & Vård av barn / VAB (0,97 × 80 % = 77,6 % / ca 80 % upp till 7,5 PBB) | https://www.forsakringskassan.se/privatperson/foralder/vard-av-barn-vab |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `monthlySalarySek` | money | `1.00..500000.00` | `40000.00` | Positive gross monthly salary in SEK (`annual = 12 × monthlySalarySek`, ungrouped, ≤ 2 dp). |
| `sickWorkdays` | integer | `0..10` | `5` | Sick workdays within employer days 1–14 (`5` workdays/week standard; `≥ 6` triggers Läkarintyg Day 8+ alert). |
| `vabDays` | integer | `0..120` | `3` | Full VAB workdays claimed from Försäkringskassan (`260` workdays/year). |
| `relapseWithin5Days` | enum | `false` \| `true` | `false` | 5-calendar-day relapse rule (*Återinsjuknanderegeln*): waives Karensavdrag (`0.00 kr`). |
| `vabFormula` | enum | `statutory_776` \| `approx_80` | `statutory_776` | Selects primary VAB total basis (Socialförsäkringsbalken `0.97 × 0.80 = 77.6%` vs simplified `80%` benchmark); both daily rates are always computed and displayed. |
| `applyTaxEstimate` | enum | `false` \| `true` | `false` | Optional flat preliminary tax estimate toggle. |
| `taxRatePct` | integer | `0..65` | `30` | Flat preliminary tax rate (%) when `applyTaxEstimate = true`. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **2026 Prisbasbelopp (PBB)**: **`SEK 59,200`** (up from `SEK 58,800` in 2025).
2. **2026 SGI Ceilings**:
   - **VAB cap (`7.5 × PBB`)**: **`SEK 444,000 / year`** (`SEK 37,000 / month`).
   - **Sjukpenning cap (`10 × PBB`)**: **`SEK 592,000 / year`** (`SEK 49,333.33 / month`).
3. **Employer Sjuklön (Days 1–14)**: **`80%`** of lost wages minus **`karensavdrag = 20%`** of an average week's *sjuklön* (no cap on employer sjuklön; capped at earned gross sjuklön by *Spärrregel*; waived to `0` under 5-day *Återinsjuknanderegeln*).
4. **VAB Compensation**: Both the statutory Socialförsäkringsbalken rate `min(annualSalary, 444,000) × 0.97 × 0.80 / 260` (`77.6%`) and the simplified headline benchmark `min(annualSalary, 444,000) × 0.80 / 260` (`80%`) are computed in exact integer öre (`HALF_UP`) and surfaced transparently.

### 3.3 Exact Calculation Algorithm
```text
# Employer Sjuklön (exact BigInt öre, 52 weeks/yr, 5 workdays/wk):
annualSalarySek = monthlySalarySek * 12
weeklySalarySek = roundHalfUp(annualSalarySek / 52)
weeklySickPaySek = roundHalfUp(weeklySalarySek * 80 / 100)
fullKarensavdragSek = roundHalfUp(weeklySickPaySek * 20 / 100)
sickSalaryDeductionSek = roundHalfUp(weeklySalarySek * sickWorkdays / 5)
grossEmployerSickPaySek = roundHalfUp(sickSalaryDeductionSek * 80 / 100)
appliedKarensavdragSek = (sickWorkdays == 0 || relapseWithin5Days) ? 0 : min(fullKarensavdragSek, grossEmployerSickPaySek)
netEmployerSickPaySek = grossEmployerSickPaySek - appliedKarensavdragSek

# VAB 2026 cap (7.5 PBB = SEK 444,000/yr) & SGI Day 15+ reference (10 PBB = SEK 592,000/yr):
vabCappedAnnualSek = min(annualSalarySek, 444000)
vabDailyStatutorySek = roundHalfUp(vabCappedAnnualSek * 776 / 260000)   # 0.97 * 0.80 / 260
vabDailyApprox80Sek  = roundHalfUp(vabCappedAnnualSek * 80 / 26000)     # 0.80 / 260
sgiCappedAnnualSek   = min(annualSalarySek, 592000)
fkSjukpenningDailySek = roundHalfUp(sgiCappedAnnualSek * 776 / 365000)  # 0.97 * 0.80 / 365
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (2026 PBB & Caps: PBB SEK 59,200 -> 7.5 PBB VAB cap = SEK 444,000/yr [SEK 37,000/mo]; 10 PBB SGI cap = SEK 592,000/yr)**: `pbb2026Sek=59200.00, vabCap2026Sek=444000.00, sgiCap2026Sek=592000.00` (S1).
2. **Case 2 (VAB below cap: monthly SEK 30,000 = SEK 360,000/yr -> uncapped, statutory 77.6% = SEK 1,074.46/day; simplified 80% = SEK 1,107.69/day)**: `monthlySalarySek=30000.00, vabCappedAnnualSek=360000.00, vabDailyStatutorySek=1074.46, vabDailyApprox80Sek=1107.69` (S2).
3. **Case 3 (VAB above 2026 cap: monthly SEK 50,000 = SEK 600,000/yr -> capped at SEK 444,000/yr -> statutory 77.6% = SEK 1,325.17/day; simplified 80% = SEK 1,366.15/day)**: `monthlySalarySek=50000.00, vabCappedAnnualSek=444000.00, vabDailyStatutorySek=1325.17, vabDailyApprox80Sek=1366.15` (S1, S2).
4. **Case 4 (Employer Sjuklön karensavdrag on SEK 52,000/mo -> weekly SEK 12,000 -> weekly sjuklön 80% = SEK 9,600 -> 20% karensavdrag = SEK 1,920.00)**: `monthlySalarySek=52000.00, weeklySickPaySek=9600.00, fullKarensavdragSek=1920.00` (S2).
5. **Case 5 (Employer 1-week / 5-day sick leave on SEK 52,000/mo -> gross sjuklön SEK 9,600 - karensavdrag SEK 1,920 = SEK 7,680.00)**: `monthlySalarySek=52000.00, sickWorkdays=5, netEmployerSickPaySek=7680.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Sweden 2026 Sjuklön (80%, 20% karensavdrag) and VAB (2026 PBB SEK 59,200 -> 7.5 PBB SEK 444,000 cap, 10 PBB SEK 592,000 SGI cap) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B14 SE | `implementation-bug` | MISMATCH (LOW): calc.js matches 2026 PBB/caps and Cases 1/4/5, but uses exact statutory 0.97x0.80 factor on Cases 2-3 (1,074.46 / 1,325.17 vs simplified 80% 1,107.69 / 1,366.15). | S1, S2 |
| 2027-01-01 | T3-LOW #45 Remediator | `verified-enacted-in-force` | Upgraded se-vab-sjuklon to calculator-kit v1.2 (v1.1.0-shell) with single-source-of-truth descriptor.json computing BOTH exact statutory 0.97x0.80 (77.6%: 1,074.46 / 1,325.17) and simplified 80% benchmark (1,107.69 / 1,366.15) transparently, selectable via vabFormula, verified across 34 independent BigInt-öre Oracles and 8/8 hard gates. | S1, S2 |
