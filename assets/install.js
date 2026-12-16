function installCommand(platform, os, names) {
  const paths = {
    opencode: '.config/opencode/skills',
    Antigravity: '.gemini/config/skills',
    Codex: '.agents/skills',
  }
  const path = paths[platform]
  if (!path || !names.length || !names.every((n) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(n))) return ''
  const url = 'https://github.com/kirillsql1kaa11/my-skills.git'
  if (os === 'Windows')
    return [
      '& {',
      "  $ErrorActionPreference = 'Stop'",
      '  $src = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())',
      '  $dst = Join-Path $HOME "' + path + '"',
      '  git clone --depth 1 ' + url + ' $src',
      '  if ($LASTEXITCODE -ne 0) { throw "Git clone failed" }',
      '  New-Item -ItemType Directory -Force -Path $dst | Out-Null',
      '  $names = @(',
      ...names.map((n) => "    '" + n + "'"),
      '  )',
      '  foreach ($name in $names) {',
      '    $target = Join-Path $dst $name',
      '    if (Test-Path -LiteralPath $target) { Write-Warning "Skipped: $name"; continue }',
      '    Copy-Item -LiteralPath (Join-Path $src $name) -Destination $target -Recurse',
      '    Write-Output "Installed: $name"',
      '  }',
      '}',
    ].join('\n')
  return [
    '(',
    '  set -e',
    '  src=$(mktemp -d)',
    '  dst="$HOME/' + path + '"',
    '  git clone --depth 1 ' + url + ' "$src"',
    '  mkdir -p "$dst"',
    '  for name in ' + names.join(' ') + '; do',
    '    if [ -e "$dst/$name" ] || [ -L "$dst/$name" ]; then',
    '      echo "Skipped: $name"; continue',
    '    fi',
    '    cp -R "$src/$name" "$dst/$name"',
    '    echo "Installed: $name"',
    '  done',
    ')',
  ].join('\n')
}
