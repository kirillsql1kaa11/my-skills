const $ = (selector) => document.querySelector(selector)
const { skills, history: changes, updated } = window.catalog
const github = 'https://github.com/kirillsql1kaa11/'
const repo = github + 'my-skills'
const get = (key) => {
  try {
    return localStorage.getItem('docs.' + key)
  } catch {
    return null
  }
}
const save = (key, value) => {
  try {
    localStorage.setItem('docs.' + key, value)
  } catch {
    notify(t('Настройки действуют до перезагрузки', 'Changes apply until reload'))
  }
}
let lang = Number(get('lang') === '1')
let light = get('theme') === 'light'
const t = (ru, en) => (lang ? en : ru)
const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
let lastPush = updated
const stars = new Set(
  (get('favorites') || '').split(',').filter((id) => skills.some((s) => s.id === id)),
)
const agents = ['opencode', 'Antigravity', 'Codex']
const systems = ['Windows', 'Linux', 'macOS']
const categories = {
  web: ['Фронтенд', 'Frontend'],
  code: ['Код', 'Code'],
  tokens: ['Контекст', 'Context'],
  git: ['Git', 'Git'],
  docs: ['Документация', 'Docs'],
  tools: ['Инструменты', 'Tools'],
}
const pages = {
  index: ['Главная', 'Home'],
  about: ['Обо мне', 'About'],
  skills: ['Скиллы', 'Skills'],
  setup: ['Установка', 'Install'],
  changes: ['Обновления', 'Changelog'],
}
const gameUrl = 'https://kirillsql1kaa11.github.io/furniture-sim/'
const gameTitle = () => t('Мебельный цех', 'Furniture Sim')
const playLink = () => `<a href="${gameUrl}">${t('Играть в браузере', 'Play in browser')} ↗</a>`
const projects = [
  ['Мебельный цех', 'furniture-sim', 'Экономический симулятор', 'Production simulator', gameUrl],
  ['ITD AWARDS 2026', 'itd-awards-2026', 'Сайт премии', 'Awards website'],
  [
    'ITD Wrapped 2026',
    'itd-wrapped-2026',
    'Итоги года',
    'Year in review',
    'https://itd-wrapped-2026.vercel.app',
  ],
  [
    'ITD Random',
    'itd-random',
    'Интерактивная викторина',
    'Interactive quiz',
    'https://itd-random.vercel.app',
  ],
  [
    'Север',
    'sever',
    'Лендинг студии',
    'Studio landing page',
    'https://kirillsql1kaa11.github.io/sever/',
  ],
  ['Harek Core', 'harek-core', 'Микроядро и плагины · архив', 'Microkernel and plugins · archived'],
]
const bundles = [
  ['Фронтенд', 'Frontend', 'opencode', 'form-ux responsive-basics ui-ux-pro-max'],
  [
    'Ревью кода',
    'Code review',
    'Antigravity',
    'code-review-agent dead-code-cleaner mit-license-compliance',
  ],
  ['Экономия токенов', 'Token savings', 'opencode', 'context-frugal token-thrift plain-talk'],
]
const byId = (id) => skills.find((s) => s.id === id)
const supports = (s, p) => !p || (p === 'Codex' ? s.codex : s.platform === p)
const search = (s, q) =>
  [s.id, ...s.summary, ...categories[s.category], s.platform, s.codex ? 'Codex' : '']
    .join(' ')
    .toLowerCase()
    .includes(q.trim().toLowerCase())
const link = (path, text, cls = '') => `<a class="${cls}" href="#/${path}">${text}</a>`
const button = (action, text, value = '', attrs = '') =>
  `<button data-action="${action}" data-value="${value}" ${attrs}>${text}</button>`
const prettyDate = (date) =>
  date
    ? new Date(date + 'T12:00Z').toLocaleDateString(t('ru-RU', 'en-GB'), {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : '—'
let filter = '',
  category = '',
  query = '',
  favorites = false
let agent = 'opencode',
  os = /Mac/.test(navigator.platform) ? 'macOS' : /Linux/.test(navigator.platform) ? 'Linux' : 'Windows'
let chosen = new Set(),
  route,
  detail,
  timer
const main = $('#content')
const dialog = $('#palette')
function notify(text) {
  clearTimeout(timer)
  $('#toast').textContent = text
  timer = setTimeout(() => ($('#toast').textContent = ''), 2500)
}
function chromeUI() {
  document.documentElement.lang = t('ru', 'en')
  document.documentElement.dataset.theme = light ? 'light' : 'dark'
  $('#theme').textContent = light ? t('◐ Тёмная', '◐ Dark') : t('◑ Светлая', '◑ Light')
  $('#lang').textContent = t('EN', 'RU')
  $('#lang').ariaLabel = t('Switch to English', 'Переключить на русский')
  $('#find').innerHTML =
    t('Поиск', 'Search') + ' <kbd>' + (navigator.platform.includes('Mac') ? '⌘ K' : 'Ctrl K') + '</kbd>'
  $('#updated').textContent = t('Обновлено ', 'Updated ') + prettyDate(lastPush)
  $('.skip-link').textContent = t('Перейти к содержимому', 'Skip to content')
  const nav = $('#nav')
  nav.ariaLabel = t('Разделы', 'Sections')
  if (!nav.children.length)
    nav.innerHTML =
      Object.keys(pages)
        .map((k) => link(k, ''))
        .join('') + '<i></i>'
  Object.keys(pages).forEach((key, i) => {
    const a = nav.children[i]
    a.textContent = key === 'changes' && window.innerWidth < 460 ? t('Журнал', 'Log') : pages[key][lang]
    if (route === key) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  marker()
}
function marker() {
  const item = $('#nav [aria-current]')
  if (item)
    $('#nav i').style.transform = 'translate(' + item.offsetLeft + 'px,' + item.offsetTop + 'px)'
}
function updates(full) {
  return changes
    .slice(0, full ? changes.length : 2)
    .map(
      (
        c,
      ) => `<div class="update"><time>${prettyDate(c.date)}</time><div><a href="${repo}/commit/${c.hash}">${lang ? esc(c.ids.length + ' skills · ' + c.hash.slice(0, 7)) : esc(c.title.replace(/^\w+: /, ''))} ↗</a>
    ${full ? '<div class="links">' + c.ids.map((id) => link('skills/' + id, id)).join('') + '</div>' : ''}</div></div>`,
    )
    .join('')
}
function home() {
  return `<p class="lead">${t('Изучаю веб-разработку, проектирую интерфейсы и создаю инструменты для AI-агентов.', 'I study web development, design interfaces and build tools for AI agents.')}</p>
  <div class="stats">${link('skills', '<b>' + skills.length + '</b> ' + t('скиллов', 'skills'))}${link('setup', '<b>' + agents.length + '</b> ' + t('платформы', 'platforms'))}${link('about', '<b>' + projects.length + '</b> ' + t('проектов', 'projects'))}</div>
  <div class="actions">${link('skills', t('Смотреть скиллы', 'Browse skills') + ' →', 'primary')}<a href="${repo}">GitHub ↗</a></div>
  <div class="game-link"><div><small>${t('Игра', 'Game')}</small> <strong>${gameTitle()}</strong></div>${playLink()}</div>
  <h2>${t('С чего начать', 'Start here')}</h2>
  ${['context-frugal', 'project-brief', 'perf-check']
    .map(byId)
    .filter(Boolean)
    .map((s) =>
      link(
        'skills/' + s.id,
        `<strong>${s.id}</strong><span>${esc(s.summary[lang])}</span><b>→</b>`,
        'featured',
      ),
    )
    .join('')}
  <h2>${link('changes', t('Последние обновления', 'Latest changes') + ' →')}</h2>${updates(false)}`
}
function about() {
  return `<p class="lead">${t('Я Кирилл (l1kaa11). Учусь на практике. Каждый проект для меня — повод освоить что-то новое.', 'I’m Kirill (l1kaa11). I learn by building. Every project is a chance to pick up a new skill.')}</p>
  <p>${t('Сейчас занимаюсь веб-интерфейсами, анимацией и промостраницами. Экспериментирую с симуляторами, нейросетями и маленькими играми. Раньше разрабатывал микроядро Harek и экосистему плагинов.', 'I focus on web interfaces, animation and landing pages. I also experiment with simulations, neural networks and small games. Previously I worked on the Harek microkernel and its plugins.')}</p>
  <h2>${t('Проекты', 'Projects')}</h2>
  ${projects
    .map(
      ([
        name,
        id,
        ru,
        en,
        url,
      ]) => `<div class="project"><a href="${github + id}">${id === 'furniture-sim' ? gameTitle() : name} ↗</a><span>${t(ru, en)}</span>
    ${url === gameUrl ? playLink() : ''}
    ${button('preview', t('Превью', 'Preview'), id, 'aria-expanded="false"')}
    <div class="preview" hidden></div></div>`,
    )
    .join('')}
  <p><a href="${github}?tab=repositories">${t('Все репозитории', 'All repositories')} ↗</a></p>
  <h2>${t('Стек', 'Stack')}</h2><p>TypeScript, JavaScript, React, Vite, Python, Rust, C#, Node.js.</p>
  <h2>${t('Связь', 'Contact')}</h2><a href="${github}">GitHub · @kirillsql1kaa11 ↗</a>`
}
function preview(btn, show) {
  const box = btn.nextElementSibling
  const [name, id, ru, en, url] = projects.find((p) => p[1] === btn.dataset.value)
  if (show && !box.children.length) {
    const covers = {
      'furniture-sim': ['▥', gameTitle(), t('Сырьё → Цех → Продажа', 'Materials → Workshop → Sales')],
      'itd-awards-2026': ['✳', 'ITD AWARDS', '2 0 2 6'],
      'itd-wrapped-2026': ['✧', t('Твой год в ИТД', 'Your year on ITD'), 'WRAPPED / 2026'],
      'itd-random': [
        '?',
        t('Угадай автора', 'Guess the author'),
        t('Блиц　·　Выживание　·　Марафон', 'Blitz　·　Survival　·　Marathon'),
      ],
      sever: ['↗', 'Север', t('Дизайн-студия', 'Design studio')],
      'harek-core': ['>_', 'Harek Core', 'kernel / plugins'],
    }
    const [mark, title, caption] = covers[id]
    box.innerHTML = `<div class="cover ${id}" aria-label="${name}"><i>${mark}</i><b>${title}</b><span>${caption}</span></div>
      <div class="between"><small>${t('Стилизованное превью', 'Illustrated preview')} · ${t(ru, en)}</small>
      <a href="${url || github + id}">${url ? t('Открыть сайт', 'Open site') : 'GitHub'} ↗</a></div>`
  }
  box.hidden = !show
  btn.setAttribute('aria-expanded', show)
}
const codexNote = () =>
  `<p class="note">${t('Codex · экспериментально. Проверены имя, описание и структура SKILL.md. Работа в агенте не тестировалась.', 'Codex · experimental. SKILL.md name, description and structure checked. Agent behavior has not been tested.')}</p>`
const tabs = (action, items, current) =>
  '<div class="tabs">' +
  items
    .map((v) => button(action, v || t('Все', 'All'), v, 'aria-pressed="' + (v === current) + '"'))
    .join('') +
  '</div>'
function heart(s) {
  const saved = stars.has(s.id)
  const label = (saved ? t('Убрать из избранного', 'Unsave') : t('В избранное', 'Save')) + ' ' + s.id
  return button(
    'star',
    saved ? '★' : '☆',
    s.id,
    `class="star" title="${label}" aria-label="${label}" aria-pressed="${saved}"`,
  )
}
function catalogPage() {
  const hint = t('Поиск по названию или описанию', 'Search names and descriptions')
  return `<div class="bar"><input type="search" id="search" value="${esc(query)}" aria-label="${hint}" placeholder="${hint}"><kbd>/</kbd></div>
  <div class="filters">${tabs('filter', ['', ...agents], filter)}
  <select id="category" aria-label="${t('Категория', 'Category')}"><option value="">${t('Все категории', 'All categories')}</option>${Object.entries(
    categories,
  )
    .map(([k, v]) => `<option value="${k}" ${category === k ? 'selected' : ''}>${v[lang]}</option>`)
    .join('')}</select></div>
  <div class="between">${button('favorites', '★ ' + t('Избранное', 'Saved') + ' · ' + stars.size, '', 'aria-pressed="' + favorites + '"')}<span role="status" id="count"></span></div>
  ${filter === 'Codex' ? codexNote() : ''}<div id="rows"></div>`
}
function rows() {
  const found = skills.filter(
    (s) =>
      supports(s, filter) &&
      (!category || s.category === category) &&
      (!favorites || stars.has(s.id)) &&
      search(s, query),
  )
  $('#count').textContent = found.length + ' / ' + skills.length
  $('#rows').innerHTML =
    found
      .map(
        (
          s,
        ) => `<section class="skill"><div class="between">${link('skills/' + s.id, s.id, 'name')}${heart(s)}</div>
  <small>${s.platform}${s.codex ? ' · Codex β' : ''} / ${categories[s.category][lang]}</small>
  <p>${esc(s.summary[lang])}</p><div class="actions">${link('skills/' + s.id, t('Подробнее', 'Details') + ' →')}${link('setup/' + s.id + (filter === 'Codex' ? '/Codex' : ''), t('Установить', 'Install'))}<a href="${repo}/tree/main/${s.id}">GitHub ↗</a></div></section>`,
      )
      .join('') ||
    `<p>${t('Ничего не найдено', 'No results')}</p>${button('reset', t('Сбросить фильтры', 'Reset filters'))}`
}
function skillPage(s) {
  return `<div class="between"><small>${s.platform}${s.codex ? ' · Codex β' : ''} / ${categories[s.category][lang]} · ${prettyDate(s.date)}</small>${heart(s)}</div>
  <p class="lead">${esc(lang ? s.summary[1] : s.details)}</p>
  <div class="actions">${link('setup/' + s.id + (filter === 'Codex' && s.codex ? '/Codex' : ''), t('Установить', 'Install') + ' →', 'primary')}<a href="${repo}/tree/main/${s.id}">README ↗</a><a href="${repo}/blob/main/${s.id}/SKILL.md">SKILL.md ↗</a></div>
  ${s.example[lang][0] ? '<h2>' + t('Условный пример', 'Illustrative example') + '</h2>' + s.example[lang].map((x, i) => '<div class="sample"><small>' + (i ? t('Со скиллом', 'With skill') : t('Без скилла', 'Without skill')) + '</small><p>' + esc(x) + '</p></div>').join('') : ''}
  ${s.codex ? codexNote() : ''}<p>${link('skills', '← ' + t('К каталогу', 'Back to catalog'))}</p>`
}
function setup() {
  const available = skills.filter((s) => supports(s, agent))
  return `<small>01 / ${t('Платформа', 'Platform')}</small>${tabs('agent', agents, agent)}
    ${agent === 'Codex' ? codexNote() : ''}
    <small>02 / ${t('Система', 'System')}</small>${tabs('os', systems, os)}
    <small>03 / ${t('Готовые наборы', 'Presets')}</small>
    <div class="tabs">${bundles.map(([ru, en, p, ids], i) => button('bundle', t(ru, en), i, 'title="' + p + ' · ' + ids + '" aria-pressed="' + (agent === p && ids === Array.from(chosen).join(' ')) + '"')).join('')}</div>
    <p class="note">${t('Набор автоматически выбирает подходящую платформу.', 'Presets also select their target platform.')}</p>
    <div class="between"><strong id="total"></strong>${button('all', t('Выбрать все', 'Select all'))}${button('clear', t('Снять выбор', 'Clear'))}</div>
    <div class="checks">${available.map((s) => `<label title="${esc(s.summary[lang])}"><input type="checkbox" value="${s.id}" ${chosen.has(s.id) ? 'checked' : ''}>${s.id}</label>`).join('')}</div>
    <div id="output"></div>`
}
function command() {
  $('#total').textContent = t('Выбрано', 'Selected') + ' · ' + chosen.size
  const code = installCommand(agent, os, [...chosen])
  $('#output').innerHTML = code
    ? `<h2 class="between">${os === 'Windows' ? 'PowerShell' : 'Shell'} · ${agent}${button('copy', t('Копировать', 'Copy'))}</h2>
  <p class="note">${t('Нужен Git. Команда скачивает репозиторий во временную папку, создаёт каталог скиллов и пропускает существующие папки. Проверьте содержимое навыков перед установкой.', 'Requires Git. Clones into a temporary directory, creates the skills directory and skips existing folders. Review skills before installing.')}</p>
  <pre><code>${esc(code)}</code></pre>
  <p>${t('После установки начните новую сессию агента.', 'Start a new agent session after installing.')}</p>`
    : '<p>' + t('Выберите хотя бы один скилл.', 'Select at least one skill.') + '</p>'
}
function render() {
  chromeUI()
  const title = detail
    ? detail.id
    : route === 'index'
      ? t('Привет, я Кирилл.', 'Hi, I’m Kirill.')
      : pages[route][lang]
  document.title = title + ' — Kirill / docs'
  const body = detail
    ? skillPage(detail)
    : { index: home, about, skills: catalogPage, setup, changes: () => updates(true) }[route]()
  main.innerHTML = `<header class="page-head"><p class="eyebrow">docs / ${detail ? link('skills', 'skills') + ' / ' + detail.id : route}</p><h1>${title}</h1></header><article class="prose">${body}</article>`
  if ($('#rows')) rows()
  if ($('#output')) command()
}
function navigate() {
  const [key, id, p] = location.hash.replace(/^#\/?/, '').split('/')
  route = Object.hasOwn(pages, key) ? key : 'index'
  detail = route === 'skills' && byId(id)
  if (route === 'setup' && byId(id)) {
    agent = p === 'Codex' && byId(id).codex ? 'Codex' : byId(id).platform
    chosen = new Set([id])
  }
  render()
  window.scrollTo({ top: 0, behavior: 'instant' })
  main.focus({ preventScroll: true })
  main.classList.remove('enter')
  requestAnimationFrame(() => main.classList.add('enter'))
}
function palette() {
  const q = $('#query').value.toLowerCase().trim()
  const entries = Object.entries(pages)
    .filter(([id, n]) => [id, ...n].join(' ').toLowerCase().includes(q))
    .map(([id, n]) => link(id, n[lang]))
  for (const s of skills.filter((s) => search(s, q)))
    entries.push(link('skills/' + s.id, s.id + '<small>' + s.platform + '</small>'))
  $('#matches').innerHTML = entries.join('') || '<p>' + t('Ничего не найдено', 'No results') + '</p>'
}
function find() {
  const input = $('#query')
  input.value = ''
  input.placeholder = t('Раздел или скилл', 'Page or skill')
  dialog.ariaLabel = input.ariaLabel = input.placeholder
  palette()
  dialog.showModal()
  input.focus()
}
async function copy() {
  const code = $('pre code')
  try {
    await navigator.clipboard.writeText(code.textContent)
    notify(t('Скопировано', 'Copied'))
  } catch {
    const range = document.createRange()
    range.selectNodeContents(code)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    notify(t('Текст выделен. Нажмите Ctrl/Cmd + C', 'Text selected. Press Ctrl/Cmd + C'))
  }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('.skip-link')) {
    e.preventDefault()
    main.focus()
    main.scrollIntoView()
    return
  }
  if (e.target.closest('dialog a')) dialog.close()
  const install = e.target.closest('a[href^="#/setup/"]')
  if (install && install.hash === location.hash) navigate()
  const btn = e.target.closest('[data-action]')
  if (!btn) return
  const { action, value: v } = btn.dataset
  switch (action) {
    case 'find':
      return find()
    case 'close':
      return dialog.close()
    case 'theme':
      light = !light
      save('theme', light ? 'light' : 'dark')
      return chromeUI()
    case 'lang':
      lang = 1 - lang
      save('lang', lang)
      break
    case 'star':
      if (stars.has(v)) stars.delete(v)
      else stars.add(v)
      save('favorites', [...stars].join(','))
      break
    case 'favorites':
      favorites = !favorites
      break
    case 'filter':
      filter = v
      break
    case 'reset':
      filter = category = query = ''
      favorites = false
      break
    case 'bundle':
      agent = bundles[v][2]
      chosen = new Set(bundles[v][3].split(' ').filter((id) => byId(id)?.platform === agent))
      break
    case 'agent':
      if (agent !== v) {
        agent = v
        chosen = new Set([...chosen].filter((id) => supports(byId(id), v)))
      }
      break
    case 'os':
      os = v
      break
    case 'clear':
      chosen.clear()
      break
    case 'all':
      chosen = new Set(skills.filter((s) => supports(s, agent)).map((s) => s.id))
      break
    case 'copy':
      return copy()
    case 'preview':
      btn.dataset.pinned = btn.dataset.pinned === 'yes' ? 'no' : 'yes'
      return preview(btn, btn.dataset.pinned === 'yes')
  }
  render()
  document.querySelectorAll('[data-action]').forEach((el) => {
    if (el.dataset.action === action && el.dataset.value === v) el.focus({ preventScroll: true })
  })
})
document.addEventListener('input', ({ target }) => {
  if (target.id === 'search') {
    query = target.value
    rows()
  }
  if (target.id === 'query') palette()
  if (target.id === 'category') {
    category = target.value
    rows()
  }
  if (target.type === 'checkbox') {
    if (target.checked) chosen.add(target.value)
    else chosen.delete(target.value)
    document
      .querySelectorAll('[data-action="bundle"]')
      .forEach((el) => el.setAttribute('aria-pressed', 'false'))
    command()
  }
})
document.addEventListener('keydown', (e) => {
  if (e.isComposing) return
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') {
    e.preventDefault()
    return dialog.open ? dialog.close() : find()
  }
  if (dialog.open) {
    const links = [...document.querySelectorAll('#matches a')]
    const i = links.indexOf(document.activeElement)
    if (e.key === 'Enter' && e.target.id === 'query') {
      e.preventDefault()
      links[0]?.click()
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const next = i + (e.key === 'ArrowDown' ? 1 : -1)
      ;(links[next] || $('#query')).focus()
    }
    return
  }
  if (
    e.key === '/' &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !e.target.matches('input,select,textarea')
  ) {
    e.preventDefault()
    if ($('#search')) $('#search').focus()
    else find()
  }
})
main.addEventListener('pointerover', (e) => {
  const btn = e.target.closest('[data-action="preview"]')
  if (btn && e.pointerType === 'mouse') preview(btn, true)
})
main.addEventListener('pointerout', (e) => {
  const row = e.target.closest('.project')
  const btn = row?.querySelector('button')
  if (
    btn &&
    btn.dataset.pinned !== 'yes' &&
    e.pointerType === 'mouse' &&
    !row.contains(e.relatedTarget)
  )
    preview(btn, false)
})
window.addEventListener('resize', chromeUI)
window.addEventListener('hashchange', navigate)
navigate()
fetch('https://api.github.com/repos/kirillsql1kaa11/my-skills', { referrerPolicy: 'no-referrer' })
  .then((r) => (r.ok ? r.json() : null))
  .then((info) => {
    if (!info) return
    $('#stars').textContent = ' · ★ ' + info.stargazers_count
    if (info.pushed_at) {
      lastPush = [updated, info.pushed_at.slice(0, 10)].sort().pop()
      chromeUI()
    }
  })
  .catch(() => {})
