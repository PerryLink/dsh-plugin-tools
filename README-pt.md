# dsh-plugin-tools

Um único comando para inspecionar a cadeia de ferramentas de desenvolvimento de plugins do DeepSeek Harness: verifique quais ferramentas estão instaladas, diagnostique pré-requisitos locais e imprima comandos prontos para copiar de instalação e atualização.

> **Aviso de consolidação de ferramentas**: Os recursos desta ferramenta agora estão integrados na CLI unificada para desenvolvedores **`dsh-dev`** (`dsh-plugin-dev`). Novos projetos são incentivados a executar `npx dsh-dev tools`; este repositório permanece publicado como ponto de entrada retrocompatível (nunca despublicado).

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#compatibilidade) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · **Português** · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuração](docs/configuration.md) · [Família de plugins](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **2,702** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

![dsh-plugin-tools real tool-result card](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*Captura real (2026-12-13, `dsh-v0.3.0-rc.1`): DeepSeek Harness Web UI renderizando o cartão da ferramenta `bash` para `node bin/dsh-tools.js list`, exibindo o catálogo de nove ferramentas com pacote, binário e status de instalação.*

## Visão geral

`dsh-plugin-tools` (binário CLI `dsh-tools`) é um diretório offline sem dependências e um verificador de ambiente para a cadeia de ferramentas de desenvolvimento de plugins do DeepSeek Harness. Ele lista o status de instalação de nove ferramentas conhecidas, verifica os pré-requisitos `node` / `npm` / `dsh` / `git` e imprime comandos exatos `npm install -g` (`executed: false`) para que toda instalação permaneça sob seu controle explícito.

Ferramenta comunitária, sem afiliação com a DeepSeek. Repositório canônico: [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([espelho Gitee](https://gitee.com/perrylink/dsh-plugin-tools)).

## Início rápido

1. Execute sob demanda via `npx` ou instale globalmente:

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. Verifique os pré-requisitos locais de Node, npm, dsh e git:

```sh
dsh-tools doctor
```

3. Imprima comandos de instalação ou atualização para os pacotes da cadeia de ferramentas:

```sh
dsh-tools install clinic
dsh-tools update
```

## Recursos principais

- **Catálogo de nove ferramentas**: Acompanha `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod` e `standards` com nome do pacote, binário e status de instalação (`yes` / `no` / `unknown`).
- **Verificador de ambiente**: `doctor` verifica a disponibilidade de `node`, `npm`, `dsh` e `git` com códigos de saída claros.
- **Limite somente impressão**: `install <tool>` e `update` imprimem comandos exatos `npm install -g` com `"executed": false` em vez de modificar sua máquina.
- **Saída JSON estruturada**: Todos os quatro subcomandos suportam `--json`, emitindo `schema: dsh-plugin-tools/1` para scripts e agentes.

## Como funciona

![dsh-plugin-tools capability matrix and command outputs](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

Um registro estático `KNOWN[9]` mapeia cada ID de ferramenta para seu pacote e nome de binário, verificando offline a disponibilidade local no PATH (ferramentas sem binário independente relatam `unknown`). Cada subcomando para de forma limpa no limite somente impressão `executed: false`.

## Comandos, ferramentas e interface

| Comando | Opções | Descrição |
|---|---|---|
| `dsh-tools list` | `[--json]` | Lista todas as nove ferramentas de desenvolvimento e seu status de instalação local |
| `dsh-tools doctor` | `[--json]` | Verifica os pré-requisitos `node`, `npm`, `dsh` e `git` |
| `dsh-tools install <tool>` | `[--json]` | Imprime o comando `npm install -g` para uma ferramenta específica |
| `dsh-tools update` | `[--json]` | Imprime comandos de atualização para ferramentas instaladas |

## Configuração

`dsh-plugin-tools` não usa arquivos de configuração e não se anexa a um perfil DSH. Consulte [docs/configuration.md](docs/configuration.md) para flags de subcomandos e detalhes do esquema JSON.

## Limites de segurança, permissões e limitações conhecidas

- **Offline e somente leitura**: Faz zero requisições de rede, grava zero arquivos e nunca executa `npm install` por conta própria.
- **Execução explícita**: `install` e `update` apenas imprimem comandos para revisão e execução manual.
- **Escopo de catálogo fixo**: Acompanha as nove ferramentas integradas de desenvolvimento da PerryLink em vez de pacotes npm globais arbitrários.

## Compatibilidade

| Requisito | Faixa suportada |
|---|---|
| DeepSeek Harness de destino | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Forma de execução | CLI Node ESM sem dependências (`bin/dsh-tools.js`) |

## Extensões e uso avançado

- **Integração com CLI unificada**: Se `dsh-plugin-dev` estiver instalado, execute `dsh-dev tools list` ou `dsh-dev tools doctor` diretamente.
- **Onboarding e verificações de CI**: Analise `--json` (`schema: dsh-plugin-tools/1`) em scripts de onboarding de desenvolvedores ou verificações prévias de CI.
- **API programática**: Importe `./src/tools.js` diretamente em ferramentas Node personalizadas.

## Perguntas frequentes

**Por que `dsh-tools install` não executa `npm install -g` automaticamente?**
Para manter a CLI estritamente somente leitura e auditável — imprimir o comando exato permite revisar alterações globais de pacotes antes de executá-las.

**Por que `standards` exibe `unknown`?**
Repositórios de documentação e padrões não instalam um binário global no PATH, portanto o status de instalação não pode ser sondado localmente e é relatado honestamente como `unknown`.

**Novos projetos devem instalar `dsh-plugin-tools` ou `dsh-plugin-dev`?**
Instale a CLI unificada `dsh-plugin-dev` (usando `dsh-dev tools`), que já empacota `dsh-plugin-tools`.

## Ecossistema e interoperabilidade

`dsh-plugin-tools` alimenta o subcomando `tools` de [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) e complementa [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) e [dsh-codemod](https://github.com/PerryLink/dsh-codemod). Navegue pelo catálogo completo de 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm install
pnpm test
pnpm run coverage
```

Licenciado sob [Apache-2.0](LICENSE). Relate problemas em [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
