# dsh-plugin-tools

One command to inspect the DeepSeek Harness plugin developer toolchain: check which tools are installed, diagnose local prerequisites, and print copy-ready install and update commands.

> **Toolchain consolidation notice**: This tool's capabilities are now bundled into the unified developer CLI **`dsh-dev`** (`dsh-plugin-dev`). New projects are encouraged to run `npx dsh-dev tools`; this repository remains published as a backward-compatible entry point (never unpublished).

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#compatibility) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · **English** · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuration](docs/configuration.md) · [Plugin Family](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **2,702** (2026-11-02 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

![dsh-plugin-tools real tool-result card](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*Real screenshot (2026-12-13, `dsh-v0.3.0-rc.1`): DeepSeek Harness Web UI rendering the `bash` tool card for `node bin/dsh-tools.js list`, showing the nine-tool catalog with package, binary, and installation status.*

## Overview

`dsh-plugin-tools` (CLI binary `dsh-tools`) is a zero-dependency, offline directory and environment doctor for the DeepSeek Harness plugin developer toolchain. It lists installation status across nine known tools, checks `node` / `npm` / `dsh` / `git` prerequisites, and prints exact `npm install -g` commands (`executed: false`) so every installation stays under your explicit control.

Community tool, not affiliated with DeepSeek. Canonical repository: [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([Gitee mirror](https://gitee.com/perrylink/dsh-plugin-tools)).

## Quick Start

1. Run on demand via `npx` or install globally:

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. Check local Node, npm, dsh, and git prerequisites:

```sh
dsh-tools doctor
```

3. Print install or update commands for toolchain packages:

```sh
dsh-tools install clinic
dsh-tools update
```

## Core Capabilities

- **Nine-tool catalog**: Tracks `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod`, and `standards` with package name, binary, and installation status (`yes` / `no` / `unknown`).
- **Environment doctor**: `doctor` verifies `node`, `npm`, `dsh`, and `git` availability with clear exit codes.
- **Print-only boundary**: `install <tool>` and `update` print exact `npm install -g` commands with `"executed": false` instead of mutating your machine.
- **Structured JSON output**: All four subcommands support `--json`, emitting `schema: dsh-plugin-tools/1` for scripts and agents.

## How It Works

![dsh-plugin-tools capability matrix and command outputs](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

A static `KNOWN[9]` registry maps each tool ID to its package and binary name, probing local PATH availability offline (tools without a standalone binary report `unknown`). Every subcommand stops cleanly at the `executed: false` print-only boundary.

## Commands, Tools & UI

| Command | Options | Description |
|---|---|---|
| `dsh-tools list` | `[--json]` | List all nine developer tools and their local installation status |
| `dsh-tools doctor` | `[--json]` | Check `node`, `npm`, `dsh`, and `git` prerequisites |
| `dsh-tools install <tool>` | `[--json]` | Print the `npm install -g` command for a specific tool |
| `dsh-tools update` | `[--json]` | Print update commands for installed tools |

## Configuration

`dsh-plugin-tools` uses no configuration files and does not attach to a DSH profile. See [docs/configuration.md](docs/configuration.md) for subcommand flags and JSON schema details.

## Security Boundaries, Permissions & Known Limitations

- **Offline and read-only**: Makes zero network requests, writes zero files, and never runs `npm install` on your behalf.
- **Explicit execution**: `install` and `update` only print commands for manual review and execution.
- **Fixed catalog scope**: Tracks the nine built-in PerryLink developer tools rather than arbitrary global npm packages.

## Compatibility

| Requirement | Supported Range |
|---|---|
| Target DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Runtime Form | Zero-dependency Node ESM CLI (`bin/dsh-tools.js`) |

## Extensions & Advanced Usage

- **Unified CLI integration**: If `dsh-plugin-dev` is installed, run `dsh-dev tools list` or `dsh-dev tools doctor` directly.
- **Onboarding & CI checks**: Parse `--json` (`schema: dsh-plugin-tools/1`) in developer onboarding scripts or CI preflight checks.
- **Programmatic API**: Import `./src/tools.js` directly in custom Node tooling.

## FAQ

**Why doesn't `dsh-tools install` run `npm install -g` automatically?**
To keep the CLI strictly read-only and auditable—printing the exact command lets you review global package changes before running them.

**Why does `standards` show `unknown`?**
Documentation and standards repositories do not install a global binary on PATH, so installation status cannot be probed locally and is reported honestly as `unknown`.

**Should new projects install `dsh-plugin-tools` or `dsh-plugin-dev`?**
Install the unified CLI `dsh-plugin-dev` (using `dsh-dev tools`), which already bundles `dsh-plugin-tools`.

## Ecosystem & Interoperability

`dsh-plugin-tools` powers the `tools` subcommand of [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) and complements [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive), and [dsh-codemod](https://github.com/PerryLink/dsh-codemod). Browse the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm install
pnpm test
pnpm run coverage
```

Licensed under [Apache-2.0](LICENSE). Report issues at [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
