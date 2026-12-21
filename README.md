<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-tools 真实工具结果卡片（DeepSeek Harness Web UI）：展开的 bash 调用，显示 node bin/dsh-tools.js list 的真实输出——九个工具的 pkg / bin / installed 清单与末尾的 install 提示">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：DeepSeek Harness Web UI 中 <code>bash</code> 工具结果卡片的真实渲染——命令 <code>node bin/dsh-tools.js list</code> 在本仓目录里真实执行，卡片显示它的真实输出（九个工具的 pkg / bin / installed 清单与末尾的 install 提示）。会话由这次真实输出构建成 v4 fixture，经宿主校验后在隔离 <code>DSH_HOME</code> 中渲染，并由 Playwright 截取；命令、选择器、断言与 sha256 记录在仓库根目录的 <code>capture.json</code>。原来的生成式 hero 仍是示意素材，保留在 <code>docs/assets/</code> 供旧链接使用。</sub>

# dsh-plugin-tools

> **工具链收敛提示**：本工具能力已并入统一开发 CLI **`dsh-dev`**（`PerryLink/dsh-dev`）。新项目推荐直接使用 `npx dsh-dev tools`；本仓库保留为历史兼容入口（不执行 `npm unpublish`）。

**一条命令看清 DSH 插件开发工具链：谁已经装了、环境差什么、下一步该敲哪条命令。**

`dsh-tools` 是一个零依赖的 npx 小工具：它只检查、只打印，绝不替你安装或更新——每条 `npm install -g` 都由你亲手执行。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

[安装](#三步上手) · [配置](#配置) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#三步上手)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-tools?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

```sh
npm i -g dsh-plugin-tools   # 全局安装，之后用 dsh-tools
npx dsh-plugin-tools list   # 或者不安装，临时跑一次
```

</div>

<sub>社区工具，与 DeepSeek 官方无关。唯一仓库：<https://github.com/PerryLink/dsh-plugin-tools>（Gitee 为镜像）。</sub>

## 它是什么

`dsh-plugin-tools` 是 DSH 插件开发工具链的目录、体检器和安装说明书。`dsh-tools list` 列出九个已知工具的包名、可执行文件名和职责，并标出本机是否已经装好；`dsh-tools doctor` 检查 Node、npm、dsh、git 四项前提；`dsh-tools install <tool>` 与 `dsh-tools update` 把该执行的 `npm install -g` 命令原样打印出来。它不访问 npm registry、不写任何文件，也不审计包、不碰宿主、不评分排名。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-flow-v5-light.svg" width="100%" alt="dsh-plugin-tools 结构：KNOWN[9] 能力矩阵，id / pkg / bin / installed 四列，installed 只可能是 yes / no，或缺 bin 时的 unknown；右侧是 list、doctor、install、update 四种出口与各自退出码，全部汇入 executed: false 的打印边界">
</picture>

## 三步上手

![dsh-plugin-tools 终端输出示意渲染](https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-demo.gif)

*示意动图（Illustrative mockup，2026-11-21 由真实命令输出渲染；不是真实截图）。*

1. **安装**（前置要求：Node ≥24.9.0，见 `package.json` 的 `engines.node`）：

   ```sh
   # 全局安装（推荐长期使用）
   npm i -g dsh-plugin-tools
   # 不装全局，临时运行
   npx dsh-plugin-tools list
   ```

   安装后的命令名是 `dsh-tools`；`npx dsh-plugin-tools` 会解析到同一个 bin。

2. **快速用法**：

   ```sh
   dsh-tools list                        # 全家桶清单 + 本机安装状态
   dsh-tools doctor                      # Node / npm / dsh / git 四项体检
   dsh-tools install dsh-plugin-ready    # 打印 ready 的安装命令
   dsh-tools update                      # 打印全家族的 @latest 更新命令
   ```

3. **验证已生效**：

   ```sh
   dsh-tools --version
   dsh-tools list --json
   ```

   `list --json` 会输出 `schema: dsh-plugin-tools/1`；`doctor` 的退出码为 `0`（`pass` 或 `pass-with-warnings`）或 `1`（`fail`）。

**卸载**：`npm uninstall -g dsh-plugin-tools`。

## 核心能力

- **`list`：先看有什么、装没装。** 列出九个已知工具的 id、npm 包名、bin 名和一句话职责；`installed` 取值为 `yes` / `no` / `unknown`。`primer` 与 `test-drive` 没有声明 bin，所以恒为 `unknown`。
- **`doctor`：安装前的环境体检。** 检查 Node（代码门槛 ≥20）、npm（缺失直接 `fail`）、dsh 与 git（缺失只 `warn`）；总体状态为 `pass`、`pass-with-warnings` 或 `fail`，只有 `fail` 时退出码为 `1`。
- **`install <tool>`：给你命令，不动你的机器。** 参数可以是工具 id（`ready`）或包名（`dsh-plugin-ready`）；文本输出固定带 `(not executed by dsh-tools; run it yourself)`，JSON 输出里 `executed` 恒为 `false`。
- **`update`：批量生成更新说明。** 对每个有包名的工具打印 `npm install -g <pkg>@latest`，跳过 `standards` 这类没有包名的条目。
- **`--json`：给脚本和 CI 用。** 所有命令都支持，输出带固定 `schema: dsh-plugin-tools/1`；`doctor --json` 还带 `notClaimed` 数组，明确写出「不是包审计、不是宿主安装、不是安全审计」。
- **零依赖、零网络。** 运行时只 import `node:child_process` 与 `node:fs`，用 `where`（Windows）或 `which`（Unix）查可执行文件，不访问 npm registry、不写文件。

### 已知工具

| id | npm 包 | 可执行文件 | 职责 |
|---|---|---|---|
| `start` | `dsh-plugin-start` | `dsh-start` | 脚手架：新建插件 |
| `ready` | `dsh-plugin-ready` | `dsh-ready` | 静态预检 |
| `dev` | `dsh-plugin-dev` | `dsh-dev` | 统一调度器 |
| `tools` | `dsh-plugin-tools` | `dsh-tools` | 工具链管理（本工具） |
| `primer` | `dsh-primer` | — | 学习、规划与脚手架知识 |
| `clinic` | `dsh-clinic` | `dsh-clinic` | 静态检查 + 宿主契约检查 |
| `test-drive` | `dsh-test-drive` | — | 隔离安装与冒烟测试（C3） |
| `codemod` | `dsh-codemod` | `dsh-codemod` | 版本迁移 |
| `standards` | — | — | ENTRY / FLOW / BOOST 规范与 entry-validate |

## 配置

`dsh-tools` 没有配置文件、没有环境变量，也没有 profile patch——全部行为由命令行参数决定；不带子命令时默认执行 `list`。

| 参数 | 适用命令 | 作用 |
|---|---|---|
| `--json` | 全部 | 输出机器可读 JSON（`schema: dsh-plugin-tools/1`） |
| `-h`, `--help` | 全部 | 打印用法并以 `0` 退出 |
| `-v`, `--version` | 全部 | 打印版本号并以 `0` 退出 |

<details>
<summary>完整命令与退出码</summary>

| 命令 | 行为 | 退出码 |
|---|---|---|
| `dsh-tools list [--json]` | 打印工具清单与本机安装状态 | `0` |
| `dsh-tools doctor [--json]` | 打印 Node / npm / dsh / git 体检结果 | `0`（pass 或 pass-with-warnings）；`1`（fail） |
| `dsh-tools install <tool> [--json]` | 打印该工具的 `npm install -g` 命令，不执行 | `0`；工具未知或不可安装时为 `1` |
| `dsh-tools update [--json]` | 打印每个可安装工具的 `@latest` 更新命令，不执行 | `0` |
| `dsh-tools --help` / `--version` | 打印用法或版本号 | `0` |
| 未知子命令、未知参数、多余参数 | 报错并打印用法 | `1` |

</details>

<details>
<summary>JSON 输出示例</summary>

`dsh-tools install dsh-plugin-ready --json`：

```json
{
  "schema": "dsh-plugin-tools/1",
  "tool": "ready",
  "package": "dsh-plugin-ready",
  "command": "npm install -g dsh-plugin-ready",
  "executed": false
}
```

`dsh-tools doctor --json`：

```json
{
  "schema": "dsh-plugin-tools/1",
  "tool": "dsh-plugin-tools",
  "version": "0.2.6",
  "generatedAt": "2026-11-06T05:00:00.000Z",
  "status": "pass-with-warnings",
  "checks": [
    { "id": "node", "status": "pass", "detail": "Node 24.9.0; >=20 required" },
    { "id": "npm", "status": "pass", "detail": "npm is required for publishing" },
    { "id": "dsh", "status": "warn", "detail": "dsh CLI is needed for profile/host tests" },
    { "id": "git", "status": "pass", "detail": "git is needed for commits/releases" }
  ],
  "notClaimed": ["not a package audit", "not a host install", "not a security audit"]
}
```

`generatedAt` 与各项 `detail` 随机器环境变化，上面只是字段形状示例。

</details>

## FAQ

<details>
<summary>它会替我安装或升级吗？</summary>

不会。`install` 与 `update` 只打印命令，JSON 里 `executed: false`；`test/tools.test.js` 也断言了「install 打印命令且不执行」。复制命令自己执行，装什么、装到哪由你决定。

</details>

<details>
<summary>需要先装 `dsh-plugin-kit` 吗？</summary>

不需要。已知清单里没有 `dsh-plugin-kit`，测试也显式断言它不会出现；本工具自身零运行时依赖。

</details>

<details>
<summary>它会联网或上传数据吗？</summary>

不会。它不访问 npm registry、不读 profile、不写文件；`list` 只通过 `where`（Windows）或 `which`（Unix）查 PATH，`doctor` 只跑 Node、npm、dsh、git 四项本地探测。

</details>

<details>
<summary>为什么有些工具的 `installed` 是 `unknown`？</summary>

`dsh-primer` 与 `dsh-test-drive` 没有声明 bin 字段，没有可探测的可执行文件名，因此只能显示 `unknown`。其余工具按 bin 名查 PATH，装在 PATH 之外时会被误判为 `no`。

</details>

<details>
<summary>为什么 `doctor` 说 Node 是 PASS，安装却要求 ≥24.9？</summary>

`doctor` 只判断自己的探测逻辑能否运行（门槛 ≥20），`package.json` 的 `engines.node: >=24.9.0` 才是安装本工具的要求；两者服务不同目的，详见「已知限制」。

</details>

## 已知限制

- **只打印，不执行。** `install` 与 `update` 永远不会调用 npm，也不会改动你的全局包；这是设计边界，不是待办。
- **工具清单是硬编码的。** 九个工具写在 `src/tools.js` 的 `KNOWN` 常量里；新增或下线工具必须发新版本才可见。
- **安装状态依赖 PATH。** 探测方式是 `where` / `which` 查 bin 名：全局包装在 PATH 之外、或 PATH 上有同名二进制时，`yes` / `no` 会失真；没有 bin 的条目只能是 `unknown`。
- **Node 门槛不一致。** `doctor` 按 ≥20 判 PASS，而 `package.json` 的 `engines.node` 要求 ≥24.9.0；前者只说明 `dsh-tools` 能跑，后者才是安装要求。
- **明确的不作为。** 不做包审计、不做宿主安装、不做安全审计、不做评分或排名；`doctor --json` 的 `notClaimed` 字段逐条写明了这些否定声明。
- **`standards` 不可安装。** 它没有对应的 npm 包，`dsh-tools install standards` 会报错并返回 `1`。
- **参数解析是严格的。** 未知选项、未知子命令、多余参数都会直接报错并打印用法，不会「部分执行」。

## 开发

```sh
npm install --ignore-scripts --no-audit --no-fund   # 无运行时依赖
npm test                                            # node --test test/*.test.js
node bin/dsh-tools.js list --json                   # 本地直接运行
```

无构建步骤：纯 ESM，`bin/dsh-tools.js` 与 `src/tools.js` 即全部运行时代码。CI 为 `.github/workflows/test.yml`（Node 20 / 24 矩阵）；发布走 `.github/workflows/release.yml`（手动触发，`npm publish --provenance`）。

| 路径 | 作用 |
|---|---|
| `bin/dsh-tools.js` | npm bin 入口，只把参数转发给 `src/tools.js` |
| `src/tools.js` | `KNOWN` 清单、参数解析与 list / doctor / install / update 实现 |
| `test/tools.test.js` | 3 个 `node:test` 用例（list / install / doctor） |
| `scripts/gen-readme-assets.py` | 生成四张 hero webp 与深浅双版 flow-v5 SVG（Python + Pillow） |
| `docs/assets/` | 真实工具结果卡片截图 `dsh-plugin-tools-tool-card-2026-12-13.png`，以及生成的 `dsh-plugin-tools-hero-{zh,en}-{light,dark}.webp` 与 `dsh-plugin-tools-flow-v5-{light,dark}.svg` |
| `.github/workflows/test.yml` | CI：Node 20 与 24 上跑 `npm test` |

配图由 [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) 程序化生成，可重复执行：`python scripts/gen-readme-assets.py`。脚本启动时探测 msyh.ttc / msyhbd.ttc / consola.ttf，找不到会直接报错退出；hero 分 zh / en 两版，结构图只含命令 token 与简短中文注记，五语共用同一对文件。

## 兼容性

- DeepSeek Harness：`dsh-v0.3.0-rc.4`（2026-12-18 验证）
- Node 与运行时要求：见 `package.json#engines`


## 家族与致谢

本项目是 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件与工具家族成员（全部 Apache-2.0）。同族的 `dsh-plugin-start`、`dsh-plugin-ready`、`dsh-plugin-dev`、`dsh-clinic`、`dsh-primer`、`dsh-test-drive`、`dsh-codemod` 与 `dsh-standards` 都能从本工具的清单里看到；其中可安装的那些，`dsh-tools install <tool>` 会直接给出命令。

如果它帮你少翻了一次文档，**给个 star**——它不解锁任何功能，但会让下一个人更容易找到它。

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE)（Apache License 2.0）© 2026 dsh-plugin-tools contributors

<p align="center"><sub>Apache-2.0 · 社区工具，与 DeepSeek 无关。</sub></p>
