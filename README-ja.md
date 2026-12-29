# dsh-plugin-tools

DeepSeek Harness プラグイン開発ツールチェーンを 1 コマンドで棚卸し：導入済みツールの確認、ローカル前提環境の診断、コピーしてすぐ実行できるインストール／更新コマンドの出力を行います。

> **ツールチェーン統合のお知らせ**：本ツールの機能は統合開発 CLI **`dsh-dev`**（`dsh-plugin-dev`）へ統合されました。新規プロジェクトでは `npx dsh-dev tools` の利用を推奨します。本リポジトリは後方互換エントリとして公開を維持します（`npm unpublish` は行いません）。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#互換性) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · **日本語** · [हिन्दी](README-hi.md) · [設定ガイド](docs/configuration.md) · [プラグインファミリー](docs/family.md)

<!-- automd:compat -->
**互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · ライセンス `Apache-2.0` · 最終検証 `dsh-v0.4.0-rc.1`（2026-12-24）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計ダウンロード数：**2,702**（2026-11-02〜2026-12-21、[公式 API 検証](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools)；CI・ミラー・クローラを含む npm 公式集計）
<!-- /automd:npm-downloads -->

![dsh-plugin-tools 実ツール結果カード](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*実スクリーンショット（2026-12-13、`dsh-v0.3.0-rc.1`）：DeepSeek Harness Web UI の `bash` ツールカードで `node bin/dsh-tools.js list` の実出力（9 種の開発ツールのパッケージ名・コマンド・導入状況）を展開表示。*


### 導入後にまず試す一言

> dsh-plugin-tools を使って現在のワークスペースを簡易チェックし、構造化サマリーを出力して。

## 概要

`dsh-plugin-tools`（コマンド `dsh-tools`）は依存関係ゼロ・完全オフラインの DSH プラグイン開発ツールチェーン一覧＆診断 CLI です。既知の 9 ツールの導入状況を一覧表示し、ローカルの `node` / `npm` / `dsh` / `git` を診断したうえで、印字専用モード（`executed: false`）で正確な `npm install -g` コマンドを出力します。

コミュニティ製ツールであり、DeepSeek 公式とは無関係です。公式リポジトリ：[PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)（[Gitee ミラー](https://gitee.com/perrylink/dsh-plugin-tools)）。

## クイックスタート

1. インストール不要で一時実行、または `dsh-tools` をグローバル導入する：

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. ローカルの Node・npm・dsh・git の前提環境を診断する：

```sh
dsh-tools doctor
```

3. 指定ツールの導入コマンドや全ツールの更新コマンドを取得する：

```sh
dsh-tools install clinic
dsh-tools update
```


### DSH Desktop マーケットプレイスから導入

すべての PerryLink プラグインは DSH Desktop 内蔵マーケットプレイスから閲覧できます：**マーケット → ソース → ソースを追加 → 貼り付け** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選択**。インストール時は引き続きマーケットの npm 本人確認とユーザー承認が必要です。

## 主な機能

- **9 ツール一覧の棚卸し**：`start`、`ready`、`dev`、`tools`、`primer`、`clinic`、`test-drive`、`codemod`、`standards` の 9 ツールについてパッケージ名・実行ファイル・導入状態（`yes` / `no` / `unknown`）を表示。
- **ローカル前提診断**：`doctor` が `node`・`npm`・`dsh`・`git` の利用可否を一括確認し、明確な終了コードを返します。
- **印字専用・自動実行なし**：`install <tool>` と `update` は正確な `npm install -g` コマンド文字列のみを出力し、常に `executed: false` を付与します。
- **機械可読 JSON モード**：全 4 サブコマンドが `--json` に対応し、`schema: dsh-plugin-tools/1` 形式で出力します。

## 動作の仕組み

![dsh-plugin-tools の機能マトリクスとコマンド出力図](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

内蔵の静的リスト `KNOWN[9]` に対してローカル PATH 上の実行ファイル有無を探索し、独立バイナリを持たない項目（純仕様リポジトリなど）は `unknown` と表示します。全サブコマンドはオフライン動作し、`executed: false` の印字境界を厳守します。

## コマンド・ツール・インターフェース

| コマンド | 引数 | 説明 |
|---|---|---|
| `dsh-tools list` | `[--json]` | 既知の 9 開発ツールとローカル導入状況を一覧表示 |
| `dsh-tools doctor` | `[--json]` | `node`・`npm`・`dsh`・`git` の 4 前提を診断 |
| `dsh-tools install <tool>` | `[--json]` | 指定ツールの `npm install -g` コマンドを印字 |
| `dsh-tools update` | `[--json]` | 導入済み全ツールの更新コマンドを印字 |

## 設定

`dsh-plugin-tools` は設定ファイルを使わず、DSH プロファイルにもマウントしません。サブコマンドと JSON 出力仕様の詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ネットワーク通信ゼロ・書き込みゼロ**：npm レジストリへ接続せず、ディスクへの書き込みや依存変更も行いません。
- **自動インストールなし**：`install` と `update` は常にコマンド表示のみ行い、実行判断は開発者に委ねます。
- **既知リストの範囲**：内蔵 `KNOWN[9]` のみを対象とし、任意のサードパーティ製グローバル npm パッケージは走査しません。

## 互換性

| 項目 | 要件 |
|---|---|
| 対象 DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| 実行形態 | 依存関係ゼロの Node ESM CLI（`bin/dsh-tools.js`） |

## 応用と発展

- **統一エントリから呼び出す**：`dsh-plugin-dev` 導入済みであれば `dsh-dev tools list` や `dsh-dev tools doctor` をそのまま実行できます。
- **自動化スクリプト連携**：`--json`（`schema: dsh-plugin-tools/1`）をオンボーディングや CI の事前診断に組み込めます。
- **プログラムからの利用**：`./src/tools.js` をエクスポートしており、独自 CLI から直接呼び出せます。

## FAQ

**なぜ `dsh-tools install` は直接 `npm install -g` を実行しないのですか？**
読み取り専用の安全境界と監査性を保つためです。正確なコマンド生成に徹し、グローバル変更は開発者が確認したうえで手動実行します。

**なぜ `standards` が `unknown` と表示されることがあるのですか？**
ドキュメント／仕様専用リポジトリには PATH で検出可能なグローバル `bin` が存在しないため、正直に `unknown` と表示しています。

**新規プロジェクトでは `dsh-plugin-tools` と `dsh-plugin-dev` のどちらを入れるべきですか？**
統一エントリの `dsh-plugin-dev`（`dsh-dev tools`）を推奨します。本パッケージはその依存として自動的に含まれます。

## エコシステムと相互運用

`dsh-plugin-tools` は [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) の `tools` サブコマンドに統合されており、[dsh-primer](https://github.com/PerryLink/dsh-primer)・[dsh-clinic](https://github.com/PerryLink/dsh-clinic)・[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)・[dsh-codemod](https://github.com/PerryLink/dsh-codemod) と開発ツールチェーンを構成します。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm install
pnpm test
pnpm run coverage
```

[Apache-2.0](LICENSE) ライセンスで公開されています。不具合報告は [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues) まで。

<!-- automd:footer -->
メンテナー：[PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
