# dsh-plugin-tools

一条命令盘点 DeepSeek Harness 插件开发工具链：查看哪些工具已安装、诊断本机环境前提，并打印可直接复制执行的安装与更新命令。

> **工具链收敛提示**：本工具能力已并入统一开发 CLI **`dsh-dev`**（`dsh-plugin-dev`）。新项目推荐直接使用 `npx dsh-dev tools`；本仓库保留为历史兼容入口（不执行 `npm unpublish`）。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](#兼容性) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

**简体中文** · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [配置说明](docs/configuration.md) · [插件家族](docs/family.md)

<!-- automd:compat -->
**兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1`）· Node.js `^24.22.3 || >=26.13.1` · 许可证 `Apache-2.0` · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**2,702**（2026-11-02 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-plugin-tools 真实工具结果卡片](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*真实截图（2026-12-13，`dsh-v0.3.0-rc.1`）：DeepSeek Harness Web UI 中 `bash` 工具卡片展开展示 `node bin/dsh-tools.js list` 的真实输出——九个开发工具的包名、命令与安装状态。*


### 装完后第一句试试

> 在终端运行 `npx dsh-plugin-tools list` 盘点本机已安装的 9 个 DSH 开发工具，或运行 `dsh-tools doctor` 检查 `node` / `npm` / `dsh` / `git` 开发前提。

## 简介

`dsh-plugin-tools`（命令 `dsh-tools`）是零依赖、零网络的 DSH 插件开发工具链目录与体检器。它负责列出 9 个已知开发工具的安装状态、核验本机 `node` / `npm` / `dsh` / `git` 前提环境，并以只打印模式（`executed: false`）输出清晰的 `npm install -g` 命令，把最终执行权完全留给开发者。

社区工具，与 DeepSeek 官方无关。唯一仓库：[PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)（[Gitee 镜像](https://gitee.com/perrylink/dsh-plugin-tools)）。

## 快速上手

1. 免安装临时运行，或全局安装 `dsh-tools`：

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. 检查本机 Node、npm、dsh、git 开发前提：

```sh
dsh-tools doctor
```

3. 获取指定工具的安装命令或全部工具的更新命令：

```sh
dsh-tools install clinic
dsh-tools update
```


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **九工具目录盘点**：覆盖 `start`、`ready`、`dev`、`tools`、`primer`、`clinic`、`test-drive`、`codemod`、`standards` 九个工具，逐一标注包名、可执行文件与安装状态（`yes` / `no` / `unknown`）。
- **本地前提体检**：`doctor` 一次性核查 `node`、`npm`、`dsh`、`git` 是否可用并给出明确退出码。
- **只打印、不代执行**：`install <tool>` 与 `update` 仅输出精确的 `npm install -g` 命令文本，固定携带 `executed: false`。
- **机器可读 JSON 模式**：四个子命令均支持 `--json`，统一输出 `schema: dsh-plugin-tools/1` 供脚本或 agent 解析。

## 工作原理

![dsh-plugin-tools 能力矩阵与命令出口](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

工具内置静态 `KNOWN[9]` 目录矩阵，通过本地 PATH 探测每个工具的可执行文件是否存在；缺独立二进制的条目（如纯规范仓库）标注为 `unknown`。所有子命令均在本地离线执行，并在输出端严格止步于 `executed: false` 的只打印边界。

## 命令、工具与界面

| 命令 | 参数 | 说明 |
|---|---|---|
| `dsh-tools list` | `[--json]` | 列出 9 个已知开发工具及本机安装状态 |
| `dsh-tools doctor` | `[--json]` | 检查 `node`、`npm`、`dsh`、`git` 四项前提 |
| `dsh-tools install <tool>` | `[--json]` | 打印指定工具的 `npm install -g` 安装命令 |
| `dsh-tools update` | `[--json]` | 打印全部已安装工具的更新命令 |

## 配置

`dsh-plugin-tools` 不使用配置文件，也不挂载到 DSH profile。完整子命令与 JSON 输出结构见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **零网络、零写入**：运行过程不访问 npm registry、不写磁盘文件、不修改全局或项目依赖。
- **不代执行安装**：`install` 与 `update` 永远只打印命令，需要由开发者自行确认后执行。
- **已知目录边界**：仅盘点内置 `KNOWN[9]` 工具清单，不扫描任意第三方全局 npm 包。

## 兼容性

| 维度 | 要求 |
|---|---|
| 目标 DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1`） |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| 运行形态 | 零依赖 Node ESM CLI（`bin/dsh-tools.js`） |

## 扩展与进阶

- **通过统一入口调用**：已安装 `dsh-plugin-dev` 时，可直接运行 `dsh-dev tools list` 或 `dsh-dev tools doctor`，体验完全一致。
- **接入自动化脚本**：配合 `--json` 解析 `schema: dsh-plugin-tools/1` 输出，用于在团队入职脚本或 CI 环境里做前置诊断。
- **编程式调用**：包入口导出 `./src/tools.js`，可在自定义 CLI 中直接调用目录与体检函数。

## FAQ

**为什么 `dsh-tools install` 不直接替我执行 `npm install -g`？**
为了保证只读安全边界与可审计性。工具只负责生成准确命令，由开发者在确认全局包变更后再手动执行。

**为什么 `standards` 的状态有时显示为 `unknown`？**
纯文档或规范仓库没有可探测的全局 `bin` 命令，无法通过 PATH 判定是否安装，因此如实标注为 `unknown`。

**新项目应该装 `dsh-plugin-tools` 还是 `dsh-plugin-dev`？**
新项目推荐直接安装统一入口 `dsh-plugin-dev`（命令 `dsh-dev tools`）；本包已作为其依赖自动包含。

## 生态与互操作

`dsh-plugin-tools` 已并入 [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) 的 `tools` 子命令，并与 [dsh-primer](https://github.com/PerryLink/dsh-primer)、[dsh-clinic](https://github.com/PerryLink/dsh-clinic)、[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) 和 [dsh-codemod](https://github.com/PerryLink/dsh-codemod) 组成完整开发工具链。完整家族目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install
pnpm test
pnpm run coverage
```

基于 [Apache-2.0](LICENSE) 许可证开源。问题反馈请提交至 [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues)。

<!-- automd:footer -->
由 [PerryLink](https://github.com/PerryLink) 维护 · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
