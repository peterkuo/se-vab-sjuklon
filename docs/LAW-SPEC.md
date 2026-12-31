# LAW-SPEC: Sweden 2026 Sick Pay (Sjuklön 80% & 20% Karensavdrag) & VAB (2026 PBB SEK 59,200) (`se-vab-sjuklon`)

## 1. Metadata & Effective Window
- **App Slug**: `se-vab-sjuklon`
- **Jurisdiction**: Sweden (SE — Försäkringskassan / Regeringen)
- **Statute / Scheme**: Sjuklönelagen (1991:1047) & Socialförsäkringsbalken (2026 PBB = SEK 59,200 — Employer Sjuklön 80% Days 1–14 Minus 20% Weekly-Sjuklön Karensavdrag; VAB ~80% Capped at 7.5 PBB = SEK 444,000/yr; Sjukpenning SGI Cap 10 PBB = SEK 592,000/yr)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: SEK (kr); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Regeringskansliet / SCB | Prisbasbelopp 2026 (59 200 kr -> 7,5 PBB VAB-tak = 444 000 kr; 10 PBB SGI-tak = 592 000 kr) | https://www.regeringen.se/ |
| S2 | Försäkringskassan | Sjuklön (80 % & 20 % karensavdrag dag 1–14) & Vård av barn / VAB (ca 80 % upp till 7,5 PBB) | https://www.forsakringskassan.se/privatperson/foralder/vard-av-barn-vab |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `monthlySalarySek` | number | `> 0` | `40000` | Gross monthly salary in SEK (`annual = 12 × monthlySalarySek`). |
| `sickWorkdays` | integer | `0..10` | `5` | Sick workdays within employer days 1–14 (`5` workdays/week standard). |
| `vabDays` | integer | `0..120` | `3` | Full VAB days claimed from Försäkringskassan. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **2026 Prisbasbelopp (PBB)**: **`SEK 59,200`** (up from `SEK 58,800` in 2025).
2. **2026 SGI Ceilings**:
   - **VAB cap (`7.5 × PBB`)**: **`SEK 444,000 / year`** (`SEK 37,000 / month`).
   - **Sjukpenning cap (`10 × PBB`)**: **`SEK 592,000 / year`** (`SEK 49,333 / month`).
3. **Employer Sjuklön (Days 1–14)**: **`80%`** of lost wages minus **`karensavdrag = 20%`** of an average week's *sjuklön* (no cap on employer sjuklön).
4. **VAB Compensation**: `min(annualSalary, 444,000) × 0.80 × 0.97` (approx. `77.6%` statutory factor, or `80%` simplified) / `260` workdays per day.

### 3.3 Exact Calculation Algorithm
```text
# Employer Sjuklön (assuming 21.67 workdays/mo or weeklySalary = monthlySalarySek * 12 / 52):
weeklySickPay = (monthlySalarySek * 12 / 52) * 0.80
karensavdragSek = round2(weeklySickPay * 0.20)
# VAB 2026 cap:
vabCappedAnnualSek = min(monthlySalarySek * 12, 444000)
vabDailyApprox80Sek = round2((vabCappedAnnualSek * 0.80) / 260)
sgiSjukpenningCap2026 = 592000
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (2026 PBB & Caps: PBB SEK 59,200 -> 7.5 PBB VAB cap = SEK 444,000/yr [SEK 37,000/mo]; 10 PBB SGI cap = SEK 592,000/yr)**: `pbb2026=59200, vabCap2026=444000, sgiCap2026=592000` (S1).
2. **Case 2 (VAB below cap: monthly SEK 30,000 = SEK 360,000/yr -> uncapped, approx 80% daily = 288,000 / 260 = SEK 1,107.69/day)**: `monthlySalarySek=30000, vabCappedAnnualSek=360000, vabDailyApprox80Sek=1107.69` (S2).
3. **Case 3 (VAB above 2026 cap: monthly SEK 50,000 = SEK 600,000/yr -> capped at SEK 444,000/yr -> approx 80% daily = 355,200 / 260 = SEK 1,366.15/day)**: `monthlySalarySek=50000, vabCappedAnnualSek=444000, vabDailyApprox80Sek=1366.15` (S1, S2).
4. **Case 4 (Employer Sjuklön karensavdrag on SEK 52,000/mo -> weekly SEK 12,000 -> weekly sjuklön 80% = SEK 9,600 -> 20% karensavdrag = SEK 1,920.00)**: `monthlySalarySek=52000, weeklySickPay=9600, karensavdragSek=1920` (S2).
5. **Case 5 (Employer 1-week / 5-day sick leave on SEK 52,000/mo -> gross sjuklön SEK 9,600 - karensavdrag SEK 1,920 = SEK 7,680.00)**: `monthlySalarySek=52000, sickWorkdays=5, netEmployerSickPaySek=7680` (S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `LOW`): `calc.js` (`YEAR_PARAMS[2026]`) matches Case 1 (`PBB 59,200`, `VAB cap 444,000`, `SGI cap 592,000`) and Cases 4–5 (`9,600` weekly sjuklön, `1,920` karensavdrag, `7,680` net), while Cases 2–3 yield `SEK 1,074.46` and `SEK 1,325.17` per workday because `calc.js` applies the statutory `0.97 × 0.80` factor (`77.6%`) instead of the simplified `80%` benchmark (`1,107.69` / `1,366.15`).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Sweden 2026 Sjuklön (80%, 20% karensavdrag) and VAB (2026 PBB SEK 59,200 -> 7.5 PBB SEK 444,000 cap, 10 PBB SEK 592,000 SGI cap) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B14 SE | `implementation-bug` | MISMATCH (LOW): calc.js matches 2026 PBB/caps and Cases 1/4/5, but uses exact statutory 0.97x0.80 factor on Cases 2-3 (1,074.46 / 1,325.17 vs simplified 80% 1,107.69 / 1,366.15). | S1, S2 |
