<div align="center">

<img src="assets/logo.svg" alt="TypeStorm logo" width="120" />

# ⚡ TypeStorm

**Zero-dependency, offline browser typing speed tester & trainer.**

Run it locally, keep your data private. No backend. No install. No telemetry.

![Version](https://img.shields.io/badge/version-1.0.0-35e0a1)
![License](https://img.shields.io/badge/license-MIT-38bdf8)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Offline-0b0e14)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
[![Release](https://img.shields.io/badge/release-v1.0.0-blue)](https://github.com/gitstq/TypeStorm/releases)

**Languages:** [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · English

</div>

---

## 🎉 Introduction

TypeStorm is a **fast, beautiful, fully-local typing test and training tool** that runs entirely in your browser. All text, statistics, and history stay on your machine (`localStorage`) — nothing is sent to any server. It is the perfect everyday tool to measure and improve your typing speed (WPM), accuracy, and consistency.

## ✨ Features

- ✅ **Zero dependencies** — pure vanilla HTML / CSS / JS, no framework, no build step required.
- ✅ **100% offline & private** — works with no internet; data never leaves your browser.
- ✅ **3 training modes** — Words (timed 30/60/120 s), Quotes, and Passage.
- ✅ **Real-time metrics** — live WPM, accuracy, typed characters, and remaining time.
- ✅ **Detailed results** — WPM, CPM, accuracy, consistency, errors, and personal best.
- ✅ **History & trend chart** — auto-saves up to 200 records with a hand-drawn WPM curve.
- ✅ **Dark / light themes** — switch instantly, preference remembered.
- ✅ **Single-file distribution** — `npm run build` bundles everything into one offline HTML.
- ✅ **Keyboard-friendly** — press `Esc` to restart the current text, `Tab` to switch modes.

## 🚀 Quick Start

### Option A — Just open it (recommended)

1. Download the latest single-file build from the [Releases](https://github.com/gitstq/TypeStorm/releases) page (`TypeStorm.html`).
2. Double-click to open it in any modern browser. That's it — start typing!

### Option B — Run the source locally

Requires [Node.js](https://nodejs.org) ≥ 16 (only for the local preview server).

```bash
git clone https://github.com/gitstq/TypeStorm.git
cd TypeStorm
npm run serve        # http://localhost:8080
```

Or serve the folder with any static server:

```bash
python3 -m http.server 8080
```

## 📖 Usage Guide

1. **Focus the typing area** — click the text panel (or press `Tab`).
2. **Start typing** — input begins automatically; live stats update in real time.
3. **Switch modes** — click `单词 / 名言 / 短文`, or press `Tab`.
4. **Choose duration** (Words mode) — `30s / 60s / 120s`.
5. **Restart** — click `重新开始` for a new text, `重打本段` (or `Esc`) to retry the current one.
6. **View results** — after finishing, review WPM / CPM / accuracy / consistency / errors.
7. **Save & track** — click `保存记录` to store the result; see history and the trend chart in the `数据` section.

> **Tip:** personal best is updated automatically and remembered across sessions.

## 💡 Design Philosophy & Roadmap

**Design principles:** simplicity, privacy, and speed. TypeStorm deliberately avoids frameworks and backends to guarantee an instant, dependency-free, offline experience.

**Roadmap:**

- [x] Words / Quotes / Passage modes
- [x] Live stats & result panel
- [x] History storage & WPM trend chart
- [x] Dark / light themes
- [ ] Custom text input mode
- [ ] Multi-language word banks (中文 / 日本語 / Español)
- [ ] PWA offline install support
- [ ] Export results to CSV/JSON

## 📦 Build & Deploy

```bash
npm run build    # outputs dist/TypeStorm.html (single offline file)
npm test         # run smoke tests
```

Deploy anywhere: GitHub Pages, Netlify, Vercel, or a static host — just publish the repository root.

## 🤝 Contributing

Contributions of all kinds are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. Please follow the [Angular commit convention](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit).

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  Made with ⚡ by <a href="https://github.com/gitstq">gitstq</a>
</div>