# Configuration / 配置说明

`dsh-plugin-tools`（命令 `dsh-tools`）是零依赖、零网络、无配置文件的只读命令行工具，所有行为完全由子命令与参数控制。

## 1. 子命令与选项

| 命令 | 参数 | 说明 |
|---|---|---|
| `dsh-tools list` | `[--json]` | 列出 9 个已知开发工具（`start`、`ready`、`dev`、`tools`、`primer`、`clinic`、`test-drive`、`codemod`、`standards`）的包名、可执行文件与安装状态（`yes` / `no` / `unknown`） |
| `dsh-tools doctor` | `[--json]` | 检查本机 `node`、`npm`、`dsh`、`git` 四项前提工具是否就绪 |
| `dsh-tools install <tool>` | `[--json]` | 按工具 ID 输出对应的 `npm install -g` 命令（`executed: false`） |
| `dsh-tools update` | `[--json]` | 输出全部已安装工具的更新命令清单（`executed: false`） |

## 2. JSON 输出契约

加上 `--json` 时统一输出带 `"schema": "dsh-plugin-tools/1"` 的结构化 JSON；`install` 与 `update` 固定携带 `"executed": false`，表明工具只打印命令而不代为执行。
