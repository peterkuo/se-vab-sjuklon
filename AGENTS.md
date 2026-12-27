# se-vab-sjuklon 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫（`../webapp-kit/NEW-APP-PLAYBOOK.md`、`../webapp-kit/languages.md` 與 `../webapp-kit/docs/KNOWLEDGE-CALC-FINANCE.md`）。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

## 本專案分類與特有規範

- **地區與法規分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="SE"`（Sweden，瑞典《病假工資法》Sjuklönelagen 1991:1047 與社會保險局 Försäkringskassan VAB / Sjukpenning 制度）。
- **語系與頂列（R127）**：Beta 期豁免採雙語 `[sv, en]`（其餘語系依首選回退 `en`），`#language` 與 `#share` 均收進「？」說明彈窗頂端，`<header>` 不得放置語言選單，維持手機 `390×844` 單行 `≤ 56px`。摘除 `Beta` 轉正式版前必補齊全 18 語系 UI。
- **法規常數 `LAW_META` 與跨年度提醒（R130）**：`calc.js` 導出標準 `LAW_META`（`region: 'SE'`、`taxYear: '2025-2026'`、`reviewDue: '2027-01-01'`）與 `YEAR_PARAMS`（2025 PBB `58 800` SEK / 2026 PBB `59 200` SEK）。超過 `reviewDue` 自動顯示低調黃條提醒查核最新公告，但保持開放試算。
- **運算精確度底線（R132）**：所有金額以整數 *öre*（`1 SEK = 100 öre`）運算確保零尾差守恆；所有天數與 5 日內復發（Återinsjuknanderegeln）間距以 `Date.UTC()` 運算免疫 DST 誤差；`@media print` 強制保留 `[hidden] { display: none !important; }` 並直出 A4 報表。
- **GH 單線解耦**：新 App 首發僅在本機完成提交、Local 登記與釋鎖，**嚴禁在開發對話各自執行 `gh repo create` 或 `git push`**，統一由「GH 發布員」單線建倉、啟用 Pages 與投遞公開清單。
