# dsh-plugin-tools

Une seule commande pour inspecter la chaîne d'outils de développement de plugins DeepSeek Harness : voir quels outils sont installés, diagnostiquer les prérequis locaux et afficher des commandes d'installation et de mise à jour prêtes à copier.

> **Avis de consolidation des outils** : Les capacités de cet outil sont désormais intégrées à la CLI unifiée **`dsh-dev`** (`dsh-plugin-dev`). Les nouveaux projets sont encouragés à utiliser `npx dsh-dev tools` ; ce dépôt reste publié comme point d'entrée rétrocompatible (jamais dépublié).

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#compatibilité) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · **Français** · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuration](docs/configuration.md) · [Famille de plugins](docs/family.md)

<!-- automd:compat -->
**Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Licence `Apache-2.0` · Dernière vérification `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Téléchargements npm cumulés : **2,702** (du 2026-11-02 au 2026-12-21, [vérification API officielle](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools) ; comptage officiel npm incluant CI/miroirs/robots)
<!-- /automd:npm-downloads -->

![Carte réelle de résultat d'outil dsh-plugin-tools](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*Capture réelle (2026-12-13, `dsh-v0.3.0-rc.1`) : la carte d'outil `bash` dans l'interface Web DeepSeek Harness affichant la sortie réelle de `node bin/dsh-tools.js list` — nom de paquet, commande et état d'installation des neuf outils de développement.*


### Premier essai après installation

> Utilisez dsh-plugin-tools pour effectuer un contrôle rapide de l'espace de travail courant et produire un résumé structuré.

## Présentation

`dsh-plugin-tools` (commande `dsh-tools`) est un répertoire et outil de diagnostic hors ligne sans dépendance pour la chaîne d'outils DSH. Il liste l'état d'installation de 9 outils connus, vérifie les prérequis locaux `node` / `npm` / `dsh` / `git` et affiche en mode impression seule (`executed: false`) des commandes `npm install -g` exactes, laissant l'exécution finale au développeur.

Outil communautaire sans affiliation avec DeepSeek. Dépôt unique : [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([miroir Gitee](https://gitee.com/perrylink/dsh-plugin-tools)).

## Démarrage rapide

1. Exécutez ponctuellement sans installation ou installez `dsh-tools` globalement :

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. Vérifiez les prérequis locaux Node, npm, dsh et git :

```sh
dsh-tools doctor
```

3. Affichez la commande d'installation d'un outil précis ou la commande de mise à jour globale :

```sh
dsh-tools install clinic
dsh-tools update
```


### Installer depuis le marché DSH Desktop

Tous les plugins PerryLink sont consultables dans le marché intégré de DSH Desktop : **Marché → Sources → Ajouter une source → Coller** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Sélectionner**. L'installation reste soumise à la vérification d'identité npm du marché et à votre confirmation.

## Capacités clés

- **Inventaire des 9 outils** : couvre `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod` et `standards`, avec nom de paquet, exécutable et statut (`yes` / `no` / `unknown`).
- **Diagnostic des prérequis** : `doctor` vérifie d'un coup la disponibilité de `node`, `npm`, `dsh` et `git` avec des codes de sortie clairs.
- **Impression seule, aucune exécution automatique** : `install <tool>` et `update` impriment uniquement la commande `npm install -g` exacte avec `executed: false`.
- **Mode JSON lisible par machine** : les quatre sous-commandes acceptent `--json` et renvoient `schema: dsh-plugin-tools/1` pour les scripts ou agents.

## Fonctionnement

![Matrice de capacités et sorties de commande de dsh-plugin-tools](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

L'outil embarque la matrice statique `KNOWN[9]` et sonde le PATH local pour chaque exécutable ; les dépôts sans binaire dédié (comme les dépôts de spécifications) sont marqués `unknown`. Toutes les sous-commandes s'exécutent hors ligne et s'arrêtent strictement à la limite d'impression (`executed: false`).

## Commandes, outils et interfaces

| Commande | Arguments | Description |
|---|---|---|
| `dsh-tools list` | `[--json]` | Liste les 9 outils connus et leur état d'installation local |
| `dsh-tools doctor` | `[--json]` | Vérifie les quatre prérequis `node`, `npm`, `dsh`, `git` |
| `dsh-tools install <tool>` | `[--json]` | Affiche la commande `npm install -g` pour l'outil indiqué |
| `dsh-tools update` | `[--json]` | Affiche les commandes de mise à jour des outils installés |

## Configuration

`dsh-plugin-tools` n'utilise aucun fichier de configuration et ne se monte pas dans un profil DSH. Voir [docs/configuration.md](docs/configuration.md) pour le détail des sous-commandes et du schéma JSON.

## Limites de sécurité, permissions et restrictions connues

- **Zéro réseau, zéro écriture** : n'interroge pas le registre npm, n'écrit aucun fichier sur disque et ne modifie aucune dépendance globale ou locale.
- **Pas d'exécution d'installation** : `install` et `update` ne font qu'imprimer la commande à confirmer et exécuter manuellement.
- **Périmètre connu** : ne recense que la liste intégrée `KNOWN[9]`, sans scanner tous les paquets npm globaux tiers.

## Compatibilité

| Dimension | Exigence |
|---|---|
| DeepSeek Harness cible | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Format d'exécution | CLI Node ESM sans dépendance (`bin/dsh-tools.js`) |

## Aller plus loin

- **Via le point d'entrée unifié** : si `dsh-plugin-dev` est installé, exécutez directement `dsh-dev tools list` ou `dsh-dev tools doctor`.
- **Intégration dans des scripts** : exploitez `--json` (`schema: dsh-plugin-tools/1`) dans les scripts d'onboarding ou les diagnostics CI.
- **Utilisation programmatique** : le paquet exporte `./src/tools.js` pour réutiliser les fonctions de catalogue et de diagnostic.

## FAQ

**Pourquoi `dsh-tools install` n'exécute-t-il pas `npm install -g` directement ?**
Pour garantir une frontière lecture seule auditable. L'outil génère la commande exacte et laisse au développeur la validation des changements globaux.

**Pourquoi `standards` apparaît-il parfois comme `unknown` ?**
Les dépôts purement documentaires ou normatifs ne fournissent pas de binaire global détectable dans le PATH ; leur état reste donc `unknown`.

**Faut-il installer `dsh-plugin-tools` ou `dsh-plugin-dev` pour un nouveau projet ?**
Installez directement le point d'entrée unifié `dsh-plugin-dev` (commande `dsh-dev tools`), qui inclut déjà ce paquet en dépendance.

## Écosystème et interopérabilité

`dsh-plugin-tools` est intégré à la sous-commande `tools` de [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) et complète [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) et [dsh-codemod](https://github.com/PerryLink/dsh-codemod). Catalogue complet : [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm install
pnpm test
pnpm run coverage
```

Distribué sous licence [Apache-2.0](LICENSE). Signalez tout problème sur [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues).

<!-- automd:footer -->
Maintenu par [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
