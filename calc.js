'use strict';

// Region-locked Swedish statutory constants (R130 / R196).
// All monetary calculations use integer öre (1 SEK = 100 öre) to guarantee zero rounding drift.
const LAW_META = Object.freeze({
  region: 'SE',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2027-01-01',
  authority: 'Försäkringskassan & Riksdagen (Sjuklönelagen 1991:1047)',
  officialUrl: 'https://www.forsakringskassan.se/'
});

const YEAR_PARAMS = Object.freeze({
  2025: Object.freeze({
    year: 2025,
    pbbOre: 5880000,               // 58 800 SEK Prisbasbelopp 2025
    vabSgiCapOre: 44100000,        // 7.5 * 58 800 = 441 000 SEK/yr (36 750 SEK/mo)
    sjukpenningSgiCapOre: 58800000 // 10 * 58 800 = 588 000 SEK/yr
  }),
  2026: Object.freeze({
    year: 2026,
    pbbOre: 5920000,               // 59 200 SEK Prisbasbelopp 2026
    vabSgiCapOre: 44400000,        // 7.5 * 59 200 = 444 000 SEK/yr (37 000 SEK/mo)
    sjukpenningSgiCapOre: 59200000 // 10 * 59 200 = 592 000 SEK/yr
  })
});

function parseIsoDateUTC(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? '').trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const ms = Date.UTC(y, mo - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) {
    return null;
  }
  return ms;
}

function todayIsoUTC(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function diffCalendarDaysUTC(startIso, endIso) {
  const a = parseIsoDateUTC(startIso);
  const b = parseIsoDateUTC(endIso);
  if (a === null || b === null) return null;
  return Math.round((b - a) / 86400000);
}

function isLawReviewDue(nowInput = new Date(), meta = LAW_META) {
  const dueMs = parseIsoDateUTC(meta.reviewDue);
  if (dueMs === null) return false;
  let nowMs;
  if (typeof nowInput === 'string') {
    nowMs = parseIsoDateUTC(nowInput);
  } else {
    nowMs = parseIsoDateUTC(todayIsoUTC(nowInput));
  }
  if (nowMs === null) return false;
  return nowMs >= dueMs;
}

function parseSekOre(raw) {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || raw < 0) return 0;
    return Math.min(9999999999, Math.round(raw * 100));
  }
  const cleaned = String(raw ?? '').replace(/sek|kr|\s|\u00a0/gi, '').trim();
  if (!cleaned) return 0;
  const lastDot = cleaned.lastIndexOf('.');
  const lastComma = cleaned.lastIndexOf(',');
  let normalized = cleaned;
  if (lastComma > lastDot) {
    normalized = cleaned.replaceAll('.', '').replace(',', '.');
  } else if (lastDot > lastComma) {
    normalized = cleaned.replaceAll(',', '');
  } else {
    normalized = cleaned.replace(',', '.');
  }
  const val = Number.parseFloat(normalized);
  if (!Number.isFinite(val) || val < 0) return 0;
  return Math.min(9999999999, Math.round(val * 100));
}

function parseDecimal(raw, min = 0, max = 10000) {
  const cleaned = String(raw ?? '').trim().replace(',', '.');
  const val = Number.parseFloat(cleaned);
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

function formatSek(ore, lang = 'sv', decimals = 0) {
  const val = Math.round(ore) / 100;
  const locale = lang === 'sv' ? 'sv-SE' : 'en-GB';
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(val) + ' kr';
  } catch {
    return val.toFixed(decimals) + ' kr';
  }
}

function formatInputSek(ore) {
  if (!ore) return '';
  if (ore % 100 === 0) return String(ore / 100);
  return (ore / 100).toFixed(2).replace('.', ',');
}

function calculateSjuklonAndVab(rawInput = {}) {
  const year = rawInput.year === 2025 ? 2025 : 2026;
  const params = YEAR_PARAMS[year];
  const payMode = rawInput.payMode === 'hourly' ? 'hourly' : 'monthly';
  const weeklyHours = Math.max(1, Math.min(80, Number(rawInput.weeklyHours) || 40));
  const monthlySalaryOre = Math.max(0, Math.round(Number(rawInput.monthlySalaryOre) || 0));
  const hourlyInputOre = Math.max(0, Math.round(Number(rawInput.hourlyWageOre) || 0));

  const effectiveHourlyWageOre = payMode === 'monthly'
    ? Math.round((monthlySalaryOre * 12) / (52 * weeklyHours))
    : hourlyInputOre;

  const weeklySalaryOre = payMode === 'monthly'
    ? Math.round((monthlySalaryOre * 12) / 52)
    : Math.round(hourlyInputOre * weeklyHours);

  const annualWorkHours = Math.round(weeklyHours * 52 * 100) / 100;
  const baseMonthlyOre = payMode === 'monthly'
    ? monthlySalaryOre
    : Math.round((effectiveHourlyWageOre * annualWorkHours) / 12);

  // Sjuklön statutory constants: 80% sick pay, Karensavdrag = 20% of weekly sick pay.
  const weeklySickPayOre = Math.round((weeklySalaryOre * 80) / 100);
  const fullKarensavdragOre = Math.round((weeklySickPayOre * 20) / 100);

  const sickHours = Math.max(0, Math.min(500, Number(rawInput.sickHours) || 0));
  let calendarDays = Math.max(0, Math.min(365, Math.round(Number(rawInput.sickCalendarDays) || 0)));
  const dateSpanDays = diffCalendarDaysUTC(rawInput.sickStartDate, rawInput.sickEndDate);
  if (dateSpanDays !== null && dateSpanDays >= 0) {
    calendarDays = dateSpanDays + 1;
  }

  const relapseGapDays = diffCalendarDaysUTC(rawInput.prevSickEndDate, rawInput.sickStartDate);
  const autoRelapse = relapseGapDays !== null && relapseGapDays >= 1 && relapseGapDays <= 5;
  const isRelapse = Boolean(rawInput.relapseWithin5Days || autoRelapse);

  const employerWindowRatio = calendarDays > 14 ? 14 / calendarDays : 1;
  const employerSickHours = calendarDays > 14
    ? Math.round(sickHours * employerWindowRatio * 100) / 100
    : sickHours;
  const fkSickDays = Math.max(0, calendarDays - 14);

  const sickSalaryDeductionOre = Math.round(effectiveHourlyWageOre * employerSickHours);
  const grossSickPayOre = Math.round((sickSalaryDeductionOre * 80) / 100);
  const appliedKarensavdragOre = sickHours <= 0
    ? 0
    : (isRelapse ? 0 : Math.min(fullKarensavdragOre, grossSickPayOre));
  const karensCappedByRule = !isRelapse && sickHours > 0 && fullKarensavdragOre > grossSickPayOre;
  const netSickPayOre = grossSickPayOre - appliedKarensavdragOre;
  const sickNetPayImpactOre = sickSalaryDeductionOre - netSickPayOre;

  // VAB (Tillfällig föräldrapenning) statutory constants: 7.5 PBB cap, 0.97 * 0.80 (~77.6%).
  const defaultAnnualSgiOre = payMode === 'monthly'
    ? monthlySalaryOre * 12
    : Math.round(hourlyInputOre * annualWorkHours);
  const useCustomSgi = Boolean(rawInput.useCustomSgi);
  const annualSgiOre = useCustomSgi
    ? Math.max(0, Math.round(Number(rawInput.customAnnualSgiOre) || 0))
    : defaultAnnualSgiOre;

  const vabHours = Math.max(0, Math.min(500, Number(rawInput.vabHours) || 0));
  const vabCapOre = params.vabSgiCapOre;
  const vabCappedSgiOre = Math.min(annualSgiOre, vabCapOre);
  const vabIsCapped = annualSgiOre > vabCapOre;
  const vabCapMonthlyOre = Math.round(vabCapOre / 12);
  const vabCapUsagePct = vabCapOre > 0 ? Math.round((annualSgiOre * 100) / vabCapOre) : 0;

  const vabAnnualBenefitOre = Math.round((vabCappedSgiOre * 97 * 80) / 10000);
  const vabDailyBenefitOre = Math.round(vabAnnualBenefitOre / 365);
  const vabHourlyBenefitOre = annualWorkHours > 0 ? Math.round(vabAnnualBenefitOre / annualWorkHours) : 0;
  const vabGrossBenefitOre = annualWorkHours > 0
    ? Math.round((vabAnnualBenefitOre * vabHours) / annualWorkHours)
    : 0;
  const vabSalaryDeductionOre = Math.round(effectiveHourlyWageOre * vabHours);
  const vabNetPayImpactOre = vabSalaryDeductionOre - vabGrossBenefitOre;
  const vabEffectivePct = vabSalaryDeductionOre > 0
    ? Math.round((vabGrossBenefitOre * 1000) / vabSalaryDeductionOre) / 10
    : 0;

  // Day 15+ Försäkringskassan Sjukpenning reference (10 PBB cap, 0.97 * 0.80 / 365)
  const sjukpenningCappedSgiOre = Math.min(annualSgiOre, params.sjukpenningSgiCapOre);
  const fkDailySjukpenningOre = Math.round((sjukpenningCappedSgiOre * 97 * 80) / 10000 / 365);
  const fkEstimatedSjukpenningOre = fkSickDays * fkDailySjukpenningOre;

  // Combined monthly summary (exact integer-öre conservation)
  const totalSalaryDeductionOre = sickSalaryDeductionOre + vabSalaryDeductionOre;
  const totalBenefitsGrossOre = netSickPayOre + vabGrossBenefitOre;
  const totalNetPayLossOre = sickNetPayImpactOre + vabNetPayImpactOre;
  const estimatedMonthlyEmployerGrossOre = baseMonthlyOre - sickSalaryDeductionOre + netSickPayOre - vabSalaryDeductionOre;
  const estimatedTotalGrossWithFkOre = estimatedMonthlyEmployerGrossOre + vabGrossBenefitOre;

  const applyTaxEstimate = Boolean(rawInput.applyTaxEstimate);
  const taxRatePct = Math.max(0, Math.min(65, Number(rawInput.taxRatePct) ?? 30));
  const taxBasisOre = Math.max(0, estimatedTotalGrossWithFkOre);
  const estTaxOre = applyTaxEstimate ? Math.round((taxBasisOre * taxRatePct) / 100) : 0;
  const estNetAfterTaxOre = taxBasisOre - estTaxOre;

  return {
    year,
    params,
    payMode,
    weeklyHours,
    annualWorkHours,
    baseMonthlyOre,
    effectiveHourlyWageOre,
    weeklySalaryOre,
    weeklySickPayOre,
    fullKarensavdragOre,
    sickHours,
    employerSickHours,
    calendarDays,
    fkSickDays,
    isRelapse,
    autoRelapse,
    relapseGapDays,
    needsMedicalCert: calendarDays >= 8,
    exceedsEmployerWindow: calendarDays > 14,
    sickSalaryDeductionOre,
    grossSickPayOre,
    appliedKarensavdragOre,
    karensCappedByRule,
    netSickPayOre,
    sickNetPayImpactOre,
    annualSgiOre,
    vabHours,
    vabCapOre,
    vabCapMonthlyOre,
    vabCappedSgiOre,
    vabIsCapped,
    vabCapUsagePct,
    vabAnnualBenefitOre,
    vabDailyBenefitOre,
    vabHourlyBenefitOre,
    vabGrossBenefitOre,
    vabSalaryDeductionOre,
    vabNetPayImpactOre,
    vabEffectivePct,
    fkDailySjukpenningOre,
    fkEstimatedSjukpenningOre,
    totalSalaryDeductionOre,
    totalBenefitsGrossOre,
    totalNetPayLossOre,
    estimatedMonthlyEmployerGrossOre,
    estimatedTotalGrossWithFkOre,
    applyTaxEstimate,
    taxRatePct,
    estTaxOre,
    estNetAfterTaxOre
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    YEAR_PARAMS,
    parseIsoDateUTC,
    todayIsoUTC,
    diffCalendarDaysUTC,
    isLawReviewDue,
    parseSekOre,
    parseDecimal,
    formatSek,
    formatInputSek,
    calculateSjuklonAndVab
  };
}
