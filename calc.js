/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.seVabSjuklonCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('se-vab-sjuklon: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "se-vab-sjuklon-2026",
    region: "SE",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-01",
    authority: "Regeringskansliet / SCB & Försäkringskassan — Sjuklönelagen (1991:1047) & Socialförsäkringsbalken (2026 PBB = SEK 59,200)",
    officialUrl: "https://www.forsakringskassan.se/privatperson/foralder/vard-av-barn-vab",
    currency: "SEK",
    timeZone: "Europe/Stockholm"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'se-vab-sjuklon-state-v2',
    mirrorV2: 'se-vab-sjuklon-mirror-v2',
    optIn: 'se-vab-sjuklon-optin-v2',
    optInGen: 'se-vab-sjuklon-optingen-v2',
    lang: 'se-vab-sjuklon-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "monthlySalarySek": "40000.00",
  "sickWorkdays": "5",
  "vabDays": "3",
  "relapseWithin5Days": "false",
  "vabFormula": "statutory_776",
  "applyTaxEstimate": "false",
  "taxRatePct": "30"
});

  const PRESETS = Object.freeze({
  "belowCap30k": {
    "monthlySalarySek": "30000.00",
    "sickWorkdays": "3",
    "vabDays": "2",
    "relapseWithin5Days": "false",
    "vabFormula": "statutory_776",
    "applyTaxEstimate": "false",
    "taxRatePct": "30"
  },
  "vabCapCliff37k": {
    "monthlySalarySek": "37000.00",
    "sickWorkdays": "5",
    "vabDays": "3",
    "relapseWithin5Days": "false",
    "vabFormula": "statutory_776",
    "applyTaxEstimate": "false",
    "taxRatePct": "30"
  },
  "aboveCap50k": {
    "monthlySalarySek": "50000.00",
    "sickWorkdays": "5",
    "vabDays": "4",
    "relapseWithin5Days": "false",
    "vabFormula": "statutory_776",
    "applyTaxEstimate": "false",
    "taxRatePct": "30"
  },
  "relapse52k": {
    "monthlySalarySek": "52000.00",
    "sickWorkdays": "5",
    "vabDays": "0",
    "relapseWithin5Days": "true",
    "vabFormula": "statutory_776",
    "applyTaxEstimate": "false",
    "taxRatePct": "30"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeSeVabSjuklon: evaluate,
    evaluateRuntimeWithDrafts
  });
});
