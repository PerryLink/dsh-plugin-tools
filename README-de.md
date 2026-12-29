# dsh-plugin-tools

Ein einziger Befehl zur Inspektion der DeepSeek-Harness-Plugin-Entwickler-Toolchain: prüfen, welche Werkzeuge installiert sind, lokale Voraussetzungen diagnostizieren und kopierfertige Installations- und Update-Befehle ausgeben.

> **Hinweis zur Toolchain-Konsolidierung**: Die Funktionen dieses Tools sind nun in die einheitliche Entwickler-CLI **`dsh-dev`** (`dsh-plugin-dev`) integriert. Neuen Projekten wird `npx dsh-dev tools` empfohlen; dieses Repository bleibt als abwärtskompatibler Einstiegspunkt veröffentlicht (kein `npm unpublish`).

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#kompatibilität) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · **Deutsch** · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Konfiguration](docs/configuration.md) · [Plugin-Familie](docs/family.md)

<!-- automd:compat -->
**Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Lizenz `Apache-2.0` · Zuletzt geprüft `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Kumulierte npm-Downloads: **2,702** (2026-11-02 bis 2026-12-21, [offizielle API-Prüfung](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools); offizielle npm-Zählung inkl. CI/Mirrors/Crawler)
<!-- /automd:npm-downloads -->

![Echte Tool-Ergebniskarte von dsh-plugin-tools](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*Echter Screenshot (2026-12-13, `dsh-v0.3.0-rc.1`): Die `bash`-Toolkarte in der DeepSeek Harness Web UI zeigt die echte Ausgabe von `node bin/dsh-tools.js list` — Paketnamen, Befehle und Installationsstatus der neun Entwicklertools.*


### Erster Test nach der Installation

> Prüfe den aktuellen Arbeitsbereich kurz mit dsh-plugin-tools und gib eine strukturierte Zusammenfassung aus.

## Überblick

`dsh-plugin-tools` (Befehl `dsh-tools`) ist ein abhängigkeitsfreies Offline-Verzeichnis und Diagnose-CLI für die DSH-Plugin-Toolchain. Es listet den Installationsstatus der 9 bekannten Tools, prüft lokale Voraussetzungen (`node` / `npm` / `dsh` / `git`) und gibt im reinen Druckmodus (`executed: false`) exakte `npm install -g`-Befehle aus, sodass die endgültige Ausführung beim Entwickler liegt.

Community-Tool ohne Zugehörigkeit zu DeepSeek. Einziges Repository: [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([Gitee-Spiegel](https://gitee.com/perrylink/dsh-plugin-tools)).

## Schnellstart

1. Ohne Installation direkt ausführen oder `dsh-tools` global installieren:

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. Lokale Voraussetzungen für Node, npm, dsh und git prüfen:

```sh
dsh-tools doctor
```

3. Installationsbefehl für ein bestimmtes Tool oder Update-Befehle für alle anzeigen:

```sh
dsh-tools install clinic
dsh-tools update
```


### Installation über den DSH-Desktop-Marktplatz

Alle PerryLink-Plugins lassen sich im integrierten Marktplatz von DSH Desktop durchsuchen: **Marktplatz → Quellen → Quelle hinzufügen → Einfügen** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Auswählen**. Die Installation durchläuft weiterhin die npm-Identitätsprüfung des Marktplatzes und erfordert Ihre Bestätigung.

## Kernfunktionen

- **Inventar der 9 Tools**: deckt `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod` und `standards` ab, jeweils mit Paketname, Binary und Status (`yes` / `no` / `unknown`).
- **Lokale Voraussetzungsprüfung**: `doctor` prüft `node`, `npm`, `dsh` und `git` in einem Durchlauf mit klarem Exit-Code.
- **Nur ausgeben, nicht ausführen**: `install <tool>` und `update` drucken lediglich exakte `npm install -g`-Befehle mit `executed: false`.
- **Maschinenlesbarer JSON-Modus**: alle vier Unterbefehle unterstützen `--json` mit einheitlichem `schema: dsh-plugin-tools/1`.

## Funktionsweise

![Funktionsmatrix und Befehlsausgänge von dsh-plugin-tools](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

Das Tool nutzt die statische Matrix `KNOWN[9]` und prüft im lokalen PATH, ob jede ausführbare Datei vorhanden ist; Einträge ohne eigene Binary (z. B. reine Spezifikations-Repos) werden als `unknown` markiert. Alle Befehle laufen lokal offline und halten strikt an der Grenze `executed: false` an.

## Befehle, Werkzeuge & Schnittstellen

| Befehl | Argumente | Beschreibung |
|---|---|---|
| `dsh-tools list` | `[--json]` | Listet die 9 bekannten Entwicklertools samt lokalem Installationsstatus auf |
| `dsh-tools doctor` | `[--json]` | Prüft die vier Voraussetzungen `node`, `npm`, `dsh`, `git` |
| `dsh-tools install <tool>` | `[--json]` | Gibt den `npm install -g`-Befehl für das angegebene Tool aus |
| `dsh-tools update` | `[--json]` | Gibt Update-Befehle für alle installierten Tools aus |

## Konfiguration

`dsh-plugin-tools` benötigt keine Konfigurationsdatei und wird nicht in ein DSH-Profil eingebunden. Details zu Unterbefehlen und JSON-Schema siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Kein Netzwerk, kein Schreiben**: greift weder auf die npm-Registry zu, noch schreibt es Dateien oder verändert globale/lokale Abhängigkeiten.
- **Keine automatische Installation**: `install` und `update` drucken Befehle ausschließlich zur manuellen Bestätigung.
- **Fester Katalogumfang**: prüft nur die integrierte `KNOWN[9]`-Liste und scannt keine beliebigen globalen Drittanbieter-Pakete.

## Kompatibilität

| Dimension | Anforderung |
|---|---|
| Ziel-DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Laufzeitform | Abhängigkeitsfreie Node-ESM-CLI (`bin/dsh-tools.js`) |

## Erweiterung & Vertiefung

- **Über den zentralen Einstieg**: mit installiertem `dsh-plugin-dev` laufen `dsh-dev tools list` und `dsh-dev tools doctor` identisch.
- **Automatisierungsskripte**: `--json` (`schema: dsh-plugin-tools/1`) lässt sich direkt in Onboarding- oder CI-Prüfskripten auswerten.
- **Programmatische Nutzung**: das Paket exportiert `./src/tools.js` zur direkten Verwendung in eigenen CLIs.

## FAQ

**Warum führt `dsh-tools install` nicht direkt `npm install -g` aus?**
Um eine schreibgeschützte, nachvollziehbare Sicherheitsgrenze einzuhalten. Das Tool erzeugt den exakten Befehl, und der Entwickler bestätigt globale Änderungen selbst.

**Warum erscheint `standards` manchmal als `unknown`?**
Reine Dokumentations- oder Spezifikations-Repos besitzen kein globales `bin`-Kommando im PATH und werden daher ehrlich als `unknown` gemeldet.

**Sollten neue Projekte `dsh-plugin-tools` oder `dsh-plugin-dev` installieren?**
Für neue Projekte empfiehlt sich der zentrale Einstieg `dsh-plugin-dev` (`dsh-dev tools`), der dieses Paket bereits als Abhängigkeit mitbringt.

## Ökosystem & Interoperabilität

`dsh-plugin-tools` ist als Unterbefehl `tools` in [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) eingebunden und bildet zusammen mit [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) und [dsh-codemod](https://github.com/PerryLink/dsh-codemod) die Entwickler-Toolchain. Vollständiger Katalog: [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
pnpm install
pnpm test
pnpm run coverage
```

Open Source unter der [Apache-2.0](LICENSE)-Lizenz. Probleme bitte über [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues) melden.

<!-- automd:footer -->
Gepflegt von [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
