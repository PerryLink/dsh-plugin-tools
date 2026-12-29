# dsh-plugin-tools

一條命令盤點 DeepSeek Harness 外掛開發工具鏈：查看哪些工具已安裝、診斷本機環境前提，並列印可直接複製執行的安裝與更新命令。

> **工具鏈收斂提示**：本工具能力已併入統一開發 CLI **`dsh-dev`**（`dsh-plugin-dev`）。新專案推薦直接使用 `npx dsh-dev tools`；本倉庫保留為歷史相容入口（不執行 `npm unpublish`）。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#相容性) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · **繁體中文** · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [設定說明](docs/configuration.md) · [外掛家族](docs/family.md)

<!-- automd:compat -->
**相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · 授權 `Apache-2.0` · 最近核驗 `dsh-v0.4.0-rc.1`（2026-12-24）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計下載量：**2,702**（2026-11-02 至 2026-12-21，[官方 API 核驗](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools)；npm 官方口徑，含 CI/鏡像/爬蟲）
<!-- /automd:npm-downloads -->

![dsh-plugin-tools 真實工具結果卡片](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*真實截圖（2026-12-13，`dsh-v0.3.0-rc.1`）：DeepSeek Harness Web UI 中 `bash` 工具卡片展開展示 `node bin/dsh-tools.js list` 的真實輸出——九個開發工具的套件名、命令與安裝狀態。*


### 裝完後第一句試試

> 使用 dsh-plugin-tools 對目前工作區執行一次快速檢查並輸出結構化摘要。

## 簡介

`dsh-plugin-tools`（命令 `dsh-tools`）是零相依、零網路的 DSH 外掛開發工具鏈目錄與體檢器。它負責列出 9 個已知開發工具的安裝狀態、核驗本機 `node` / `npm` / `dsh` / `git` 前提環境，並以僅列印模式（`executed: false`）輸出清晰的 `npm install -g` 命令，把最終執行權完全留給開發者。

社群工具，與 DeepSeek 官方無關。唯一倉庫：[PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)（[Gitee 鏡像](https://gitee.com/perrylink/dsh-plugin-tools)）。

## 快速上手

1. 免安裝臨時執行，或全域安裝 `dsh-tools`：

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. 檢查本機 Node、npm、dsh、git 開發前提：

```sh
dsh-tools doctor
```

3. 取得指定工具的安裝命令或全部工具的更新命令：

```sh
dsh-tools install clinic
dsh-tools update
```


### 從 DSH Desktop 市場安裝

所有 PerryLink 外掛均可在 DSH Desktop 內建市場中瀏覽：**市場 → 來源 → 新增來源 → 貼上** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選取**。安裝仍須通過市場的 npm 身分校驗與你的確認。

## 核心能力

- **九工具目錄盤點**：覆蓋 `start`、`ready`、`dev`、`tools`、`primer`、`clinic`、`test-drive`、`codemod`、`standards` 九個工具，逐一標註套件名、可執行檔與安裝狀態（`yes` / `no` / `unknown`）。
- **本機前提體檢**：`doctor` 一次性核查 `node`、`npm`、`dsh`、`git` 是否可用並給出明確退出碼。
- **僅列印、不代執行**：`install <tool>` 與 `update` 僅輸出精確的 `npm install -g` 命令文字，固定攜帶 `executed: false`。
- **機器可讀 JSON 模式**：四個子命令均支援 `--json`，統一輸出 `schema: dsh-plugin-tools/1` 供腳本或 agent 解析。

## 工作原理

![dsh-plugin-tools 能力矩陣與命令出口](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

工具內建靜態 `KNOWN[9]` 目錄矩陣，透過本機 PATH 探測每個工具的可執行檔是否存在；缺獨立二進位檔的條目（如純規範倉庫）標註為 `unknown`。所有子命令均在本機離線執行，並在輸出端嚴格止步於 `executed: false` 的僅列印邊界。

## 命令、工具與介面

| 命令 | 參數 | 說明 |
|---|---|---|
| `dsh-tools list` | `[--json]` | 列出 9 個已知開發工具及本機安裝狀態 |
| `dsh-tools doctor` | `[--json]` | 檢查 `node`、`npm`、`dsh`、`git` 四項前提 |
| `dsh-tools install <tool>` | `[--json]` | 列印指定工具的 `npm install -g` 安裝命令 |
| `dsh-tools update` | `[--json]` | 列印全部已安裝工具的更新命令 |

## 設定

`dsh-plugin-tools` 不使用設定檔，也不掛載到 DSH profile。完整子命令與 JSON 輸出結構見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **零網路、零寫入**：執行過程不存取 npm registry、不寫入磁碟檔案、不修改全域或專案相依。
- **不代執行安裝**：`install` 與 `update` 永遠只列印命令，需由開發者自行確認後執行。
- **已知目錄邊界**：僅盤點內建 `KNOWN[9]` 工具清單，不掃描任意第三方全域 npm 套件。

## 相容性

| 維度 | 要求 |
|---|---|
| 目標 DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| 執行形態 | 零相依 Node ESM CLI（`bin/dsh-tools.js`） |

## 擴充與進階

- **透過統一入口呼叫**：已安裝 `dsh-plugin-dev` 時，可直接執行 `dsh-dev tools list` 或 `dsh-dev tools doctor`，體驗完全一致。
- **接入自動化腳本**：搭配 `--json` 解析 `schema: dsh-plugin-tools/1` 輸出，用於團隊入職腳本或 CI 環境的前置診斷。
- **程式化呼叫**：套件入口匯出 `./src/tools.js`，可在自訂 CLI 中直接呼叫目錄與體檢函式。

## FAQ

**為什麼 `dsh-tools install` 不直接替我執行 `npm install -g`？**
為了保證唯讀安全邊界與可稽核性。工具只負責產生準確命令，由開發者在確認全域套件變更後再手動執行。

**為什麼 `standards` 的狀態有時顯示為 `unknown`？**
純文件或規範倉庫沒有可探測的全域 `bin` 命令，無法透過 PATH 判定是否安裝，因此如實標註為 `unknown`。

**新專案應該裝 `dsh-plugin-tools` 還是 `dsh-plugin-dev`？**
新專案推薦直接安裝統一入口 `dsh-plugin-dev`（命令 `dsh-dev tools`）；本套件已作為其相依自動包含。

## 生態與互操作

`dsh-plugin-tools` 已併入 [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) 的 `tools` 子命令，並與 [dsh-primer](https://github.com/PerryLink/dsh-primer)、[dsh-clinic](https://github.com/PerryLink/dsh-clinic)、[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) 與 [dsh-codemod](https://github.com/PerryLink/dsh-codemod) 組成完整開發工具鏈。完整家族目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```sh
pnpm install
pnpm test
pnpm run coverage
```

基於 [Apache-2.0](LICENSE) 授權開源。問題回饋請提交至 [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues)。

<!-- automd:footer -->
由 [PerryLink](https://github.com/PerryLink) 維護 · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
