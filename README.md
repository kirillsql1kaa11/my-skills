# my-skills

[Каталог скиллов](https://kirillsql1kaa11.github.io/my-skills/#/skills) · [Установка](https://kirillsql1kaa11.github.io/my-skills/#/setup) · [История](https://kirillsql1kaa11.github.io/my-skills/#/changes)

Навыки для [opencode](https://opencode.ai) и [Google Antigravity](https://antigravity.google). Фильтр Codex показывает экспериментальную подборку по формату SKILL.md. Исполнение в Codex не проверено.

## Скиллы для opencode

| Скилл | Назначение |
| :--- | :--- |
| [`cleanup-temp`](cleanup-temp) | Автоуборка временных файлов и каталогов после задачи |
| [`context-frugal`](context-frugal) | Точечный поиск по коду вместо чтения всего репозитория |
| [`form-ux`](form-ux) | Формы без боли: понятные ошибки, ввод не теряется |
| [`no-comments`](no-comments) | Код без комментариев, docstring и JSDoc |
| [`no-secrets`](no-secrets) | Секреты и персональные данные не попадают в код, коммиты и логи |
| [`perf-check`](perf-check) | Оптимизация только через измерения: база → изменение → повторный замер |
| [`plain-talk`](plain-talk) | Краткие ответы без канцелярита и воды |
| [`project-brief`](project-brief) | Разведка незнакомого проекта: стек, команды, конвенции |
| [`responsive-basics`](responsive-basics) | Адаптивная вёрстка без развалов на узких и широких экранах |
| [`ru-commits`](ru-commits) | Русские коммиты и релизы: conventional commits, без эмодзи и шаблонов |
| [`token-thrift`](token-thrift) | Меньше токенов без потери качества: без дублей и перечитываний |
| [`tradeoff-say`](tradeoff-say) | Честный блок «Компромиссы» после значимых технических решений |
| [`ui-ux-pro-max`](ui-ux-pro-max) | Дизайн-интеллект: 79 стилей, 192 палитры, UX-правила и гайды по 22 стекам |
| [`windows-sanity`](windows-sanity) | Windows без сюрпризов: PowerShell, пути, UTF-8, CRLF |

## Скиллы для Google Antigravity

| Скилл | Назначение |
| :--- | :--- |
| [`chrome-extension-mv3`](chrome-extension-mv3) | Разработка расширений Chrome на Manifest V3 |
| [`clean-documentation-readme`](clean-documentation-readme) | Регламент эталонного README для проектов |
| [`code-review-agent`](code-review-agent) | Структурированное код-ревью с уровнями критичности |
| [`dead-code-cleaner`](dead-code-cleaner) | Безопасное удаление мёртвого кода по стекам |
| [`dom-mutation-watcher`](dom-mutation-watcher) | MutationObserver: батчинг, защита от циклов, очистка ресурсов |
| [`frontend-design`](frontend-design) | Уникальная визуальная идентичность вместо шаблонных дефолтов |
| [`git-russian-commit`](git-russian-commit) | Регламент коммитов на русском языке без эмодзи |
| [`mit-license-compliance`](mit-license-compliance) | Аудит лицензий зависимостей на совместимость с MIT |
| [`regex-automata-scanner`](regex-automata-scanner) | Высокоскоростной многошаблонный поиск на Rust |
| [`reverse-api-scraper`](reverse-api-scraper) | Реверс приватных API: подписи, сессии, потоковая выгрузка |
| [`rust-memory-profiling`](rust-memory-profiling) | Профилирование памяти Rust: dhat, mimalloc, утечки |
| [`sqlite-dapper-csharp`](sqlite-dapper-csharp) | SQLite + Dapper в .NET: WAL, транзакции, тесты в памяти |

## Установка

Выберите платформу, систему и навыки в конструкторе по ссылке выше. Проверьте SKILL.md, скопируйте команду и запустите в PowerShell либо в оболочке Linux или macOS. Нужен Git. Копия репозитория остаётся во временной папке. Уже установленные каталоги пропускаются.

## Сайт

Для сборки нужны Node.js 22+ и Git. Установка npm-пакетов не требуется.

```sh
node build.mjs
node test.mjs
```

Откройте `_site/index.html` в браузере. В GitHub Actions сайт собирается и публикуется при обновлении main. В настройках Pages должен быть указан источник GitHub Actions. Публикуется только папка `_site`. Интерфейс работает на HTML, CSS и JavaScript без фреймворков.

## Как добавить навык

Создайте папку с именем в kebab-case. Добавьте SKILL.md и README.md. Первый абзац после заголовка README служит описанием. Для платформы используйте строку `**Инструмент:** opencode` или `**Инструмент:** Google Antigravity`.

Сборка найдёт навык автоматически. Для краткого описания, перевода и примеров добавьте строку в `content/examples.txt` в формате

`id|категория|описание EN|до RU|после RU|до EN|после EN|описание RU`

Категории задаёт объект categories в assets/app.js. Без строки используется первый абзац README и категория tools. Даты и изменения берутся из истории Git. Для ZIP без .git используется снимок content/history.json. Каталог для внешних интеграций доступен в skills.json. В браузере та же информация загружается из assets/catalog.js, чтобы сайт можно было открыть с диска.

## Обновление

Источник истины — рабочие каталоги скиллов на машине автора (`~/.config/opencode/skills` и `~/.gemini/config/skills`). Изменения переносятся сюда вручную; репозиторий — витрина и точка распространения.

## Лицензия

Проект распространяется под условиями лицензии [MIT](LICENSE).

Скилл `frontend-design` содержит собственный файл условий — см. `frontend-design/LICENSE.txt`.
