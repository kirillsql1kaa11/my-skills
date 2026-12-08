const navElement = document.querySelector('#nav');
const bodyElement = document.querySelector('#page-body');
const titleElement = document.querySelector('#page-title');
const crumbElement = document.querySelector('#crumb');

let pages = [];

const slugOf = (file) => file.replace(/\.md$/, '');

function setActive(file) {
  navElement.querySelectorAll('a').forEach((link) => {
    if (link.dataset.file === file) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function showError(message) {
  bodyElement.textContent = message;
}

async function loadPages() {
  const response = await fetch('content/nav.json');
  if (!response.ok) throw new Error('Не удалось прочитать оглавление');
  pages = await response.json();
  navElement.innerHTML = pages
    .map((page) => `<a href="#/${slugOf(page.file)}" data-file="${page.file}">${page.title}</a>`)
    .join('');
}

async function renderPage() {
  if (location.hash === '#content') return;
  const slug = decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'index';
  const page = pages.find((item) => slugOf(item.file) === slug) || pages[0];
  const response = await fetch(`content/${page.file}`);
  if (!response.ok) throw new Error(`Не удалось прочитать «${page.title}»`);
  bodyElement.innerHTML = marked.parse(await response.text());
  titleElement.textContent = page.title;
  crumbElement.textContent = slugOf(page.file);
  document.title = `${page.title} — Kirill / notes`;
  setActive(page.file);
}

window.addEventListener('hashchange', () => {
  renderPage().catch((error) => showError(error.message));
});

loadPages()
  .then(renderPage)
  .catch((error) => showError(error.message));
