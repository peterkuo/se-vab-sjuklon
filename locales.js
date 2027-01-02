'use strict';

const messages = {
  sv: {
    title: 'SE Sjuklön & VAB Kalkylator (2026)',
    skipToMain: 'Hoppa till kalkylatorn',
    appName: 'SE Sjuklön & VAB 2026',
    appSub: 'Sjuklönelagen & FK · PBB 59 200 kr · VAB-tak 7,5 PBB (444 000 kr)',
    langLabel: 'Språk',
    offlineSave: 'Offline-fil',
    offlineTitle: 'Spara fristående offline-HTML',
    about: 'Om',
    close: 'Stäng',
    lawBadge: '2026 PBB 59 200 kr · Sjuklön 80 % − 20 % karensavdrag (dag 1–14) · VAB 7,5 PBB (444 000 kr/år) · SGI 10 PBB (592 000 kr/år)',
    msSickPay: 'Netto sjuklön',
    msVabTotal: 'VAB totalt',
    msNetLoss: 'Lönepåverkan',
    inputsHeading: 'Lön, sjukfrånvaro & VAB (2026)',
    resetBtn: 'Nollställ',
    presetBelow30k: '30k · Under tak',
    presetCliff37k: '37k · VAB-tak',
    presetAbove50k: '50k · Över tak',
    presetRelapse52k: '52k · Återinsjuknande',
    lblSalary: 'Månadslön före skatt (SEK)',
    hintSalary: 'Bruttomånadslön 1,00–500 000,00 kr (utan mellanslag). Årsinkomst = 12 × månadslön.',
    lblSickDays: 'Sjukdagar (arbetsdagar, 0–10)',
    hintSickDays: 'Arbetsdagar inom arbetsgivarens dag 1–14 (5 arbetsdagar/vecka). Dag 6+ kräver läkarintyg.',
    lblVabDays: 'VAB-dagar (heldagar, 0–120)',
    hintVabDays: 'Hela VAB-dagar hos Försäkringskassan (260 arbetsdagar/år).',
    lblRelapse: 'Återinsjuknande inom 5 kalenderdagar',
    optRelapseNo: 'Nej (normalt karensavdrag 20 %)',
    optRelapseYes: 'Ja (inget nytt karensavdrag)',
    hintRelapse: 'Återinsjuknanderegeln: nytt sjukfall inom 5 kalenderdagar ger 0 kr i karensavdrag.',
    lblVabFormula: 'VAB-beräkningsmodell',
    optFormulaStatutory: 'Lagstadgad FK-faktor 77,6 % (0,97 × 80 %)',
    optFormulaApprox80: 'Förenklad riktlinje 80 %',
    hintVabFormula: 'Socialförsäkringsbalken använder 0,97 × 80 % (77,6 %). Båda dagsbeloppen visas i tabellen.',
    lblApplyTax: 'Preliminärskatt (uppskattning)',
    optTaxNo: 'Visa före skatt (brutto)',
    optTaxYes: 'Visa schablonskatt',
    hintApplyTax: 'Valfri schablonberäkning på uppskattad månadsinkomst inkl. sjuklön och VAB.',
    lblTaxRate: 'Skattesats (%, 0–65)',
    hintTaxRate: 'Gäller endast när preliminärskatt är aktiverad (t.ex. 30 %).',
    saveToggle: 'Spara i denna webbläsare',
    clearSaved: 'Rensa sparade data',
    confirmClear: 'Bekräfta rensning?',
    cancelBtn: 'Avbryt',
    resultsHeading: 'Uträkning · Sjuklön & VAB',
    copyBtn: 'Kopiera',
    csvBtn: 'Exportera CSV',
    shareBtn: 'Dela',
    printBtn: 'Skriv ut A4',
    kpiNetSick: 'Netto sjuklön',
    kpiKarens: 'Karensavdrag',
    kpiVabTotal: 'VAB-ersättning',
    kpiNetLoss: 'Total löneskillnad',
    breakdownHeading: 'Specificerad uträkning (öre-exakt · 2026)',
    rowPbb: 'Prisbasbelopp 2026 (PBB)',
    rowAnnualSalary: 'Årslön (12 × månadslön)',
    rowWeeklySick: 'Genomsnittlig veckosjuklön (80 %)',
    rowSickDed: 'Löneavdrag vid sjukdom',
    rowGrossSick: 'Bruttosjuklön före karens (80 %)',
    rowKarens: 'Tillämpat karensavdrag',
    rowNetSick: 'Utbetald sjuklön (arbetsgivare)',
    rowVabCap: 'VAB SGI-underlag (tak 7,5 PBB = 444 000 kr)',
    rowVabDailyStat: 'VAB per arbetsdag (lagstadgad 77,6 %)',
    rowVabDaily80: 'VAB per arbetsdag (förenklad 80 %)',
    rowVabDed: 'Löneavdrag vid VAB',
    rowVabTotal: 'VAB-ersättning totalt (vald modell)',
    rowFkDay15: 'FK Sjukpenning ref. dag 15+ (tak 10 PBB)',
    rowEstGross: 'Uppskattad bruttomånad inkl. FK',
    rowEstTax: 'Preliminärskatt (schablon)',
    rowEstNet: 'Uppskattad nettoutbetalning',
    sourcesHeading: 'Rättslig grund (2026) & avgränsningar',
    caveatText: 'Endast för lokal beräkning och vägledning. Utgör inte formell juridisk eller skattemässig rådgivning eller myndighetsbeslut. Baserad på Sjuklönelagen (1991:1047) och Socialförsäkringsbalken för 2026 (PBB 59 200 kr; VAB-tak 444 000 kr; SGI-tak 592 000 kr). Kollektivavtal kan ha avvikande villkor.',
    aboutBody: 'Fristående lokal kalkylator för svensk sjuklön (80 % minus 20 % karensavdrag), 5-dagars återinsjuknanderegel och Försäkringskassans VAB (7,5 PBB-tak). All matematik körs i exakta heltalsören utan nätverksanrop.',
    browserUpdates: 'Automatiska onlineuppdateringar',
    checkUpdate: 'Sök efter uppdateringar',
    checking: 'Söker…',
    latest: 'Redan senaste versionen.',
    updated: 'Uppdatering sparad. Gäller vid nästa öppning.',
    updateFailed: 'Uppdatering misslyckades. Försök igen online.',
    stNormal: '2026 PBB 59 200 kr aktiv · VAB inom 7,5 PBB-taket (444 000 kr/år).',
    stVabCapped: 'Årsinkomsten överstiger VAB-taket på 444 000 kr/år (37 000 kr/mån). Överskjutande lön ersätts inte vid VAB.',
    stMedCert: 'Dag 8+ (≥ 6 arbetsdagar): Läkarintyg krävs till arbetsgivaren från sjukdag 8.',
    stRelapse: 'Återinsjuknanderegeln aktiv (≤ 5 kalenderdagar): karensavdraget är 0,00 kr.',
    stNoAbsence: 'Ingen sjuk- eller VAB-frånvaro angiven — full bruttolön beräknad.',
    errInvalidInput: 'Ogiltigt värde — korrigera markerat fält.',
    copied: 'Sammanfattning kopierad.',
    shared: 'Ren verktygslänk kopierad.',
    csvDone: 'CSV-fil exporterad.',
    copyFailed: 'Urklipp blockerat — kopiera texten manuellt nedan.',
    manualCopyLabel: 'Urklipp blockerat — markera och kopiera texten nedan:',
    undoNotice: 'Inmatning ändrad.',
    undoBtn: 'Ångra',
    conflictNotice: 'Sparade data ändrades i en annan flik.',
    reloadLatest: 'Ladda senaste',
    overwriteSaved: 'Skriv över',
    corruptNotice: 'Sparade webbläsardata är skadade.',
    recoverDefaults: 'Återställ',
    clearCorruptOnly: 'Rensa endast lagring',
    resetInputsToo: 'Rensa & nollställ fält',
    clearFailedNotice: 'Kunde inte rensa webbläsarlagringen.',
    retryClear: 'Försök igen',
    valPerDay: '/dag'
  },
  en: {
    title: 'Sweden Sick Pay (Sjuklön) & VAB Calculator (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'SE Sjuklön & VAB 2026',
    appSub: 'Sjuklönelagen & FK · 2026 PBB SEK 59,200 · VAB Cap 7.5 PBB (444,000 kr)',
    langLabel: 'Language',
    offlineSave: 'Offline file',
    offlineTitle: 'Download standalone offline HTML',
    about: 'About',
    close: 'Close',
    lawBadge: '2026 PBB 59,200 kr · Sjuklön 80% − 20% Karensavdrag (Days 1–14) · VAB 7.5 PBB (444,000 kr/yr) · SGI 10 PBB (592,000 kr/yr)',
    msSickPay: 'Net Sjuklön',
    msVabTotal: 'VAB Total',
    msNetLoss: 'Pay Impact',
    inputsHeading: 'Salary, Sick Leave & VAB (2026)',
    resetBtn: 'Reset',
    presetBelow30k: '30k · Below Cap',
    presetCliff37k: '37k · VAB Cliff',
    presetAbove50k: '50k · Above Cap',
    presetRelapse52k: '52k · Relapse',
    lblSalary: 'Monthly Gross Salary (SEK)',
    hintSalary: 'Gross monthly pay 1.00–500,000.00 SEK (ungrouped). Annual = 12 × monthly.',
    lblSickDays: 'Sick Workdays (0–10)',
    hintSickDays: 'Workdays in employer Days 1–14 window (5 workdays/week). 6+ workdays (Day 8+) requires Läkarintyg.',
    lblVabDays: 'VAB Days (full days, 0–120)',
    hintVabDays: 'Full child-care VAB workdays claimed from Försäkringskassan (260 workdays/yr).',
    lblRelapse: 'Relapse Within 5 Calendar Days',
    optRelapseNo: 'No (standard 20% Karensavdrag)',
    optRelapseYes: 'Yes (Karensavdrag waived)',
    hintRelapse: 'Återinsjuknanderegeln: falling ill again within 5 calendar days waives a second Karensavdrag.',
    lblVabFormula: 'VAB Formula Basis',
    optFormulaStatutory: 'Statutory FK factor 77.6% (0.97 × 80%)',
    optFormulaApprox80: 'Simplified 80% benchmark',
    hintVabFormula: 'Socialförsäkringsbalken applies 0.97 × 80% (77.6%). Both daily rates are shown in the breakdown.',
    lblApplyTax: 'Preliminary Tax Estimate',
    optTaxNo: 'Gross only (before tax)',
    optTaxYes: 'Apply flat tax estimate',
    hintApplyTax: 'Optional flat tax estimate on combined monthly gross including Sjuklön and VAB.',
    lblTaxRate: 'Tax Rate (%, 0–65)',
    hintTaxRate: 'Applied only when preliminary tax estimate is enabled (e.g., 30%).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Sjuklön & VAB Breakdown',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiNetSick: 'Net Sjuklön',
    kpiKarens: 'Karensavdrag',
    kpiVabTotal: 'VAB Benefit',
    kpiNetLoss: 'Total Pay Impact',
    breakdownHeading: 'Itemized Calculation (exact öre · 2026)',
    rowPbb: '2026 Price Base Amount (PBB)',
    rowAnnualSalary: 'Annual Gross Salary (12 × mo)',
    rowWeeklySick: 'Average Weekly Sjuklön (80%)',
    rowSickDed: 'Sick Salary Deduction',
    rowGrossSick: 'Gross Sjuklön Before Karens (80%)',
    rowKarens: 'Applied Karensavdrag',
    rowNetSick: 'Net Sjuklön (Employer)',
    rowVabCap: 'VAB SGI Base (7.5 PBB cap = 444,000 kr)',
    rowVabDailyStat: 'VAB Daily Rate (Statutory 77.6%)',
    rowVabDaily80: 'VAB Daily Rate (Simplified 80%)',
    rowVabDed: 'VAB Salary Deduction',
    rowVabTotal: 'Total VAB Benefit (Selected Mode)',
    rowFkDay15: 'FK Sjukpenning Ref. Day 15+ (10 PBB cap)',
    rowEstGross: 'Est. Monthly Gross incl. FK',
    rowEstTax: 'Preliminary Tax (Est.)',
    rowEstNet: 'Est. Net Take-Home',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'For local estimation reference only. Does not constitute formal legal, tax, or Försäkringskassan advice. Based on Sjuklönelagen (1991:1047) and Socialförsäkringsbalken for 2026 (PBB SEK 59,200; VAB cap SEK 444,000; SGI cap SEK 592,000). Collective agreements (kollektivavtal) may vary.',
    aboutBody: 'Standalone offline calculator for Swedish employer sick pay (80% Sjuklön minus 20% weekly Karensavdrag), 5-day relapse waiver, and Försäkringskassan VAB (7.5 PBB cap). All arithmetic runs locally in exact integer öre with zero network uploads.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Already up to date.',
    updated: 'Update saved. Applies next time you open the app.',
    updateFailed: 'Update failed. Try again when online.',
    stNormal: '2026 PBB SEK 59,200 active · Annual salary is within the 7.5 PBB VAB cap (SEK 444,000/yr).',
    stVabCapped: 'Annual salary exceeds the 7.5 PBB VAB cap (SEK 444,000/yr = SEK 37,000/mo). Earnings above the cap are not compensated for VAB.',
    stMedCert: 'Day 8+ (≥ 6 workdays): A medical certificate (Läkarintyg) is required by Day 8.',
    stRelapse: '5-day relapse rule active (Återinsjuknanderegeln): Karensavdrag is waived (0.00 kr).',
    stNoAbsence: 'No sick or VAB days entered — full gross monthly salary shown.',
    errInvalidInput: 'Invalid input — please correct the highlighted field.',
    copied: 'Summary copied.',
    shared: 'Clean tool link copied.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy the text manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Saved browser data is corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage only',
    resetInputsToo: 'Clear & reset fields',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry',
    valPerDay: '/day'
  },
  'zh-TW': {
    title: '瑞典 2026 病假工資（Sjuklön）與 VAB 給付試算',
    skipToMain: '跳至試算表',
    appName: '瑞典 Sjuklön & VAB 2026',
    appSub: 'Sjuklönelagen & FK · 2026 PBB 59,200 kr · VAB 上限 7.5 PBB（444,000 kr）',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載獨立離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '2026 PBB 59,200 kr · 雇主病假 80% 扣 20% Karensavdrag（第 1–14 日）· VAB 上限 7.5 PBB（444,000 kr/年）· SGI 10 PBB（592,000 kr/年）',
    msSickPay: '淨病假工資',
    msVabTotal: 'VAB 給付',
    msNetLoss: '薪資差額',
    inputsHeading: '月薪、病假與 VAB 設定（2026）',
    resetBtn: '重設',
    presetBelow30k: '30k · 上限內',
    presetCliff37k: '37k · VAB 臨界',
    presetAbove50k: '50k · 超上限',
    presetRelapse52k: '52k · 5日復發',
    lblSalary: '稅前月薪（SEK）',
    hintSalary: '稅前月薪 1.00–500,000.00 kr（不加千分位符號），年薪 = 12 × 月薪。',
    lblSickDays: '病假工作日數（0–10）',
    hintSickDays: '雇主第 1–14 日給付期內之工作日（每週 5 日）。達 6 日（第 8 曆日起）須附醫師證明（Läkarintyg）。',
    lblVabDays: 'VAB 照顧病童全天日數（0–120）',
    hintVabDays: '向 Försäkringskassan 申請之全天 VAB 日數（每年 260 工作日）。',
    lblRelapse: '5 個曆日內復發（Återinsjuknanderegeln）',
    optRelapseNo: '否（依規定扣 20% Karensavdrag）',
    optRelapseYes: '是（免再扣 Karensavdrag）',
    hintRelapse: '若於前次病假結束後 5 個曆日內再度請病假，免再扣除首日扣減額。',
    lblVabFormula: 'VAB 日額計算基準',
    optFormulaStatutory: '法定係數 77.6%（0.97 × 80%）',
    optFormulaApprox80: '簡化基準 80%',
    hintVabFormula: '瑞典社會保險法採 0.97 × 80%（77.6%）；明細表同時列出法定 77.6% 與簡化 80% 對照。',
    lblApplyTax: '暫估所得稅（選填）',
    optTaxNo: '僅顯示稅前（毛額）',
    optTaxYes: '套用單一稅率試算',
    hintApplyTax: '以單一暫估稅率估算含病假工資與 VAB 之稅後月實領。',
    lblTaxRate: '暫估稅率（%，0–65）',
    hintTaxRate: '僅於啟用暫估所得稅時套用（例如 30%）。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: 'Sjuklön 與 VAB 試算結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiNetSick: '淨病假工資',
    kpiKarens: 'Karensavdrag 扣減',
    kpiVabTotal: 'VAB 給付總額',
    kpiNetLoss: '總薪資差額',
    breakdownHeading: '逐項法定明細（整數 öre 精算 · 2026）',
    rowPbb: '2026 價格基數（PBB）',
    rowAnnualSalary: '換算年薪（12 × 月薪）',
    rowWeeklySick: '平均週病假工資（80%）',
    rowSickDed: '病假薪資扣除額',
    rowGrossSick: '扣減前病假工資（80%）',
    rowKarens: '實際扣除 Karensavdrag',
    rowNetSick: '雇主實付淨病假工資',
    rowVabCap: 'VAB 計薪上限（7.5 PBB = 444,000 kr）',
    rowVabDailyStat: 'VAB 每日給付（法定 77.6%）',
    rowVabDaily80: 'VAB 每日給付（簡化 80%）',
    rowVabDed: 'VAB 薪資扣除額',
    rowVabTotal: 'VAB 給付總額（所選基準）',
    rowFkDay15: '第 15 日起 FK Sjukpenning 參考（10 PBB）',
    rowEstGross: '估算當月含 FK 總毛額',
    rowEstTax: '暫估所得稅',
    rowEstNet: '估算稅後實領',
    sourcesHeading: '2026 法源依據與適用範圍',
    caveatText: '本工具僅供本機試算參考，不構成正式法律、稅務或 Försäkringskassan 核定意見。依據瑞典 Sjuklönelagen (1991:1047) 與 Socialförsäkringsbalken 2026 參數（PBB 59,200 kr、VAB 上限 444,000 kr、SGI 上限 592,000 kr）；團體協約（kollektivavtal）可能有額外給付。',
    aboutBody: '專為瑞典受僱者設計之離線病假工資（80% Sjuklön 扣 20% 週病假工資 Karensavdrag）、5 日復發免扣與 Försäkringskassan VAB（7.5 PBB 上限）試算器。全程以整數 öre 於本機運算，零資料上傳。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '已儲存更新，下次開啟時生效。',
    updateFailed: '更新失敗，請於連線後重試。',
    stNormal: '套用 2026 PBB 59,200 kr · 年薪未超過 VAB 7.5 PBB 上限（444,000 kr/年）。',
    stVabCapped: '年薪已超過 VAB 7.5 PBB 上限（444,000 kr/年，約月薪 37,000 kr），超出部分不計入 VAB 給付。',
    stMedCert: '第 8 曆日起（≥ 6 工作日）：雇主依法須收取醫師證明（Läkarintyg）。',
    stRelapse: '已啟用 5 日復發規則（Återinsjuknanderegeln）：本次免扣 Karensavdrag（0.00 kr）。',
    stNoAbsence: '未輸入病假或 VAB 日數 — 顯示完整稅前月薪。',
    errInvalidInput: '輸入格式或範圍有誤 — 請修正標記欄位。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨工具連結。',
    csvDone: '已匯出 CSV 檔案。',
    copyFailed: '剪貼簿受限 — 請手動複製下方文字。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '已更新欄位。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已變更已儲存資料。',
    reloadLatest: '載入最新',
    overwriteSaved: '覆寫儲存',
    corruptNotice: '瀏覽器儲存資料異常。',
    recoverDefaults: '還原',
    clearCorruptOnly: '僅清除儲存',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料。',
    retryClear: '重試',
    valPerDay: '/日'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).toLowerCase().replaceAll('_', '-');
  if (norm === 'zh-tw' || norm === 'zh-hk' || norm === 'zh-hant' || norm.startsWith('zh-hant-')) return 'zh-TW';
  const [base] = norm.split('-');
  if (base === 'sv') return 'sv';
  if (base === 'en') return 'en';
  if (base === 'zh') return 'zh-TW';
  return null;
}

function detectLanguage(preferences, language) {
  const list = Array.isArray(preferences) ? preferences : [];
  for (const tag of list) {
    const m = matchLanguage(tag);
    if (m) return m;
  }
  return matchLanguage(language) || 'sv';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
