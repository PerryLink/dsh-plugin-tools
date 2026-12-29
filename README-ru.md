# dsh-plugin-tools

Одна команда для проверки цепочки инструментов разработки плагинов DeepSeek Harness: показывает установленные инструменты, диагностирует локальные требования и печатает готовые к копированию команды установки и обновления.

> **Уведомление об объединении инструментов**: Возможности этого инструмента теперь встроены в единый CLI разработчика **`dsh-dev`** (`dsh-plugin-dev`). Для новых проектов рекомендуется `npx dsh-dev tools`; этот репозиторий сохраняется для обратной совместимости (без `npm unpublish`).

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#совместимость) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · **Русский** · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Конфигурация](docs/configuration.md) · [Семейство плагинов](docs/family.md)

<!-- automd:compat -->
**Совместимость**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Лицензия `Apache-2.0` · Последняя проверка `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Суммарные загрузки npm: **2,702** (с 2026-11-02 по 2026-12-21, [проверка официального API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools); официальный подсчёт npm, включая CI/зеркала/ботов)
<!-- /automd:npm-downloads -->

![Реальная карточка результата инструмента dsh-plugin-tools](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*Реальный скриншот (2026-12-13, `dsh-v0.3.0-rc.1`): карточка инструмента `bash` в DeepSeek Harness Web UI с реальным выводом `node bin/dsh-tools.js list` — имена пакетов, команды и статус установки девяти инструментов разработки.*


### Первая команда после установки

> Используй dsh-plugin-tools для быстрой проверки текущей рабочей области и выведи структурированную сводку.

## Описание

`dsh-plugin-tools` (команда `dsh-tools`) — автономный каталог и диагностический CLI без зависимостей для цепочки инструментов DSH. Он выводит статус установки 9 известных инструментов, проверяет локальные предпосылки `node` / `npm` / `dsh` / `git` и в режиме только печати (`executed: false`) формирует точные команды `npm install -g`, оставляя финальный запуск разработчику.

Инструмент сообщества, не аффилированный с DeepSeek. Единственный репозиторий: [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([зеркало Gitee](https://gitee.com/perrylink/dsh-plugin-tools)).

## Быстрый старт

1. Запустите разово без установки или установите `dsh-tools` глобально:

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. Проверьте локальные предпосылки Node, npm, dsh и git:

```sh
dsh-tools doctor
```

3. Получите команду установки нужного инструмента или обновления всех установленных:

```sh
dsh-tools install clinic
dsh-tools update
```


### Установка из каталога DSH Desktop

Все плагины PerryLink доступны во встроенном каталоге DSH Desktop: **Каталог → Источники → Добавить источник → Вставить** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Выбрать**. Установка по-прежнему проходит проверку подлинности npm в каталоге и требует вашего подтверждения.

## Основные возможности

- **Каталог из 9 инструментов**: охватывает `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod` и `standards`, отображая имя пакета, бинарник и статус (`yes` / `no` / `unknown`).
- **Диагностика окружения**: `doctor` за один запуск проверяет наличие `node`, `npm`, `dsh` и `git` с явным кодом возврата.
- **Только печать, без автоустановки**: `install <tool>` и `update` выводят только текст команды `npm install -g` с флагом `executed: false`.
- **Машиночитаемый JSON**: все четыре подкоманды поддерживают `--json` и возвращают единую схему `schema: dsh-plugin-tools/1`.

## Принцип работы

![Матрица возможностей и выходы команд dsh-plugin-tools](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

Инструмент содержит статическую матрицу `KNOWN[9]` и проверяет наличие исполняемых файлов в локальном PATH; записи без собственного бинарника (например, репозитории спецификаций) отмечаются как `unknown`. Все подкоманды работают офлайн и строго останавливаются на границе `executed: false`.

## Команды, инструменты и интерфейсы

| Команда | Аргументы | Описание |
|---|---|---|
| `dsh-tools list` | `[--json]` | Выводит 9 известных инструментов и их локальный статус установки |
| `dsh-tools doctor` | `[--json]` | Проверяет четыре предпосылки: `node`, `npm`, `dsh`, `git` |
| `dsh-tools install <tool>` | `[--json]` | Печатает команду `npm install -g` для указанного инструмента |
| `dsh-tools update` | `[--json]` | Печатает команды обновления для всех установленных инструментов |

## Конфигурация

`dsh-plugin-tools` не использует файлы конфигурации и не подключается к профилю DSH. Подробности подкоманд и структуры JSON см. в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Ноль сети и записи**: не обращается к npm registry, не пишет файлы на диск и не изменяет глобальные или проектные зависимости.
- **Без автоматической установки**: `install` и `update` всегда только печатают команды для ручного подтверждения.
- **Граница каталога**: проверяет только встроенный список `KNOWN[9]`, не сканируя произвольные глобальные npm-пакеты.

## Совместимость

| Параметр | Требование |
|---|---|
| Целевой DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Формат запуска | Node ESM CLI без зависимостей (`bin/dsh-tools.js`) |

## Расширенное использование

- **Через единую точку входа**: при установленном `dsh-plugin-dev` можно напрямую вызывать `dsh-dev tools list` или `dsh-dev tools doctor`.
- **В скриптах автоматизации**: используйте `--json` (`schema: dsh-plugin-tools/1`) в скриптах онбординга и предпроверках CI.
- **Программный вызов**: пакет экспортирует `./src/tools.js` для прямого использования функций каталога и диагностики.

## FAQ

**Почему `dsh-tools install` не запускает `npm install -g` сам?**
Чтобы сохранить границу только чтения и прозрачность аудита. Инструмент формирует точную команду, а изменение глобальных пакетов подтверждает разработчик.

**Почему статус `standards` иногда отображается как `unknown`?**
Репозитории документации и спецификаций не имеют глобального бинарника `bin` в PATH, поэтому инструмент честно указывает `unknown`.

**Что ставить для нового проекта — `dsh-plugin-tools` или `dsh-plugin-dev`?**
Рекомендуется сразу установить единый вход `dsh-plugin-dev` (команда `dsh-dev tools`); этот пакет уже входит в его зависимости.

## Экосистема и совместимость

`dsh-plugin-tools` встроен в подкоманду `tools` пакета [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) и работает вместе с [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive) и [dsh-codemod](https://github.com/PerryLink/dsh-codemod). Полный каталог: [docs/family.md](docs/family.md).

## Разработка и лицензия

```sh
pnpm install
pnpm test
pnpm run coverage
```

Открытая лицензия [Apache-2.0](LICENSE). Сообщения об ошибках направляйте в [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues).

<!-- automd:footer -->
Поддерживается [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
