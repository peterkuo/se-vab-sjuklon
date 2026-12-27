# se-vab-sjuklon 交接紀錄

## 基本資料與出廠狀態

- **Slug**：`se-vab-sjuklon`
- **顯示名稱**：SE Sjuklön & VAB Calc（中文：瑞典病假扣減與 VAB 給付）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="SE"`（Sweden）
- **目前版本**：`v001 · Beta`（`version.js` = `'v001'`）
- **雙語範圍**：`['sv', 'en']`（其餘語系依首選語系自動回退 `en`；摘除 Beta 轉正式版前須補齊全 18 語 UI）
- **發布狀態**：已完成乾淨本機 `git commit` 與 Local 清單登記，**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 R162 / R181 單線解耦原則，開發對話未建倉／未推送）。

## 驗收與評審團 2.1 紀錄（2026-12-27）

- **評審團 2.1 最終分數**：**94 / 100**（Round 1：87/100 → 修畢 2 項 P1 與 P2 後 Round 2：**94/100**，9/9 底線全綠，零 P0 / 零 P1）。
- **自動化硬防線**：
  - `node --test tools/verify.mjs`：**21 / 21 通過**（含 `LAW_META`、2025/2026 PBB 上限、整數 öre 守恆、Spärrregel、`Date.UTC()` 跨夏令時 5 日復發檢核、18 語 `directory-names.json`、`offline.html` 精確白名單、SW 隔離）。
  - `node ../webapp-kit/tools/stability-lint.mjs se-vab-sjuklon --strict`：**0 error / 0 warning**。
  - `node ../webapp-kit/tools/stability-smoke.mjs se-vab-sjuklon`：**8 / 8 關全綠**（實測桌機 `1280×800` `shRatio=1.16`、`headerH=44px`；手機 `390×844` `headerH=44px` 單行、`shRatio=1.04` / Summary `1.30`，無水平溢位與遮擋）。

## 公開清單 18 語系一句話簡介草稿（`R040`，對應 `tools/directory-names.json`）

| 語言 | 名稱（`directory-names.json`） | 一句話簡介草稿 |
| --- | --- | --- |
| `en` | Sweden Sick Pay & VAB | Estimate Swedish 80% sick pay (Sjuklön), 20% Karensavdrag, and Försäkringskassan VAB benefits up to 7.5 PBB offline. |
| `zh-TW` | 瑞典病假扣減與 VAB 給付 | 離線精算瑞典 80% 病假工資（Sjuklön）、20% 首日扣減（Karensavdrag）與 Försäkringskassan VAB 7.5 PBB 上限給付。 |
| `zh-CN` | 瑞典病假扣减与 VAB 津贴 | 离线精确计算瑞典 80% 病假工资（Sjuklön）、20% 首日扣减（Karensavdrag）与 Försäkringskassan VAB 7.5 PBB 上限津贴。 |
| `ja` | スウェーデン傷病手当・VAB計算 | スウェーデンの80%傷病給（Sjuklön）・20%控除（Karensavdrag）とFörsäkringskassan VAB上限（7.5 PBB）をオフライン計算。 |
| `ko` | 스웨덴 병가·VAB 급여 계산기 | 스웨덴 80% 병가 급여(Sjuklön), 20% 초기 공제(Karensavdrag) 및 Försäkringskassan VAB(7.5 PBB 상한)를 오프라인 계산합니다. |
| `es` | Baja por enfermedad y VAB (Suecia) | Calcula offline el 80 % de baja laboral (Sjuklön), el descuento Karensavdrag del 20 % y la prestación VAB hasta 7,5 PBB en Suecia. |
| `pt` | Auxílio-doença e VAB (Suécia) | Calcule offline o auxílio-doença de 80% (Sjuklön), a dedução Karensavdrag de 20% e o VAB até 7,5 PBB na Suécia. |
| `fr` | Arrêt maladie & VAB (Suède) | Calculez hors ligne le Sjuklön (80 %), le Karensavdrag (20 %) et l'allocation VAB jusqu'à 7,5 PBB en Suède. |
| `de` | Schweden Krankengeld & VAB | Berechnet schwedisches Krankengeld (80 % Sjuklön), 20 % Karensavdrag und Försäkringskassan VAB bis 7,5 PBB offline. |
| `it` | Malattia e VAB (Svezia) | Calcola offline l'indennità di malattia all'80% (Sjuklön), il Karensavdrag del 20% e il VAB fino a 7,5 PBB in Svezia. |
| `ru` | Больничный и VAB (Швеция) | Офлайн-расчёт шведских больничных (80% Sjuklön), вычета Karensavdrag (20%) и пособия VAB до 7,5 PBB. |
| `tr` | İsveç Hastalık İzni ve VAB | İsveç %80 hastalık ücreti (Sjuklön), %20 Karensavdrag kesintisi ve 7,5 PBB tavanlı VAB ödeneğini çevrimdışı hesaplayın. |
| `ar` | بدل المرض وVAB (السويد) | احسب دون إنترنت بدل المرض السويدي 80% (Sjuklön) وخصم Karensavdrag 20% وإعانة VAB حتى سقف 7.5 PBB. |
| `hi` | स्वीडन बीमारी वेतन व VAB | स्वीडन के 80% बीमारी वेतन (Sjuklön), 20% Karensavdrag कटौती और 7.5 PBB सीमा तक VAB लाभ की ऑफ़लाइन गणना करें। |
| `bn` | সুইডেন অসুস্থতা ভাতা ও VAB | সুইডেনের ৮০% অসুস্থতা বেতন (Sjuklön), ২০% Karensavdrag ও ৭.৫ PBB সীমা পর্যন্ত VAB ভাতা অফলাইনে হিসাব করুন। |
| `id` | Cuti Sakit & VAB Swedia | Hitung offline tunjangan sakit 80% (Sjuklön), potongan Karensavdrag 20%, dan VAB hingga batas 7,5 PBB di Swedia. |
| `vi` | Nghỉ ốm & VAB Thụy Điển | Tính ngoại tuyến lương nghỉ ốm 80% (Sjuklön), khấu trừ Karensavdrag 20% và trợ cấp VAB trần 7,5 PBB tại Thụy Điển. |
| `th` | คำนวณค่าลาป่วยและ VAB (สวีเดน) | คำนวณค่าจ้างลาป่วย 80% (Sjuklön), ส่วนหัก Karensavdrag 20% และเงิน VAB เพดาน 7.5 PBB ของสวีเดนแบบออฟไลน์ |

## 實機待測項目

- iPhone / iPad Safari 與 Android Chrome 實機加入主畫面安裝與離線單檔驗證（目前已完成 Headless Chromium 雙端 `1280×800`、`390×844`、`844×390` 與離線快取測試）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T18:26:41.359Z
- **GitHub 儲存庫**：https://github.com/peterkuo/se-vab-sjuklon（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/se-vab-sjuklon/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs se-vab-sjuklon --sync --queue` 投遞至 `webApps` 待合批收錄。
