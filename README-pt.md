<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-tools cartão real de resultado de ferramenta (interface Web do DeepSeek Harness): a chamada bash expandida mostrando a saída real de node bin/dsh-tools.js list — o catálogo pkg / bin / installed das nove ferramentas e a dica install final">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): a interface Web do DeepSeek Harness exibindo o cartão de resultado da ferramenta <code>bash</code> — o comando <code>node bin/dsh-tools.js list</code> foi realmente executado neste repositório e o cartão mostra a sua saída genuína (o catálogo pkg / bin / installed das nove ferramentas e a dica install final). A sessão foi construída como um fixture v4 validado pelo host a partir dessa saída real, renderizada num <code>DSH_HOME</code> isolado e capturada com Playwright; o comando, os seletores, as asserções e o sha256 estão registrados no <code>capture.json</code> na raiz do repositório. A imagem hero gerada continua a ser um recurso ilustrativo mantido em <code>docs/assets/</code> para links antigos.</sub>

# dsh-plugin-tools

**Toda a cadeia de ferramentas de plugins do DSH em uma só visão: o que está instalado, o que falta no seu ambiente e qual comando executar em seguida.**

`dsh-tools` é um utilitário npx sem dependências: apenas inspeciona e imprime — nunca instala nem atualiza nada, e cada linha `npm install -g` é você quem executa.

Última verificação: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[Instalar](#instalação-em-três-passos) · [Configuração](#configuração) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#instalação-em-três-passos)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-tools?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

```sh
npm i -g dsh-plugin-tools   # instalação global; o comando é dsh-tools
npx dsh-plugin-tools list   # ou execute uma vez sem instalar
```

</div>

<sub>Ferramenta da comunidade, sem afiliação com a DeepSeek. Repositório canônico: <https://github.com/PerryLink/dsh-plugin-tools> (o Gitee é um espelho).</sub>

## O que é

`dsh-plugin-tools` é o catálogo, o verificador prévio e o guia de instalação da cadeia de ferramentas para plugins do DSH. `dsh-tools list` mostra o nome do pacote, o nome do executável e a função de cada uma das nove ferramentas conhecidas, além de indicar se ela já está instalada nesta máquina; `dsh-tools doctor` verifica os quatro pré-requisitos Node, npm, dsh e git; `dsh-tools install <tool>` e `dsh-tools update` imprimem o comando exato `npm install -g` a executar. Ele nunca acessa o registro do npm, nunca grava um arquivo e não audita pacotes, não mexe no host nem produz pontuações ou rankings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-flow-v5-light.svg" width="100%" alt="Estrutura do dsh-plugin-tools: uma matriz de capacidades KNOWN[9] com as colunas id / pkg / bin / installed — installed só pode ser yes / no, ou unknown quando falta bin — ao lado das saídas list, doctor, install e update com seus códigos de saída, todas desaguando no limite de impressão executed: false">
</picture>

![dsh-plugin-tools: mockup ilustrativo (saída real renderizada) de terminal](https://raw.githubusercontent.com/PerryLink/dsh-plugin-tools/main/docs/assets/dsh-plugin-tools-demo.gif)

*Repetição animada de uma mockup ilustrativo (saída real renderizada) deste repositório (2026-11-21).*

## Instalação em três passos

1. **Instalar** (requer Node ≥24.9.0, conforme `engines.node` do `package.json`):

   ```sh
   # instalação global (recomendada para uso frequente)
   npm i -g dsh-plugin-tools
   # ou execute uma vez sem instalar
   npx dsh-plugin-tools list
   ```

   O comando instalado é `dsh-tools`; `npx dsh-plugin-tools` resolve para o mesmo bin.

2. **Uso rápido**:

   ```sh
   dsh-tools list                        # catálogo completo + status local
   dsh-tools doctor                      # verificação de Node / npm / dsh / git
   dsh-tools install dsh-plugin-ready    # imprime o comando de ready
   dsh-tools update                      # imprime os comandos @latest da família
   ```

3. **Verificar se funciona**:

   ```sh
   dsh-tools --version
   dsh-tools list --json
   ```

   `list --json` emite `schema: dsh-plugin-tools/1`; `doctor` sai com `0` (`pass` ou `pass-with-warnings`) ou `1` (`fail`).

**Desinstalar**: `npm uninstall -g dsh-plugin-tools`.

## Capacidades principais

- **`list`: ver o que existe e o que está instalado.** Imprime o id, o pacote npm, o nome do bin e a função de cada uma das nove ferramentas conhecidas; `installed` assume `yes` / `no` / `unknown`. `primer` e `test-drive` não declaram bin, então são sempre `unknown`.
- **`doctor`: verificação do ambiente antes de instalar.** Verifica Node (limite do código ≥20), npm (se faltar, `fail`), dsh e git (se faltarem, apenas `warn`); o status geral é `pass`, `pass-with-warnings` ou `fail`, com código de saída `1` apenas em `fail`.
- **`install <tool>`: recebe o comando, nada é alterado.** Aceita um id de ferramenta (`ready`) ou um nome de pacote (`dsh-plugin-ready`); a saída em texto sempre inclui `(not executed by dsh-tools; run it yourself)` e o JSON sempre informa `"executed": false`.
- **`update`: gera instruções de atualização em lote.** Imprime `npm install -g <pkg>@latest` para cada ferramenta com pacote e ignora entradas como `standards`, que não têm.
- **`--json`: feito para scripts e CI.** Todos os comandos o aceitam e emitem o `schema: dsh-plugin-tools/1` fixo; `doctor --json` também traz um array `notClaimed` que enumera «não é auditoria de pacotes, não é instalação no host, não é auditoria de segurança».
- **Zero dependências, zero rede.** Em tempo de execução ele importa apenas `node:child_process` e `node:fs`, resolve executáveis com `where` (Windows) ou `which` (Unix); nunca acessa o registro do npm nem grava arquivos.

### Ferramentas conhecidas

| id | pacote npm | executável | função |
|---|---|---|---|
| `start` | `dsh-plugin-start` | `dsh-start` | criar um plugin novo (scaffold) |
| `ready` | `dsh-plugin-ready` | `dsh-ready` | verificação estática prévia |
| `dev` | `dsh-plugin-dev` | `dsh-dev` | despachante unificado |
| `tools` | `dsh-plugin-tools` | `dsh-tools` | gerenciador da cadeia (esta ferramenta) |
| `primer` | `dsh-primer` | — | conhecimento de aprendizado, planejamento e scaffold |
| `clinic` | `dsh-clinic` | `dsh-clinic` | verificações estáticas + de contrato do host |
| `test-drive` | `dsh-test-drive` | — | instalação isolada e teste de fumaça (C3) |
| `codemod` | `dsh-codemod` | `dsh-codemod` | migração de versões |
| `standards` | — | — | especificação ENTRY / FLOW / BOOST e entry-validate |

## Configuração

`dsh-tools` não tem arquivo de configuração, nem variáveis de ambiente, nem profile patch: todo o comportamento vem dos argumentos de linha de comando; sem subcomando, ele executa `list` por padrão.

| opção | aplica-se a | efeito |
|---|---|---|
| `--json` | todos os comandos | emite JSON legível por máquina (`schema: dsh-plugin-tools/1`) |
| `-h`, `--help` | todos os comandos | imprime o uso e sai com `0` |
| `-v`, `--version` | todos os comandos | imprime a versão e sai com `0` |

<details>
<summary>Referência completa de comandos e códigos de saída</summary>

| comando | comportamento | código de saída |
|---|---|---|
| `dsh-tools list [--json]` | imprime o catálogo e o status de instalação local | `0` |
| `dsh-tools doctor [--json]` | imprime o resultado de Node / npm / dsh / git | `0` (pass ou pass-with-warnings); `1` (fail) |
| `dsh-tools install <tool> [--json]` | imprime o comando `npm install -g` dessa ferramenta; nunca o executa | `0`; `1` se a ferramenta for desconhecida ou não instalável |
| `dsh-tools update [--json]` | imprime um comando `@latest` para cada ferramenta instalável; nunca o executa | `0` |
| `dsh-tools --help` / `--version` | imprime o uso ou a versão | `0` |
| comando desconhecido, opção desconhecida, argumento extra | imprime o erro e o uso | `1` |

</details>

<details>
<summary>Exemplos de saída JSON</summary>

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

`generatedAt` e cada `detail` variam conforme a máquina; o bloco acima mostra apenas o formato dos campos.

</details>

## FAQ

<details>
<summary>Ele vai instalar ou atualizar algo por mim?</summary>

Não. `install` e `update` apenas imprimem comandos, e o JSON sempre informa `"executed": false`; `test/tools.test.js` verifica que install imprime um comando e não o executa. Copie o comando e execute você mesmo: o que será instalado e onde continua sendo sua decisão.

</details>

<details>
<summary>Preciso de `dsh-plugin-kit` primeiro?</summary>

Não. A lista de ferramentas conhecidas não contém `dsh-plugin-kit`, e os testes afirmam explicitamente que ele nunca aparece; a ferramenta em si não tem dependências de execução.

</details>

<details>
<summary>Ele acessa a internet ou envia dados?</summary>

Não. Nunca acessa o registro do npm, nunca lê um profile e nunca grava um arquivo; `list` apenas consulta o PATH com `where` (Windows) ou `which` (Unix), e `doctor` apenas executa quatro sondagens locais: Node, npm, dsh e git.

</details>

<details>
<summary>Por que `installed` aparece como `unknown` em algumas ferramentas?</summary>

`dsh-primer` e `dsh-test-drive` não declaram o campo bin, então não há nome de executável para sondar e o valor fica `unknown`. As demais são procuradas pelo nome do bin no PATH, por isso uma instalação global fora do PATH é informada como `no`.

</details>

<details>
<summary>Por que o `doctor` diz que o Node é PASS se a instalação exige ≥24.9?</summary>

O `doctor` apenas decide se sua própria lógica de sondagem pode rodar (limite ≥20), enquanto `engines.node: >=24.9.0` no `package.json` é o requisito para instalar esta ferramenta; os dois servem a propósitos diferentes. Veja Limitações conhecidas.

</details>

## Limitações conhecidas

- **Só imprime, nunca executa.** `install` e `update` nunca chamam o npm nem alteram seus pacotes globais; é um limite de projeto, não um recurso pendente.
- **A lista de ferramentas é codificada.** As nove ferramentas ficam na constante `KNOWN` de `src/tools.js`; adicionar ou retirar uma exige uma nova versão para que ela apareça.
- **O estado de instalação depende do PATH.** A detecção roda `where` / `which` sobre o nome do bin, então um pacote global fora do PATH — ou um binário de mesmo nome no PATH — torna `yes` / `no` impreciso; entradas sem bin só podem ser `unknown`.
- **Os limites de Node não coincidem.** O `doctor` dá PASS a partir de ≥20, enquanto `engines.node` no `package.json` exige ≥24.9.0; o primeiro só diz que o `dsh-tools` consegue rodar, o segundo é o requisito de instalação.
- **Não objetivos explícitos.** Sem auditoria de pacotes, sem instalação no host, sem auditoria de segurança, sem pontuação ou ranking; o campo `notClaimed` de `doctor --json` enumera cada uma dessas negativas.
- **`standards` não é instalável.** Não tem pacote npm, então `dsh-tools install standards` falha com código `1`.
- **A análise de argumentos é estrita.** Uma opção desconhecida, um subcomando desconhecido ou um argumento extra geram erro e uso, sem execução parcial.

## Desenvolvimento

```sh
npm install --ignore-scripts --no-audit --no-fund   # sem dependências de execução
npm test                                            # node --test test/*.test.js
node bin/dsh-tools.js list --json                   # executar direto do repositório
```

Sem etapa de build: ESM puro, com `bin/dsh-tools.js` e `src/tools.js` como todo o runtime. A CI é `.github/workflows/test.yml` (matriz Node 20 / 24); a publicação passa por `.github/workflows/release.yml` (disparo manual, `npm publish --provenance`).

| caminho | função |
|---|---|
| `bin/dsh-tools.js` | entrada bin do npm que repassa os argumentos para `src/tools.js` |
| `src/tools.js` | catálogo `KNOWN`, análise de argumentos e list / doctor / install / update |
| `test/tools.test.js` | 3 casos de `node:test` (list / install / doctor) |
| `scripts/gen-readme-assets.py` | gera os quatro hero webp e os SVGs flow-v5 claro/escuro (Python + Pillow) |
| `docs/assets/` | a captura real do cartão de resultado `dsh-plugin-tools-tool-card-2026-12-13.png`, além dos `dsh-plugin-tools-hero-{zh,en}-{light,dark}.webp` e `dsh-plugin-tools-flow-v5-{light,dark}.svg` gerados |
| `.github/workflows/test.yml` | CI: executa `npm test` no Node 20 e 24 |

As imagens são geradas programaticamente por [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) e podem ser regeneradas a qualquer momento: `python scripts/gen-readme-assets.py`. O script detecta msyh.ttc / msyhbd.ttc / consola.ttf na inicialização e termina com erro se algum faltar; o hero existe nas versões zh e en, enquanto o SVG de estrutura contém apenas tokens de comandos e notas curtas em chinês, e é compartilhado pelos cinco idiomas do README.

## Compatibilidade

- DeepSeek Harness: `dsh-v0.3.0-rc.4` (verificado em 2026-12-18)
- Requisitos de Node e runtime: ver `package.json#engines`


## Família e agradecimentos

Este projeto é membro da família de plugins e ferramentas do DeepSeek Harness mantida por [PerryLink](https://github.com/PerryLink) (tudo Apache-2.0). Seus irmãos `dsh-plugin-start`, `dsh-plugin-ready`, `dsh-plugin-dev`, `dsh-clinic`, `dsh-primer`, `dsh-test-drive`, `dsh-codemod` e `dsh-standards` aparecem no catálogo desta ferramenta; para os instaláveis, `dsh-tools install <tool>` entrega o comando.

Se ele economizou uma consulta à documentação, **dê uma estrela** — não desbloqueia nada, mas ajuda a próxima pessoa a encontrá-lo.

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## Licença

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-plugin-tools contributors

<p align="center"><sub>Apache-2.0 · Ferramenta da comunidade, sem afiliação com a DeepSeek.</sub></p>
