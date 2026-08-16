# 贡献指南 / Contributing

感谢你对 TypeStorm 的关注！欢迎以任何方式参与：提 Issue、改进文档、修复 Bug、新增特性。

## 基本流程

1. **Fork** 本仓库并 clone 到本地。
2. 创建特性分支：`git checkout -b feat/your-feature`。
3. 提交规范遵循 [Angular Commit Message](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit)：
   - `feat: 新增单词库`
   - `fix: 修复准确率计算`
   - `docs: 更新 README`
   - `refactor: 重构输入处理`
4. 在本地运行校验：`npm test`。
5. 推送分支并提交 **Pull Request**，简要描述改动与动机。

## 代码风格

- 纯原生 JavaScript（ES6+），**禁止引入任何第三方运行时依赖**。
- 保持“零依赖、零后端、纯本地”的核心原则。
- 为新增文本库（单词 / 名言）提供充足且版权安全的素材。
- 注释使用英文或中文均可，保持清晰。

## 新增词典 / 文本

- 单词：追加到 `js/words.js` 的 `TYPESTORM_WORDS`。
- 名言：追加到 `js/quotes.js` 的 `TYPESTORM_QUOTES`。
- 请确保内容无版权风险、无敏感信息。

## 测试

- 运行 `npm test` 执行冒烟测试（文件完整性、JS 语法、构建产物）。
- 本地预览：`npm run serve`，访问 <http://localhost:8080>。
- 打包单文件：`npm run build`。

## 开源协议

本项目使用 [MIT License](LICENSE)。提交即视为同意在该协议下发布你的改动。