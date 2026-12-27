# se-vab-sjuklon 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `se-vab-sjuklon` 專案專屬知識（壓縮後 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 為在瑞典工作或育兒的受僱者提供 100% 離線、零上傳的試算工具，一屏算出雇主前 14 天病假工資（80% *Sjuklön* − 20% 週病假工資 *Karensavdrag*）與社會保險局 *Försäkringskassan VAB*（7.5 PBB 上限與 `0.97 × 0.80` 實領換算）。

### 🏛️ 不可動憲法原則
- 屬 **(A) 類硬法規地區限定**（`data-region="SE"`），嚴守整數 *öre* 零尾差守恆與 `Date.UTC()` 日期運算。
- 最高原則：**「真人比評審團更貴。減少真人的介入」**（2026-12-27）——出廠前須先在 AI 內部跑通硬防線＋評審團 2.1 雙端截圖閉環達 ≥ 90 分且零 P0/P1。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「真人比評審團更貴。減少真人的介入」（批次產線憲法）

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **為何 VAB 不是實拿 80%，而是約 77.6% 且卡在 7.5 PBB？**：瑞典社會保險局計算 VAB 會先將 SGI 乘以 `0.97` 折算係數再取 `80%`（`0.97 × 0.80 = 77.6%`），且年所得上限封頂於 **7.5 Prisbasbelopp**（2025 年 441,000 kr / 2026 年 444,000 kr），月薪超過 37,000 kr 後有效替代率會隨之下降。
- **為何僅收錄瑞典法定口徑而不內建個別集體協議（Kollektivavtal）？**：各工會集體協議（如第 15 天後額外 10% 補助或不同時薪除數）條款繁雜且具變動性，首版嚴守法定 *Sjuklönelagen* 與 *Försäkringskassan* 基準，並於免責聲明與「？」說明中明確提示集體協議差異。
- **Beta 雙語豁免**：依 `languages.md` (A) 類規範，Beta 期先行提供 `[sv, en]` 並將其餘語系回退 `en`，摘除 `Beta` 轉正式版前必須補齊全 18 語系 UI。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-27`｜`calc.js` 採整數 *öre*（`1 SEK = 100 öre`）與 `Date.UTC()`｜確保 `netSickPay + karens === grossSickPay` 及 `vabLoss + vabBenefit === vabDeduction` 零尾差，並防範瑞典三月／十月夏令時造成 5 日復發計算 ±1 天誤差。
- `2026-12-27`｜手機 `<header>` 收折 `#language` 與 `#share` 進「？」彈窗｜依 R127 與 R053 守住手機 `390×844` 頂列單行 44px 與敏感薪資個人試算極簡感。

### 踩坑與解法（防重踩）
- `2026-12-27`｜僅將 `[hidden] { display: none !important; }` 限縮在 `@media screen`（R161）時，`.law-banner { display: flex; }` 會在 `@media print` 蓋過瀏覽器預設 `[hidden]`，導致尚未過期的 `#lawExpiryBanner` 在列印 A4 PDF 時誤顯｜**解法**：在 `@media print` 區塊開頭同步宣告 `[hidden] { display: none !important; }`（置於 `#panelSummary { display: grid !important; }` 之前），並在 `tools/verify.mjs` 鎖定正則檢核。 `[promote:global]`
- `2026-12-27`｜`offline.html` 白名單檢核禁止任意外部 `<a href>`｜**解法**：主管機關與法條名稱（`Försäkringskassan` / `Sjuklönelagen`）於介面與免責卡採純文字呈現，`officialUrl` 保留於 `calc.js` `LAW_META`，不破離線單檔零外連隔離。
- `2026-12-27`｜桌面版左欄全域動作鈕（`.utility-actions`）原置於 `#panelInputs` 內造成卡在 Sjuklön 與 VAB 中間且把 VAB 擠出 `800px` 下緣｜**解法**：移至 `.left-col` 尾端並在手機 Summary 分頁隱藏，同時於桌機收斂卡片內距使全案一屏收盡（`shRatio = 1.16`）。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- `2026-12-27`｜不做個人身份字號（Personnummer）或後端 Skatteverket 稅表連線｜嚴守零上傳純本機計算定位，僅於折疊例外區提供可選概估稅率百分比。

## 📥 第四層：近期討論收件區（待壓縮）

（已壓縮歸檔至上方三層，目前為空）
