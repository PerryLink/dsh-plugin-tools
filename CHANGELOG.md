# Changelog

## [Unreleased]

## [0.2.18] - 2026-12-29

- feat(tools): register `dsh-plugin-guide` and `dsh-standards` in the known tool roster; update the `dsh-codemod` role to legAB-legF and resolve `dsh-standards` as a package/bin.
- chore(doctor): require Node 24 and report the DSH 0.4.0-rc.1 host Node range.

## [0.2.17] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.16] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.15] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.14] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.13] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.2.12] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

- Compatibility: accept DeepSeek Harness 0.3.x in `engines.dsh` (`<0.3.0` widened to `<0.4.0-0`); 0.2.x support unchanged.

## [0.2.11] - 2026-12-13

### Changed

- Docs: the README image is now a **real tool-result-card screenshot** (`docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png`), captured from the DeepSeek Harness Web UI after really running `node bin/dsh-tools.js list` in this repository (the command inspects the local toolchain; there is no external plugin target). The session is a host-validated v4 fixture built from the genuine command output, rendered under an isolated `DSH_HOME` and captured with Playwright; `capture.json` and `screenshots.json` record the command, selectors, assertions and sha256. The generated hero artwork remains available for old links.

## [0.2.10] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).

## [0.2.9] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.2.8] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.7] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.5] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.4] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## 0.2.3 (2026-11-03)
- Require Node >=24.9.0 to match DeepSeek Harness 0.2.2-alpha.3.

## 0.2.2 (2026-11-03)
- Replace deprecated `dsh-plugin-upgrade` with `dsh-codemod` in KNOWN.

## 0.2.1 (2026-11-02)
- Mirror/release metadata updates.

## 0.1.0
- Initial list/doctor/install guidance.
