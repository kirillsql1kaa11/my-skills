import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const read = (path) => readFileSync(path, 'utf8').replaceAll('\r', '')
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const meta = new Map(
  read('content/examples.txt')
    .trim()
    .split('\n')
    .map((line) => {
      const [id, ...fields] = line.split('|')
      if (fields.length !== 7) throw Error(id)
      return [id, fields]
    }),
)
const ids = readdirSync('.')
  .filter((id) => existsSync(id + '/SKILL.md'))
  .sort()
for (const id of ids) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw Error(id)
}
const history = existsSync('.git')
  ? git('log', '--format=@@%H %cs %s', '--name-only', '--', ...ids)
      .split(/^@@/m)
      .filter(Boolean)
      .map((block) => {
        const [head, ...paths] = block.trim().split('\n')
        const [hash, date, ...title] = head.split(' ')
        return {
          hash,
          date,
          title: title.join(' '),
          ids: ids.filter((id) => paths.some((p) => p.startsWith(id + '/'))),
        }
      })
      .filter((c) => c.ids.length)
  : JSON.parse(read('content/history.json'))
const skills = ids.map((id) => {
  const doc = read(id + '/README.md')
  const raw = read(id + '/SKILL.md')
  const header = raw.split(/^---\s*$/m)[1] || ''
  const platform = doc.match(/Инструмент:\*\*\s*(opencode|Google Antigravity)/i)?.[1]
  if (!platform) throw Error('Missing platform in ' + id)
  const codex =
    header.match(/^name: (.*)$/m)?.[1] === id &&
    id.length <= 64 &&
    /^description: (?:>-\n +\S|[^>\s])/m.test(header) &&
    header.length < 1024 &&
    !/[<>]/.test(header.replace('description: >-', '')) &&
    !!raw.split(/^---\s*$/m)[2]?.trim()
  const details = doc.split('\n\n')[1].replaceAll('`', '')
  const [category, en, oldRu, newRu, oldEn, newEn, ru] = meta.get(id) || [
    'tools',
    details,
    null,
    null,
    null,
    null,
    details,
  ]
  return {
    id,
    platform: platform === 'opencode' ? 'opencode' : 'Antigravity',
    codex,
    category,
    summary: [ru[0].toUpperCase() + ru.slice(1), en],
    details,
    example: [
      [oldRu, newRu],
      [oldEn, newEn],
    ],
    date: history.find((h) => h.ids.includes(id))?.date,
  }
})
const data = {
  skills,
  history,
  updated: existsSync('.git') ? git('log', '-1', '--format=%cs') : history[0]?.date,
}
mkdirSync('_site/assets', { recursive: true })
for (const file of [
  'index.html',
  'assets/style.css',
  'assets/app.js',
  'assets/install.js',
  'assets/icon.svg',
])
  copyFileSync(file, '_site/' + file)
writeFileSync('_site/skills.json', JSON.stringify(data, null, 2))
writeFileSync('_site/assets/catalog.js', 'window.catalog = ' + JSON.stringify(data) + ';\n')
console.log(skills.length, 'skills,', skills.filter((s) => s.codex).length, 'Codex candidates')
copyFileSync('_site/assets/catalog.js', 'assets/catalog.js')
