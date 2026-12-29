# dsh-plugin-tools

Un solo comando para inspeccionar la cadena de herramientas de desarrollo de complementos de DeepSeek Harness: comprueba qué herramientas están instaladas, diagnostica prerrequisitos locales e imprime comandos listos para copiar de instalación y actualización.

> **Aviso de consolidación de herramientas**: Las capacidades de esta herramienta ahora están integradas en la CLI unificada para desarrolladores **`dsh-dev`** (`dsh-plugin-dev`). Se recomienda a los nuevos proyectos ejecutar `npx dsh-dev tools`; este repositorio sigue publicado como punto de entrada retrocompatible (nunca despublicado).

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#compatibilidad) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · **Español** · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuración](docs/configuration.md) · [Familia de complementos](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **2,702** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

![dsh-plugin-tools real tool-result card](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*Captura real (2026-12-13, `dsh-v0.3.0-rc.1`): la Web UI de DeepSeek Harness renderizando la tarjeta de herramienta `bash` para `node bin/dsh-tools.js list`, mostrando el catálogo de nueve herramientas con paquete, binario y estado de instalación.*

## Descripción general

`dsh-plugin-tools` (binario CLI `dsh-tools`) es un directorio sin dependencias y sin conexión y un doctor de entorno para la cadena de herramientas de desarrollo de complementos de DeepSeek Harness. Lista el estado de instalación de nueve herramientas conocidas, comprueba los prerrequisitos `node` / `npm` / `dsh` / `git` e imprime comandos exactos `npm install -g` (`executed: false`) para que cada instalación permanezca bajo tu control explícito.

Herramienta comunitaria, no afiliada a DeepSeek. Repositorio canónico: [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([espejo Gitee](https://gitee.com/perrylink/dsh-plugin-tools)).

## Inicio rápido

1. Ejecuta bajo demanda mediante `npx` o instala globalmente:

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. Comprueba los prerrequisitos locales de Node, npm, dsh y git:

```sh
dsh-tools doctor
```

3. Imprime comandos de instalación o actualización para los paquetes de la cadena de herramientas:

```sh
dsh-tools install clinic
dsh-tools update
```

## Capacidades principales

- **Catálogo de nueve herramientas**: Rastrea `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod` y `standards` con nombre de paquete, binario y estado de instalación (`yes` / `no` / `unknown`).
- **Doctor de entorno**: `doctor` verifica la disponibilidad de `node`, `npm`, `dsh` y `git` con códigos de salida claros.
- **Límite de solo impresión**: `install <tool>` y `update` imprimen comandos exactos `npm install -g` con `"executed": false` en lugar de modificar tu máquina.
- **Salida JSON estructurada**: Los cuatro subcomandos admiten `--json`, emitiendo `schema: dsh-plugin-tools/1` para scripts y agentes.

## Cómo funciona

![dsh-plugin-tools capability matrix and command outputs](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

Un registro estático `KNOWN[9]` asigna cada ID de herramienta a su paquete y nombre de binario, comprobando la disponibilidad local en PATH sin conexión (las herramientas sin binario independiente informan `unknown`). Cada subcomando se detiene limpiamente en el límite de solo impresión `executed: false`.

## Comandos, herramientas e interfaz

| Comando | Opciones | Descripción |
|---|---|---|
| `dsh-tools list` | `[--json]` | Lista las nueve herramientas de desarrollo y su estado de instalación local |
| `dsh-tools doctor` | `[--json]` | Comprueba los prerrequisitos `node`, `npm`, `dsh` y `git` |
| `dsh-tools install <tool>` | `[--json]` | Imprime el comando `npm install -g` para una herramienta específica |
| `dsh-tools update` | `[--json]` | Imprime comandos de actualización para las herramientas instaladas |

## Configuración

`dsh-plugin-tools` no usa archivos de configuración ni se adjunta a un perfil DSH. Consulta [docs/configuration.md](docs/configuration.md) para ver los indicadores de subcomandos y detalles del esquema JSON.

## Límites de seguridad, permisos y limitaciones conocidas

- **Sin conexión y solo lectura**: Realiza cero solicitudes de red, escribe cero archivos y nunca ejecuta `npm install` por su cuenta.
- **Ejecución explícita**: `install` y `update` solo imprimen comandos para revisión y ejecución manual.
- **Alcance de catálogo fijo**: Rastrea las nueve herramientas integradas para desarrolladores de PerryLink en lugar de paquetes npm globales arbitrarios.

## Compatibilidad

| Requisito | Rango admitido |
|---|---|
| DeepSeek Harness objetivo | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Forma de ejecución | CLI Node ESM sin dependencias (`bin/dsh-tools.js`) |

## Extensiones y uso avanzado

- **Integración con CLI unificada**: Si `dsh-plugin-dev` está instalado, ejecuta `dsh-dev tools list` o `dsh-dev tools doctor` directamente.
- **Incorporación y comprobaciones CI**: Analiza `--json` (`schema: dsh-plugin-tools/1`) en scripts de incorporación de desarrolladores o comprobaciones previas de CI.
- **API programática**: Importa `./src/tools.js` directamente en herramientas Node personalizadas.

## Preguntas frecuentes

**¿Por qué `dsh-tools install` no ejecuta `npm install -g` automáticamente?**
Para mantener la CLI estrictamente de solo lectura y auditable: imprimir el comando exacto te permite revisar los cambios globales de paquetes antes de ejecutarlos.

**¿Por qué `standards` muestra `unknown`?**
Los repositorios de documentación y estándares no instalan un binario global en PATH, por lo que el estado de instalación no puede comprobarse localmente y se informa con honestidad como `unknown`.

**¿Deberían los nuevos proyectos instalar `dsh-plugin-tools` o `dsh-plugin-dev`?**
Instala la CLI unificada `dsh-plugin-dev` (usando `dsh-dev tools`), que ya incluye `dsh-plugin-tools`.

## Ecosistema e interoperabilidad

`dsh-plugin-tools` impulsa el subcomando `tools` de [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) y complementa [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) y [dsh-codemod](https://github.com/PerryLink/dsh-codemod). Explora el catálogo completo de 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm install
pnpm test
pnpm run coverage
```

Licenciado bajo [Apache-2.0](LICENSE). Informa de incidencias en [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
