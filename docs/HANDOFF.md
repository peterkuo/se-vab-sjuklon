# se-vab-sjuklon 交接紀錄

## 基本資料與出廠狀態

- **Slug**：`se-vab-sjuklon`
- **顯示名稱**：Sweden Sick Pay & VAB（中文：瑞典病假扣減與 VAB 給付）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="SE"`（Sweden）
- **目前版本**：`v002`（`version.js` = `'v002'`，`calculator-kit v1.2` / `1.1.0-shell`）
- **三語介面**：`['sv', 'en', 'zh-TW']`（預設 `sv`，支援 `en` 與 `zh-TW` 切換；`tools/directory-names.json` 維持完整 18 語）
- **測試設定檔**：[tools/test-profile.json](../tools/test-profile.json)（`status: confirmed`，`checkedVersion: v002`）
- **法規規格書**：[docs/LAW-SPEC.md](./LAW-SPEC.md)（`R0-VERIFIED`，2026 PBB = SEK 59,200、7.5 PBB VAB 上限 = SEK 444,000/年、10 PBB SGI 上限 = SEK 592,000/年）

## v002 升級與法規修補紀錄（2027-01-01，T3-LOW #45）

- **架構升級**：升級至 `calculator-kit v1.2` 鎖定外殼（`1.1.0-shell`），以 `tools/calculator-kit/descriptor.json` 作為唯一真相來源編譯 `calc.js` + `calc-descriptor.js` + `calculator-kit.lock.json`。
- **法規歧異修補**：原 Section 5 回報 VAB 採用法定 `0.97 × 0.80 = 77.6%`（1,074.46 / 1,325.17 kr）與簡化 `80%` 基準（1,107.69 / 1,366.15 kr）之差異；v002 改由引擎以精確 BigInt 整數 öre **同時計算並並列顯示**法定 77.6% 與簡化 80% 兩組 VAB 日額（並提供 `vabFormula` 切換），完整保留 5 日復發免扣（Återinsjuknanderegeln）、Spärrregel、第 8 曆日（≥ 6 工作日）Läkarintyg 提示、第 15 日起 10 PBB Sjukpenning 參考與選填暫估所得稅。
- **獨立 Oracle 驗證**：`tools/oracles/compact.json` 展開 34 筆獨立手算 Oracle（涵蓋 LAW-SPEC 全部 5 案例、7.5 PBB / 10 PBB 臨界點、Spärrregel、5 日復發與 2026 邊界日）與 R230 探針，全數通過。

## GitHub 發布紀錄

- **GitHub 儲存庫**：https://github.com/peterkuo/se-vab-sjuklon（Public，分支 `main`）
- **正式網址**：https://peterkuo.github.io/se-vab-sjuklon/
