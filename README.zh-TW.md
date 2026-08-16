<div align="center">

<img src="assets/logo.svg" alt="TypeStorm logo" width="120" />

# ⚡ TypeStorm

**零依賴、可離線的瀏覽器打字測速與訓練工具。**

本地執行，隱私無憂。無需後端、無需安裝、無任何資料上報。

![Version](https://img.shields.io/badge/version-1.0.0-35e0a1)
![License](https://img.shields.io/badge/license-MIT-38bdf8)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Offline-0b0e14)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
[![Release](https://img.shields.io/badge/release-v1.0.0-blue)](https://github.com/gitstq/TypeStorm/releases)

**語言版本：** [简体中文](README.zh-CN.md) · 繁體中文 · [English](README.md)

</div>

---

## 🎉 專案介紹

TypeStorm 是一款**快速、美觀、完全本機執行**的打字測速與訓練工具，整個應用程式在你的瀏覽器中執行。所有文字、統計資料與歷史記錄都保存在本機（`localStorage`），不會傳送到任何伺服器。它是衡量並提升打字速度（WPM）、準確度與一致性的日常利器。

## ✨ 核心特色

- ✅ **零依賴** —— 純原生 HTML / CSS / JS，無框架、無需建置步驟。
- ✅ **100% 離線 & 隱私** —— 無網路也能用，資料絕不離開瀏覽器。
- ✅ **3 種訓練模式** —— 單字（限時 30/60/120 秒）、名言、短文。
- ✅ **即時指標** —— 即時 WPM、準確度、已輸入字元、剩餘時間。
- ✅ **詳細結果** —— WPM、CPM、準確度、一致性、錯誤數、個人最佳。
- ✅ **歷史與趨勢圖** —— 自動儲存最多 200 筆記錄，並手繪 WPM 趨勢曲線。
- ✅ **明暗主題** —— 一鍵切換，偏好自動記憶。
- ✅ **單檔分發** —— `npm run build` 將全部內容打包為一個離線 HTML。
- ✅ **鍵盤友善** —— 按 `Esc` 重打本段，按 `Tab` 切換模式。

## 🚀 快速開始

### 方式一 —— 直接開啟（推薦）

1. 在 [Releases](https://github.com/gitstq/TypeStorm/releases) 頁面下載單檔建置（`TypeStorm.html`）。
2. 雙擊用任意現代瀏覽器開啟即可，直接開打！

### 方式二 —— 本機執行原始碼

需要 [Node.js](https://nodejs.org) ≥ 16（僅用於本機預覽伺服器）。

```bash
git clone https://github.com/gitstq/TypeStorm.git
cd TypeStorm
npm run serve        # http://localhost:8080
```

或用任意靜態伺服器託管該目錄：

```bash
python3 -m http.server 8080
```

## 📖 詳細使用指南

1. **聚焦打字區** —— 點擊文字面板（或按 `Tab`）。
2. **開始輸入** —— 自動開始，即時統計隨之更新。
3. **切換模式** —— 點擊 `單字 / 名言 / 短文`，或按 `Tab`。
4. **選擇時長**（單字模式）—— `30s / 60s / 120s`。
5. **重新開始** —— 點擊 `重新開始` 換新文字，`重打本段`（或按 `Esc`）重打目前文字。
6. **查看結果** —— 結束後查看 WPM / CPM / 準確度 / 一致性 / 錯誤數。
7. **儲存並追蹤** —— 點擊 `儲存記錄` 儲存本次結果；在「資料」區查看歷史與趨勢圖。

> **提示：** 個人最佳會自動更新並跨工作階段記憶。

## 💡 設計思路與迭代規劃

**設計原則：** 簡潔、隱私、速度。TypeStorm 刻意不引入框架與後端，從而保證即時、零依賴、可離線的體驗。

**迭代規劃：**

- [x] 單字 / 名言 / 短文模式
- [x] 即時統計與結果面板
- [x] 歷史儲存與 WPM 趨勢圖
- [x] 明暗主題
- [ ] 自訂文字輸入模式
- [ ] 多語言詞庫（中文 / 日本語 / Español）
- [ ] PWA 離線安裝支援
- [ ] 匯出結果為 CSV / JSON

## 📦 打包與部署

```bash
npm run build    # 輸出 dist/TypeStorm.html（單一離線檔）
npm test         # 執行冒煙測試
```

可部署至任意位置：GitHub Pages、Netlify、Vercel 或任意靜態託管，直接發布倉庫根目錄即可。

## 🤝 貢獻指南

歡迎各種形式的貢獻！請參閱 [CONTRIBUTING.md](CONTRIBUTING.md) 了解規範，並遵循 [Angular 提交約定](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit)。

## 📄 開源授權說明

本專案基於 [MIT License](LICENSE) 開源。

---

<div align="center">
  由 <a href="https://github.com/gitstq">gitstq</a> 用 ⚡ 製作
</div>