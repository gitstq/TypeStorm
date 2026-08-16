<div align="center">

<img src="assets/logo.svg" alt="TypeStorm logo" width="120" />

# ⚡ TypeStorm

**零依赖、可离线的浏览器打字测速与训练工具。**

本地运行，隐私无忧。无需后端、无需安装、无任何数据上报。

![Version](https://img.shields.io/badge/version-1.0.0-35e0a1)
![License](https://img.shields.io/badge/license-MIT-38bdf8)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Offline-0b0e14)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
[![Release](https://img.shields.io/badge/release-v1.0.0-blue)](https://github.com/gitstq/TypeStorm/releases)

**语言版本：** 简体中文 · [繁體中文](README.zh-TW.md) · [English](README.md)

</div>

---

## 🎉 项目介绍

TypeStorm 是一款**快速、美观、完全本地运行**的打字测速与训练工具，整个应用运行在你的浏览器中。所有文本、统计数据与历史记录都保存在本地（`localStorage`），不会发送到任何服务器。它是衡量并提升你打字速度（WPM）、准确率与一致性的日常利器。

## ✨ 核心特性

- ✅ **零依赖** —— 纯原生 HTML / CSS / JS，无框架、无需构建步骤。
- ✅ **100% 离线 & 隐私** —— 无网络也能用，数据绝不离开浏览器。
- ✅ **3 种训练模式** —— 单词（限时 30/60/120 秒）、名言、短文。
- ✅ **实时指标** —— 实时 WPM、准确率、已输入字符、剩余时间。
- ✅ **详细结果** —— WPM、CPM、准确率、一致性、错误数、个人最佳。
- ✅ **历史与趋势图** —— 自动保存最多 200 条记录，并手绘 WPM 趋势曲线。
- ✅ **明暗主题** —— 一键切换，偏好自动记忆。
- ✅ **单文件分发** —— `npm run build` 将全部内容打包为一个离线 HTML。
- ✅ **键盘友好** —— 按 `Esc` 重打本段，按 `Tab` 切换模式。

## 🚀 快速开始

### 方式一 —— 直接打开（推荐）

1. 在 [Releases](https://github.com/gitstq/TypeStorm/releases) 页面下载单文件构建（`TypeStorm.html`）。
2. 双击用任意现代浏览器打开即可，直接开打！

### 方式二 —— 本地运行源码

需要 [Node.js](https://nodejs.org) ≥ 16（仅用于本地预览服务器）。

```bash
git clone https://github.com/gitstq/TypeStorm.git
cd TypeStorm
npm run serve        # http://localhost:8080
```

或用任意静态服务器托管该目录：

```bash
python3 -m http.server 8080
```

## 📖 详细使用指南

1. **聚焦打字区** —— 点击文本面板（或按 `Tab`）。
2. **开始输入** —— 自动开始，实时统计随之更新。
3. **切换模式** —— 点击 `单词 / 名言 / 短文`，或按 `Tab`。
4. **选择时长**（单词模式）—— `30s / 60s / 120s`。
5. **重新开始** —— 点击 `重新开始` 换新文本，`重打本段`（或按 `Esc`）重打当前文本。
6. **查看结果** —— 结束后查看 WPM / CPM / 准确率 / 一致性 / 错误数。
7. **保存并追踪** —— 点击 `保存记录` 存储本次结果；在「数据」区查看历史与趋势图。

> **提示：** 个人最佳会自动更新并跨会话记忆。

## 💡 设计思路与迭代规划

**设计原则：** 简洁、隐私、速度。TypeStorm 刻意不引入框架与后端，从而保证即时、零依赖、可离线的体验。

**迭代规划：**

- [x] 单词 / 名言 / 短文模式
- [x] 实时统计与结果面板
- [x] 历史存储与 WPM 趋势图
- [x] 明暗主题
- [ ] 自定义文本输入模式
- [ ] 多语言词库（中文 / 日本語 / Español）
- [ ] PWA 离线安装支持
- [ ] 导出结果为 CSV / JSON

## 📦 打包与部署

```bash
npm run build    # 输出 dist/TypeStorm.html（单个离线文件）
npm test         # 运行冒烟测试
```

可部署到任意位置：GitHub Pages、Netlify、Vercel 或任意静态托管，直接发布仓库根目录即可。

## 🤝 贡献指南

欢迎各种形式的贡献！请参阅 [CONTRIBUTING.md](CONTRIBUTING.md) 了解规范，并遵循 [Angular 提交约定](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit)。

## 📄 开源协议说明

本项目基于 [MIT License](LICENSE) 开源。

---

<div align="center">
  由 <a href="https://github.com/gitstq">gitstq</a> 用 ⚡ 制作
</div>