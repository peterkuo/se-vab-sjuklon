'use strict';

(() => {
  const STORAGE_KEY = 'se-vab-sjuklon.state.v1';
  const LANG_KEY = 'se-vab-sjuklon.language';
  const SCHEMA_VERSION = 1;

  const el = id => document.getElementById(id);
  const dialog = document.querySelector('dialog');
  const language = el('language');
  const toast = el('toast');
  let toastTimer = 0;

  function showToast(message, durationMs = 1900) {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = String(message ?? '');
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      if (typeof toast.hidePopover === 'function') {
        try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      }
    }, durationMs);
  }

  function defaultSampleState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      year: 2026,
      payMode: 'monthly',
      monthlySalaryOre: 3800000, // 38 000 kr/mo (slightly above 7.5 PBB 37 000 kr cap)
      hourlyWageOre: 22000,
      weeklyHours: 40,
      sickHours: 16,
      sickCalendarDays: 2,
      relapseWithin5Days: false,
      sickStartDate: '',
      sickEndDate: '',
      prevSickEndDate: '',
      vabHours: 8,
      useCustomSgi: false,
      customAnnualSgiOre: 45600000,
      applyTaxEstimate: false,
      taxRatePct: 30
    };
  }

  function emptyState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      year: 2026,
      payMode: 'monthly',
      monthlySalaryOre: 0,
      hourlyWageOre: 0,
      weeklyHours: 40,
      sickHours: 0,
      sickCalendarDays: 0,
      relapseWithin5Days: false,
      sickStartDate: '',
      sickEndDate: '',
      prevSickEndDate: '',
      vabHours: 0,
      useCustomSgi: false,
      customAnnualSgiOre: 0,
      applyTaxEstimate: false,
      taxRatePct: 30
    };
  }

  function sanitizeState(raw) {
    const base = defaultSampleState();
    if (!raw || typeof raw !== 'object') return base;
    return {
      schemaVersion: SCHEMA_VERSION,
      year: raw.year === 2025 ? 2025 : 2026,
      payMode: raw.payMode === 'hourly' ? 'hourly' : 'monthly',
      monthlySalaryOre: Math.max(0, Math.min(9999999999, Math.round(Number(raw.monthlySalaryOre) || 0))),
      hourlyWageOre: Math.max(0, Math.min(99999999, Math.round(Number(raw.hourlyWageOre) || 0))),
      weeklyHours: Math.max(1, Math.min(80, Number(raw.weeklyHours) || 40)),
      sickHours: Math.max(0, Math.min(500, Number(raw.sickHours) || 0)),
      sickCalendarDays: Math.max(0, Math.min(365, Math.round(Number(raw.sickCalendarDays) || 0))),
      relapseWithin5Days: Boolean(raw.relapseWithin5Days),
      sickStartDate: typeof raw.sickStartDate === 'string' && parseIsoDateUTC(raw.sickStartDate) !== null ? raw.sickStartDate : '',
      sickEndDate: typeof raw.sickEndDate === 'string' && parseIsoDateUTC(raw.sickEndDate) !== null ? raw.sickEndDate : '',
      prevSickEndDate: typeof raw.prevSickEndDate === 'string' && parseIsoDateUTC(raw.prevSickEndDate) !== null ? raw.prevSickEndDate : '',
      vabHours: Math.max(0, Math.min(500, Number(raw.vabHours) || 0)),
      useCustomSgi: Boolean(raw.useCustomSgi),
      customAnnualSgiOre: Math.max(0, Math.min(9999999999, Math.round(Number(raw.customAnnualSgiOre) || 0))),
      applyTaxEstimate: Boolean(raw.applyTaxEstimate),
      taxRatePct: Math.max(0, Math.min(65, Number(raw.taxRatePct) ?? 30))
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultSampleState();
      return sanitizeState(JSON.parse(raw));
    } catch {
      return defaultSampleState();
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch {}
  }

  let state = loadState();
  let undoSnapshot = null;
  let activeTab = 'tabSjuklon';
  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

  function currentLang() {
    return choice || detectLanguage(navigator.languages, navigator.language);
  }

  function fmtTpl(str, vars = {}) {
    return String(str ?? '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  }

  function translate() {
    const code = currentLang();
    const t = messages[code];
    document.documentElement.lang = code;
    document.documentElement.dir = 'ltr';
    if (language) {
      language.options[0].textContent = t.auto;
      language.value = choice || 'auto';
    }
    for (const id of ['language', 'help', 'close']) {
      const node = el(id);
      if (node) node.setAttribute('aria-label', t[id]);
    }
    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (Object.hasOwn(t, key)) node.textContent = t[key];
    }
    const moreApps = el('moreApps');
    if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : 'v001';
      const params = new URLSearchParams({ app: 'se-vab-sjuklon', v: ver, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
  }

  function syncInputsFromState() {
    el('monthlySalary').value = formatInputSek(state.monthlySalaryOre);
    el('hourlyWage').value = formatInputSek(state.hourlyWageOre);
    el('weeklyHours').value = state.weeklyHours ? String(state.weeklyHours).replace('.', ',') : '';
    el('sickHours').value = state.sickHours ? String(state.sickHours).replace('.', ',') : '0';
    el('sickCalendarDays').value = state.sickCalendarDays ? String(state.sickCalendarDays) : '0';
    el('relapseToggle').checked = state.relapseWithin5Days;
    el('sickStartDate').value = state.sickStartDate;
    el('sickEndDate').value = state.sickEndDate;
    el('prevSickEndDate').value = state.prevSickEndDate;
    el('vabHours').value = state.vabHours ? String(state.vabHours).replace('.', ',') : '0';
    el('useCustomSgi').checked = state.useCustomSgi;
    el('customAnnualSgi').value = formatInputSek(state.customAnnualSgiOre);
    el('applyTaxEstimate').checked = state.applyTaxEstimate;
    el('taxRatePct').value = String(state.taxRatePct);
  }

  function updateToggleUI() {
    el('year2025').classList.toggle('is-selected', state.year === 2025);
    el('year2026').classList.toggle('is-selected', state.year === 2026);
    el('payMonthly').classList.toggle('is-selected', state.payMode === 'monthly');
    el('payHourly').classList.toggle('is-selected', state.payMode === 'hourly');
    el('monthlyField').hidden = state.payMode !== 'monthly';
    el('hourlyField').hidden = state.payMode !== 'hourly';
    el('customSgiField').hidden = !state.useCustomSgi;
    el('taxRateField').hidden = !state.applyTaxEstimate;
    el('undoBtn').hidden = !undoSnapshot;

    const sickPresets = [
      ['sickPreset0', 0], ['sickPreset4', 4], ['sickPreset8', 8], ['sickPreset16', 16], ['sickPreset40', 40]
    ];
    for (const [id, val] of sickPresets) {
      el(id).classList.toggle('is-selected', Math.abs(state.sickHours - val) < 0.01);
    }
    const vabPresets = [
      ['vabPreset0', 0], ['vabPreset4', 4], ['vabPreset8', 8], ['vabPreset16', 16]
    ];
    for (const [id, val] of vabPresets) {
      el(id).classList.toggle('is-selected', Math.abs(state.vabHours - val) < 0.01);
    }
  }

  function addRow(tbody, label, basis, amountText, rowClass = '') {
    const tr = document.createElement('tr');
    if (rowClass) tr.className = rowClass;
    const td1 = document.createElement('td');
    td1.textContent = label;
    const td2 = document.createElement('td');
    td2.textContent = basis;
    const td3 = document.createElement('td');
    td3.className = 'num';
    td3.dir = 'ltr';
    td3.textContent = amountText;
    tr.append(td1, td2, td3);
    tbody.append(tr);
  }

  function renderResults() {
    const lang = currentLang();
    const t = messages[lang];
    const res = calculateSjuklonAndVab(state);

    // Cross-year review alert banner (R130)
    el('lawExpiryBanner').hidden = !isLawReviewDue();

    updateToggleUI();

    el('derivedHourlyText').textContent = formatSek(res.effectiveHourlyWageOre, lang, 2) + '/h';
    el('summaryYearBadge').textContent = `${res.year} · PBB ${formatSek(res.params.pbbOre, lang, 0)}`;

    // Mobile live strip
    el('liveSjuklonVal').textContent = formatSek(res.netSickPayOre, lang, 0);
    el('liveVabVal').textContent = formatSek(res.vabGrossBenefitOre, lang, 0);
    const impactSign = res.totalNetPayLossOre > 0 ? '−' : '';
    el('liveImpactVal').textContent = impactSign + formatSek(Math.abs(res.totalNetPayLossOre), lang, 0);

    // VAB cap gauge
    const capStatus = el('vabCapStatus');
    capStatus.textContent = res.vabIsCapped ? t.vabAboveCap : t.vabBelowCap;
    capStatus.className = 'cap-badge ' + (res.vabIsCapped ? 'is-over' : 'is-ok');
    const bar = el('vabCapBar');
    bar.style.width = Math.min(100, res.vabCapUsagePct) + '%';
    bar.classList.toggle('is-over', res.vabIsCapped);
    el('vabSgiMeta').textContent = formatSek(res.annualSgiOre, lang, 0);
    el('vabCapLimitMeta').textContent = formatSek(res.vabCapOre, lang, 0);

    // KPI Cards
    el('kpiNetSjuklonVal').textContent = formatSek(res.netSickPayOre, lang, 0);
    el('kpiKarensVal').textContent = res.appliedKarensavdragOre > 0
      ? '−' + formatSek(res.appliedKarensavdragOre, lang, 0)
      : formatSek(0, lang, 0);
    el('kpiKarensSub').textContent = res.isRelapse && res.sickHours > 0
      ? t.kpiKarensWaived
      : (res.karensCappedByRule ? t.kpiKarensCapped : t.kpiKarensSub);
    el('kpiVabVal').textContent = formatSek(res.vabGrossBenefitOre, lang, 0);
    el('kpiVabSub').textContent = fmtTpl(t.kpiVabSub, { cap: formatSek(res.vabCapOre, lang, 0) });
    el('kpiImpactVal').textContent = (res.totalNetPayLossOre > 0 ? '−' : '') + formatSek(Math.abs(res.totalNetPayLossOre), lang, 0);

    // Milestones
    const mList = el('milestoneList');
    mList.replaceChildren();
    const addMilestone = (text, isInfo = false) => {
      const li = document.createElement('li');
      li.className = 'milestone-item' + (isInfo ? ' is-info' : '');
      li.textContent = text;
      mList.append(li);
    };
    if (res.isRelapse && res.sickHours > 0) addMilestone(t.milestoneRelapse, true);
    if (res.karensCappedByRule) addMilestone(t.milestoneSpärr, true);
    if (res.needsMedicalCert) addMilestone(t.milestoneMedCert, false);
    if (res.exceedsEmployerWindow) {
      addMilestone(fmtTpl(t.milestoneFkDay15, {
        days: res.fkSickDays,
        daily: formatSek(res.fkDailySjukpenningOre, lang, 0)
      }), false);
    }
    if (res.vabIsCapped && res.vabHours > 0) {
      addMilestone(fmtTpl(t.milestoneVabCapped, {
        sgi: formatSek(res.annualSgiOre, lang, 0),
        cap: formatSek(res.vabCapOre, lang, 0),
        pct: String(res.vabEffectivePct).replace('.', lang === 'sv' ? ',' : '.')
      }), false);
    }

    // Breakdown Table (exact integer-öre values)
    const tbody = el('breakdownBody');
    tbody.replaceChildren();
    addRow(tbody, t.rowHourlyRate, t.basisHourly, formatSek(res.effectiveHourlyWageOre, lang, 2));
    addRow(tbody, t.rowWeeklySickPay, t.basisWeekly80, formatSek(res.weeklySickPayOre, lang, 0));
    addRow(
      tbody,
      t.rowSickDeduction,
      fmtTpl(t.basisHours, { h: res.employerSickHours }),
      res.sickSalaryDeductionOre > 0 ? '−' + formatSek(res.sickSalaryDeductionOre, lang, 2) : formatSek(0, lang, 2),
      res.sickSalaryDeductionOre > 0 ? 'is-deduct' : ''
    );
    addRow(tbody, t.rowGrossSickPay, t.basis80Pct, formatSek(res.grossSickPayOre, lang, 2));
    const karensBasis = res.isRelapse && res.sickHours > 0
      ? t.basisRelapse0
      : (res.karensCappedByRule ? t.basisSpärr : t.basis20Weekly);
    addRow(
      tbody,
      t.rowKarens,
      karensBasis,
      res.appliedKarensavdragOre > 0 ? '−' + formatSek(res.appliedKarensavdragOre, lang, 2) : formatSek(0, lang, 2),
      res.appliedKarensavdragOre > 0 ? 'is-deduct' : ''
    );
    addRow(tbody, t.rowNetSickPay, t.kpiSickSub, formatSek(res.netSickPayOre, lang, 2), 'is-benefit');

    if (res.exceedsEmployerWindow) {
      addRow(
        tbody,
        t.rowFkSjukpenning,
        fmtTpl(t.basisFkDays, { d: res.fkSickDays, daily: formatSek(res.fkDailySjukpenningOre, lang, 0) }),
        formatSek(res.fkEstimatedSjukpenningOre, lang, 0),
        'is-benefit'
      );
    }

    addRow(
      tbody,
      t.rowVabDeduction,
      fmtTpl(t.basisVabDeduct, { h: res.vabHours }),
      res.vabSalaryDeductionOre > 0 ? '−' + formatSek(res.vabSalaryDeductionOre, lang, 2) : formatSek(0, lang, 2),
      res.vabSalaryDeductionOre > 0 ? 'is-deduct' : ''
    );
    addRow(
      tbody,
      t.rowVabBenefit,
      fmtTpl(t.basisVabHours, { h: res.vabHours }),
      formatSek(res.vabGrossBenefitOre, lang, 2),
      'is-benefit'
    );
    addRow(tbody, t.rowEmployerGross, t.basisMonthly, formatSek(Math.max(0, res.estimatedMonthlyEmployerGrossOre), lang, 0));
    addRow(tbody, t.rowTotalWithFk, t.basisEmployerPlusFk, formatSek(Math.max(0, res.estimatedTotalGrossWithFkOre), lang, 0), 'is-total');

    if (res.applyTaxEstimate) {
      addRow(
        tbody,
        t.rowEstTax,
        fmtTpl(t.basisTaxRate, { pct: res.taxRatePct }),
        '−' + formatSek(res.estTaxOre, lang, 0),
        'is-deduct'
      );
      addRow(tbody, t.rowEstNet, t.rowTotalWithFk, formatSek(res.estNetAfterTaxOre, lang, 0), 'is-total');
    }
  }

  function setTab(tabId) {
    activeTab = tabId;
    const map = {
      tabSjuklon: 'panelInputs',
      tabVab: 'panelVab',
      tabSummary: 'panelSummary'
    };
    for (const [tid, pid] of Object.entries(map)) {
      el(tid).setAttribute('aria-selected', String(tid === tabId));
      el(pid).classList.toggle('is-active', tid === tabId);
    }
    const strip = el('mobileLiveStrip');
    if (strip) strip.hidden = tabId === 'tabSummary';
    const util = el('utilityActions');
    if (util) util.classList.toggle('is-summary-hidden', tabId === 'tabSummary');
  }

  function csvEscape(val) {
    const str = String(val ?? '');
    // Neutralize CSV formula injection (R190)
    const safe = /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
    return '"' + safe.replaceAll('"', '""') + '"';
  }

  function buildCsvContent() {
    const lang = currentLang();
    const t = messages[lang];
    const res = calculateSjuklonAndVab(state);
    const karensBasis = res.isRelapse && res.sickHours > 0
      ? t.basisRelapse0
      : (res.karensCappedByRule ? t.basisSpärr : t.basis20Weekly);
    const rows = [
      [t.colItem, t.colBasis, t.colAmount],
      [t.yearLabel, String(res.year), formatSek(res.params.pbbOre, lang, 0)],
      [t.rowHourlyRate, t.basisHourly, (res.effectiveHourlyWageOre / 100).toFixed(2)],
      [t.rowSickDeduction, fmtTpl(t.basisHours, { h: res.employerSickHours }), (-res.sickSalaryDeductionOre / 100).toFixed(2)],
      [t.rowGrossSickPay, t.basis80Pct, (res.grossSickPayOre / 100).toFixed(2)],
      [t.rowKarens, karensBasis, (-res.appliedKarensavdragOre / 100).toFixed(2)],
      [t.rowNetSickPay, t.kpiSickSub, (res.netSickPayOre / 100).toFixed(2)],
      ...(res.exceedsEmployerWindow
        ? [[t.rowFkSjukpenning, fmtTpl(t.basisFkDays, { d: res.fkSickDays, daily: formatSek(res.fkDailySjukpenningOre, lang, 0) }), (res.fkEstimatedSjukpenningOre / 100).toFixed(2)]]
        : []),
      [t.rowVabDeduction, fmtTpl(t.basisVabDeduct, { h: res.vabHours }), (-res.vabSalaryDeductionOre / 100).toFixed(2)],
      [t.rowVabBenefit, fmtTpl(t.basisVabHours, { h: res.vabHours }), (res.vabGrossBenefitOre / 100).toFixed(2)],
      [t.rowTotalWithFk, t.basisEmployerPlusFk, (Math.max(0, res.estimatedTotalGrossWithFkOre) / 100).toFixed(2)],
      ...(res.applyTaxEstimate
        ? [
            [t.rowEstTax, fmtTpl(t.basisTaxRate, { pct: res.taxRatePct }), (-res.estTaxOre / 100).toFixed(2)],
            [t.rowEstNet, t.rowTotalWithFk, (res.estNetAfterTaxOre / 100).toFixed(2)]
          ]
        : [])
    ];
    return '\uFEFF' + rows.map(r => r.map(csvEscape).join(',')).join('\r\n');
  }

  function buildTextSummary() {
    const lang = currentLang();
    const t = messages[lang];
    const res = calculateSjuklonAndVab(state);
    return [
      `${t.appTitle} (${res.year})`,
      `${t.kpiNetSjuklon}: ${formatSek(res.netSickPayOre, lang, 0)} (${t.kpiKarens}: ${formatSek(res.appliedKarensavdragOre, lang, 0)})`,
      `${t.kpiVabBenefit}: ${formatSek(res.vabGrossBenefitOre, lang, 0)} (${res.vabHours}h)`,
      `${t.kpiNetImpact}: ${res.totalNetPayLossOre > 0 ? '-' : ''}${formatSek(Math.abs(res.totalNetPayLossOre), lang, 0)}`
    ].join('\n');
  }

  async function copyText(text, okMsg, failMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        showToast(okMsg);
        return true;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? okMsg : failMsg);
      return ok;
    } catch {
      showToast(failMsg);
      return false;
    }
  }

  function commitAndRender() {
    saveState(state);
    renderResults();
  }

  function bindEvents() {
    for (const tid of ['tabSjuklon', 'tabVab', 'tabSummary']) {
      el(tid).onclick = () => setTab(tid);
    }

    el('year2025').onclick = () => { state.year = 2025; commitAndRender(); };
    el('year2026').onclick = () => { state.year = 2026; commitAndRender(); };
    el('payMonthly').onclick = () => { state.payMode = 'monthly'; commitAndRender(); };
    el('payHourly').onclick = () => { state.payMode = 'hourly'; commitAndRender(); };

    el('monthlySalary').oninput = e => {
      state.monthlySalaryOre = parseSekOre(e.target.value);
      commitAndRender();
    };
    el('hourlyWage').oninput = e => {
      state.hourlyWageOre = parseSekOre(e.target.value);
      commitAndRender();
    };
    el('weeklyHours').oninput = e => {
      state.weeklyHours = parseDecimal(e.target.value, 1, 80);
      commitAndRender();
    };
    el('sickHours').oninput = e => {
      state.sickHours = parseDecimal(e.target.value, 0, 500);
      if (state.sickHours > 0 && state.sickCalendarDays === 0) {
        state.sickCalendarDays = Math.max(1, Math.ceil(state.sickHours / 8));
        el('sickCalendarDays').value = String(state.sickCalendarDays);
      }
      commitAndRender();
    };
    el('sickCalendarDays').oninput = e => {
      state.sickCalendarDays = Math.round(parseDecimal(e.target.value, 0, 365));
      commitAndRender();
    };
    el('relapseToggle').onchange = e => {
      state.relapseWithin5Days = e.target.checked;
      commitAndRender();
    };
    el('sickStartDate').onchange = e => {
      state.sickStartDate = e.target.value;
      const span = diffCalendarDaysUTC(state.sickStartDate, state.sickEndDate);
      if (span !== null && span >= 0) {
        state.sickCalendarDays = span + 1;
        el('sickCalendarDays').value = String(state.sickCalendarDays);
      }
      commitAndRender();
    };
    el('sickEndDate').onchange = e => {
      state.sickEndDate = e.target.value;
      const span = diffCalendarDaysUTC(state.sickStartDate, state.sickEndDate);
      if (span !== null && span >= 0) {
        state.sickCalendarDays = span + 1;
        el('sickCalendarDays').value = String(state.sickCalendarDays);
      }
      commitAndRender();
    };
    el('prevSickEndDate').onchange = e => {
      state.prevSickEndDate = e.target.value;
      commitAndRender();
    };

    const sickPresetMap = [
      ['sickPreset0', 0, 0],
      ['sickPreset4', 4, 1],
      ['sickPreset8', 8, 1],
      ['sickPreset16', 16, 2],
      ['sickPreset40', 40, 5]
    ];
    for (const [id, hrs, days] of sickPresetMap) {
      el(id).onclick = () => {
        state.sickHours = hrs;
        state.sickCalendarDays = days;
        state.sickStartDate = '';
        state.sickEndDate = '';
        syncInputsFromState();
        commitAndRender();
      };
    }

    el('vabHours').oninput = e => {
      state.vabHours = parseDecimal(e.target.value, 0, 500);
      commitAndRender();
    };
    for (const [id, hrs] of [['vabPreset0', 0], ['vabPreset4', 4], ['vabPreset8', 8], ['vabPreset16', 16]]) {
      el(id).onclick = () => {
        state.vabHours = hrs;
        syncInputsFromState();
        commitAndRender();
      };
    }

    el('useCustomSgi').onchange = e => {
      state.useCustomSgi = e.target.checked;
      commitAndRender();
    };
    el('customAnnualSgi').oninput = e => {
      state.customAnnualSgiOre = parseSekOre(e.target.value);
      commitAndRender();
    };
    el('applyTaxEstimate').onchange = e => {
      state.applyTaxEstimate = e.target.checked;
      commitAndRender();
    };
    el('taxRatePct').oninput = e => {
      state.taxRatePct = parseDecimal(e.target.value, 0, 65);
      commitAndRender();
    };

    el('loadSampleBtn').onclick = () => {
      undoSnapshot = { ...state };
      state = defaultSampleState();
      syncInputsFromState();
      commitAndRender();
      showToast(messages[currentLang()].sampleLoadedToast);
    };

    el('resetBtn').onclick = () => {
      undoSnapshot = { ...state };
      state = emptyState();
      syncInputsFromState();
      commitAndRender();
      showToast(messages[currentLang()].resetToast);
    };

    el('undoBtn').onclick = () => {
      if (!undoSnapshot) return;
      state = sanitizeState(undoSnapshot);
      undoSnapshot = null;
      syncInputsFromState();
      commitAndRender();
      showToast(messages[currentLang()].restoredToast);
    };

    el('printBtn').onclick = () => {
      showToast(messages[currentLang()].printOpened);
      try { window.print(); } catch {}
    };

    el('exportCsvBtn').onclick = () => {
      try {
        const csv = buildCsvContent();
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('href', url);
        a.setAttribute('download', `se-sjuklon-vab-${state.year}.csv`);
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(messages[currentLang()].csvExported);
      } catch {}
    };

    el('copySummaryBtn').onclick = () => {
      const t = messages[currentLang()];
      copyText(buildTextSummary(), t.summaryCopied, t.copyFailed);
    };

    el('help').onclick = () => dialog.showModal();

    if (language) {
      language.onchange = () => {
        choice = matchLanguage(language.value);
        try {
          if (choice) localStorage.setItem(LANG_KEY, choice);
          else localStorage.removeItem(LANG_KEY);
        } catch {}
        if (location.protocol !== 'file:') {
          const url = new URL(location.href);
          url.searchParams.delete('lang');
          history.replaceState(null, '', url);
        }
        translate();
        renderResults();
      };
    }

    const shareBtn = el('share');
    if (shareBtn) {
      shareBtn.onclick = async () => {
        const t = messages[currentLang()];
        const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
        const title = document.title;
        const summary = url ? `${title} — ${url}` : title;
        if (typeof navigator.share === 'function') {
          try {
            await navigator.share(url ? { title, text: title, url } : { title, text: title });
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
        await copyText(summary, t.shareCopied, t.shareFailed);
      };
    }

    window.addEventListener('languagechange', () => {
      if (!choice) {
        translate();
        renderResults();
      }
    });

    el('fatalRecoverBtn').onclick = () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      state = defaultSampleState();
      el('fatalBanner').hidden = true;
      syncInputsFromState();
      commitAndRender();
    };
  }

  // Expose safe reload check for site.js manual PWA updates.
  window.isSafeToReload = () => {
    const active = document.activeElement;
    return !active || active.tagName !== 'INPUT';
  };

  try {
    el('version').textContent = typeof RELEASE === 'string' ? RELEASE : 'v001';
    if (language) {
      language.add(new Option('', 'auto'));
      for (const [code, text] of Object.entries(messages)) {
        language.add(new Option(text.name, code));
      }
    }
    translate();
    syncInputsFromState();
    bindEvents();
    renderResults();
  } catch (err) {
    console.error(err);
    const banner = el('fatalBanner');
    if (banner) banner.hidden = false;
  }
})();
