Скиллы кладутся в свой каталог для каждого инструмента. Достаточно скопировать папку нужного навыка из клонированного репозитория.

## opencode

```powershell
git clone https://github.com/kirillsql1kaa11/my-skills.git
Copy-Item -Recurse my-skills\cleanup-temp "$env:USERPROFILE\.config\opencode\skills\"
```

Все 14 скиллов разом:

```powershell
Get-ChildItem my-skills -Directory | Where-Object { Test-Path "$($_.FullName)\SKILL.md" } | Where-Object { $_.Name -in @("cleanup-temp","context-frugal","form-ux","no-comments","no-secrets","perf-check","plain-talk","project-brief","responsive-basics","ru-commits","token-thrift","tradeoff-say","ui-ux-pro-max","windows-sanity") } | Copy-Item -Destination "$env:USERPROFILE\.config\opencode\skills\" -Recurse -Force
```

## Google Antigravity

```powershell
Copy-Item -Recurse my-skills\chrome-extension-mv3 "$env:USERPROFILE\.gemini\config\skills\"
```

Все 12 скиллов разом:

```powershell
Get-ChildItem my-skills -Directory | Where-Object { Test-Path "$($_.FullName)\SKILL.md" } | Where-Object { $_.Name -in @("chrome-extension-mv3","clean-documentation-readme","code-review-agent","dead-code-cleaner","dom-mutation-watcher","frontend-design","git-russian-commit","mit-license-compliance","regex-automata-scanner","reverse-api-scraper","rust-memory-profiling","sqlite-dapper-csharp") } | Copy-Item -Destination "$env:USERPROFILE\.gemini\config\skills\" -Recurse -Force
```

Инструменты находят скиллы при следующем запуске: имя и описание читаются из `SKILL.md`, полный текст подгружается только при необходимости.
