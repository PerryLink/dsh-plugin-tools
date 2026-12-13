<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-tools real tool-result card (DeepSeek Harness Web UI): the expanded bash call showing the genuine output of node bin/dsh-tools.js list — the nine-tool pkg / bin / installed catalogue and the trailing install hint">

<sub>Real screenshot (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): the DeepSeek Harness Web UI rendering the <code>bash</code> tool-result card — the command <code>node bin/dsh-tools.js list</code> was really executed in this repository and the card shows its genuine output (the nine-tool pkg / bin / installed catalogue and the trailing install hint). The session was built as a host-validated v4 fixture from that real output, rendered under an isolated <code>DSH_HOME</code> and captured with Playwright; the command, selectors, assertions and sha256 are recorded in <code>capture.json</code> at the repository root. The generated hero remains an illustrative asset kept under <code>docs/assets/</code> for old links.</sub>

# dsh-plugin-tools

**See the whole DSH plugin toolchain at a glance: what is installed, what your environment is missing, and which command to run next.**

`dsh-tools` is a zero-dependency npx utility: it inspects and prints only — it never installs or updates anything, and every `npm install -g` line is yours to run.

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[Install](#three-step-setup) · [Configuration](#configuration) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#three-step-setup)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-tools?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

```sh
npm i -g dsh-plugin-tools   # global install; the command is dsh-tools
npx dsh-plugin-tools list   # or run it once without installing
```

</div>

<sub>Community tool, not affiliated with DeepSeek. Canonical repository: <https://github.com/PerryLink/dsh-plugin-tools> (Gitee is a mirror).</sub>

## What it is

`dsh-plugin-tools` is the catalog, preflight checker, and install cheat sheet for the DSH plugin developer toolchain. `dsh-tools list` shows the package name, executable name, and role of each of the nine known tools, plus whether it is already installed on this machine; `dsh-tools doctor` checks the four prerequisites Node, npm, dsh, and git; `dsh-tools install <tool>` and `dsh-tools update` print the exact `npm install -g` command to run. It never contacts the npm registry, never writes a file, and does not audit packages, touch the host, or produce scores or rankings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-flow-v5-light.svg" width="100%" alt="dsh-plugin-tools structure: a KNOWN[9] capability matrix with id / pkg / bin / installed columns — installed can only be yes / no, or unknown when bin is null — beside the list, doctor, install and update exits and their exit codes, all draining into the executed: false print boundary">
</picture>

## Three-step setup

![dsh-plugin-tools: illustrative terminal-output render](https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-demo.gif)

*Illustrative mockup: animated frames rendered from the real command output in this repository (not a screenshot). (2026-11-21).*

1. **Install** (requires Node ≥24.9.0, per `engines.node` in `package.json`):

   ```sh
   # global install (recommended for regular use)
   npm i -g dsh-plugin-tools
   # or run it once without installing
   npx dsh-plugin-tools list
   ```

   The installed command is `dsh-tools`; `npx dsh-plugin-tools` resolves to the same bin.

2. **Quick usage**:

   ```sh
   dsh-tools list                        # full catalog + local install status
   dsh-tools doctor                      # Node / npm / dsh / git preflight
   dsh-tools install dsh-plugin-ready    # print the install command for ready
   dsh-tools update                      # print @latest commands for the family
   ```

3. **Verify it works**:

   ```sh
   dsh-tools --version
   dsh-tools list --json
   ```

   `list --json` emits `schema: dsh-plugin-tools/1`; `doctor` exits `0` (`pass` or `pass-with-warnings`) or `1` (`fail`).

**Uninstall**: `npm uninstall -g dsh-plugin-tools`.

## Core capabilities

- **`list`: see what exists and what is installed.** Prints the id, npm package name, bin name, and one-line role of each of the nine known tools; `installed` is `yes` / `no` / `unknown`. `primer` and `test-drive` declare no bin, so they are always `unknown`.
- **`doctor`: pre-install environment check.** Checks Node (code threshold ≥20), npm (missing means `fail`), dsh and git (missing means `warn` only); the overall status is `pass`, `pass-with-warnings`, or `fail`, with exit code `1` only on `fail`.
- **`install <tool>`: get the command, change nothing.** Accepts a tool id (`ready`) or package name (`dsh-plugin-ready`); text output always includes `(not executed by dsh-tools; run it yourself)`, and JSON always reports `"executed": false`.
- **`update`: generate update instructions in bulk.** Prints `npm install -g <pkg>@latest` for every tool that has a package, skipping entries such as `standards` that have none.
- **`--json`: built for scripts and CI.** Every command supports it and emits the fixed `schema: dsh-plugin-tools/1`; `doctor --json` also carries a `notClaimed` array spelling out "not a package audit, not a host install, not a security audit."
- **Zero dependencies, zero network.** At runtime it imports only `node:child_process` and `node:fs`, resolving executables with `where` (Windows) or `which` (Unix); it never contacts the npm registry and never writes a file.

### Known tools

| id | npm package | executable | role |
|---|---|---|---|
| `start` | `dsh-plugin-start` | `dsh-start` | scaffold a new plugin |
| `ready` | `dsh-plugin-ready` | `dsh-ready` | static preflight |
| `dev` | `dsh-plugin-dev` | `dsh-dev` | unified dispatcher |
| `tools` | `dsh-plugin-tools` | `dsh-tools` | toolchain manager (this tool) |
| `primer` | `dsh-primer` | — | learn / plan / scaffold knowledge |
| `clinic` | `dsh-clinic` | `dsh-clinic` | static + host-contract checks |
| `test-drive` | `dsh-test-drive` | — | isolated install and smoke test (C3) |
| `codemod` | `dsh-codemod` | `dsh-codemod` | version migration |
| `standards` | — | — | ENTRY / FLOW / BOOST spec and entry-validate |

## Configuration

`dsh-tools` has no config file, no environment variables, and no profile patch — every behavior comes from CLI arguments; with no subcommand it defaults to `list`.

| option | applies to | effect |
|---|---|---|
| `--json` | all commands | emit machine-readable JSON (`schema: dsh-plugin-tools/1`) |
| `-h`, `--help` | all commands | print usage and exit `0` |
| `-v`, `--version` | all commands | print the version and exit `0` |

<details>
<summary>Full command and exit-code reference</summary>

| command | behavior | exit code |
|---|---|---|
| `dsh-tools list [--json]` | print the tool catalog and local install status | `0` |
| `dsh-tools doctor [--json]` | print Node / npm / dsh / git preflight results | `0` (pass or pass-with-warnings); `1` (fail) |
| `dsh-tools install <tool> [--json]` | print the `npm install -g` command for that tool; never execute it | `0`; `1` for an unknown or non-installable tool |
| `dsh-tools update [--json]` | print an `@latest` update command for each installable tool; never execute it | `0` |
| `dsh-tools --help` / `--version` | print usage or the version | `0` |
| unknown command, unknown option, extra argument | print an error plus usage | `1` |

</details>

<details>
<summary>JSON output examples</summary>

`dsh-tools install dsh-plugin-ready --json`:

```json
{
  "schema": "dsh-plugin-tools/1",
  "tool": "ready",
  "package": "dsh-plugin-ready",
  "command": "npm install -g dsh-plugin-ready",
  "executed": false
}
```

`dsh-tools doctor --json`:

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

`generatedAt` and each `detail` vary by machine; the block above only shows the field shape.

</details>

## FAQ

<details>
<summary>Will it install or upgrade anything for me?</summary>

No. `install` and `update` only print commands, and JSON always reports `"executed": false`; `test/tools.test.js` asserts that install prints a command and does not execute it. Copy the command and run it yourself — what gets installed and where stays your decision.

</details>

<details>
<summary>Do I need `dsh-plugin-kit` first?</summary>

No. The known-tool list does not contain `dsh-plugin-kit`, and the tests explicitly assert it never appears; the tool itself has zero runtime dependencies.

</details>

<details>
<summary>Does it go online or upload any data?</summary>

No. It never contacts the npm registry, never reads a profile, and never writes a file; `list` only checks PATH via `where` (Windows) or `which` (Unix), and `doctor` only runs four local probes: Node, npm, dsh, and git.

</details>

<details>
<summary>Why is `installed` unknown for some tools?</summary>

`dsh-primer` and `dsh-test-drive` declare no bin field, so there is no executable name to probe and the value stays `unknown`. Every other tool is looked up by bin name on PATH, which means a global install outside PATH is reported as `no`.

</details>

<details>
<summary>Why does `doctor` report Node as PASS when installation requires ≥24.9?</summary>

`doctor` only decides whether its own probing logic can run (threshold ≥20), while `engines.node: >=24.9.0` in `package.json` is the requirement for installing this tool; the two serve different purposes. See Known limitations.

</details>

## Known limitations

- **Prints only, never executes.** `install` and `update` never call npm and never modify your global packages; this is a design boundary, not a pending feature.
- **The tool list is hard-coded.** The nine tools live in the `KNOWN` constant in `src/tools.js`; adding or retiring a tool requires a new release before it shows up.
- **Install status depends on PATH.** Detection runs `where` / `which` against the bin name, so a global package outside PATH — or a same-named binary on PATH — makes `yes` / `no` inaccurate; entries without a bin can only be `unknown`.
- **The Node thresholds disagree.** `doctor` passes at ≥20, while `engines.node` in `package.json` requires ≥24.9.0; the former only says `dsh-tools` can run, the latter is the install requirement.
- **Explicit non-goals.** No package audit, no host install, no security audit, no score or ranking; the `notClaimed` field of `doctor --json` states each of these disclaimers.
- **`standards` is not installable.** It has no npm package, so `dsh-tools install standards` fails with exit `1`.
- **Argument parsing is strict.** An unknown option, unknown subcommand, or extra argument errors out and prints usage instead of partially executing.

## Development

```sh
npm install --ignore-scripts --no-audit --no-fund   # no runtime dependencies
npm test                                            # node --test test/*.test.js
node bin/dsh-tools.js list --json                   # run it straight from the repo
```

No build step: pure ESM, with `bin/dsh-tools.js` and `src/tools.js` as the entire runtime. CI is `.github/workflows/test.yml` (Node 20 / 24 matrix); publishing goes through `.github/workflows/release.yml` (manual trigger, `npm publish --provenance`).

| path | purpose |
|---|---|
| `bin/dsh-tools.js` | npm bin entry that forwards arguments to `src/tools.js` |
| `src/tools.js` | `KNOWN` catalog, argument parsing, and list / doctor / install / update |
| `test/tools.test.js` | 3 `node:test` cases (list / install / doctor) |
| `scripts/gen-readme-assets.py` | generates the four hero webp files and the light/dark flow-v5 SVGs (Python + Pillow) |
| `docs/assets/` | the real tool-result-card screenshot `dsh-plugin-tools-tool-card-2026-12-13.png`, plus the generated `dsh-plugin-tools-hero-{zh,en}-{light,dark}.webp` and `dsh-plugin-tools-flow-v5-{light,dark}.svg` |
| `.github/workflows/test.yml` | CI: runs `npm test` on Node 20 and 24 |

The artwork is generated programmatically by [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) and can be regenerated at any time: `python scripts/gen-readme-assets.py`. The script probes for msyh.ttc / msyhbd.ttc / consola.ttf at startup and exits with an error when one is missing; the hero comes in zh and en versions, while the structure SVG carries command tokens plus short Chinese notes and is shared by all five README languages.

## Compatibility

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verified 2026-12-13)
- Node and runtime requirements: see `package.json#engines`


## Family & thanks

This project is a member of the DeepSeek Harness plugin and tool family maintained by [PerryLink](https://github.com/PerryLink) (all Apache-2.0). Its siblings `dsh-plugin-start`, `dsh-plugin-ready`, `dsh-plugin-dev`, `dsh-clinic`, `dsh-primer`, `dsh-test-drive`, `dsh-codemod`, and `dsh-standards` all appear in this tool's catalog; for the installable ones, `dsh-tools install <tool>` hands you the command.

If it saved you a documentation lookup, **give it a star** — it unlocks nothing, but it helps the next person find it.

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-plugin-tools contributors

<p align="center"><sub>Apache-2.0 · Community tool, not affiliated with DeepSeek.</sub></p>
