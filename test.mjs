import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { runInNewContext, Script } from 'node:vm'
import { execFileSync } from 'node:child_process'
const read = (path) => readFileSync(path, 'utf8')
const data = JSON.parse(read('_site/skills.json'))
const context = { window: {} }
runInNewContext(read('_site/assets/catalog.js'), context)
assert.equal(JSON.stringify(context.window.catalog), JSON.stringify(data))
new Script(read('_site/assets/app.js'))
runInNewContext(read('_site/assets/install.js'), context)
const { installCommand } = context
const { skills } = data
assert.deepEqual(
  skills.map((s) => s.id),
  readdirSync('.')
    .filter((id) => existsSync(id + '/SKILL.md'))
    .sort(),
)
for (const skill of skills) {
  assert.ok(skill.summary.every(Boolean))
  assert.ok(['opencode', 'Antigravity'].includes(skill.platform))
  if (skill.codex) assert.ok(read(skill.id + '/SKILL.md').includes('name: ' + skill.id))
}
for (const agent of ['opencode', 'Antigravity', 'Codex']) {
  const names = skills
    .filter((s) => (agent === 'Codex' ? s.codex : s.platform === agent))
    .map((s) => s.id)
  for (const os of ['Windows', 'Linux', 'macOS']) {
    const command = installCommand(agent, os, names)
    assert.ok(command.includes('git clone --depth 1'))
    for (const name of names) assert.ok(command.includes(name))
    if (os !== 'Windows' && process.platform !== 'win32') execFileSync('sh', ['-n'], { input: command })
    if (os === 'Windows' && process.platform === 'win32') {
      const check = '$cmd=[Console]::In.ReadToEnd(); [void][scriptblock]::Create($cmd)'
      execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', check], {
        input: command,
      })
    }
  }
}
assert.equal(installCommand('Codex', 'Windows', ['../escape']), '')
assert.equal(installCommand('Codex', 'Linux', []), '')
console.log('OK: catalog, scripts, installers')
