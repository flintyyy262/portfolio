const projectGrid = document.querySelector('.project-grid');
const projectTemplate = document.querySelector('#project-template');
const filter = document.querySelector('#tech-filter');

function fillText(element, value, fallback) {
  element.textContent = value || fallback;
  if (!value) element.classList.add('todo');
}

function createProjectCard(project) {
  const card = projectTemplate.content.firstElementChild.cloneNode(true);
  card.id = project.id;
  card.querySelector('.project-title').textContent = project.title;
  card.querySelector('.project-description').textContent = project.description;
  fillText(card.querySelector('.project-learning'), project.learned, 'TODO · Описать, чему научился.');
  fillText(card.querySelector('.project-contribution'), project.contribution, 'TODO · Описать свой вклад.');

  const media = card.querySelector('.project-media');
  if (project.image) {
    const image = document.createElement('img');
    image.src = project.image.src;
    image.alt = project.image.alt;
    image.loading = 'lazy';
    media.append(image);
  } else {
    const placeholder = document.createElement('p');
    placeholder.className = 'image-placeholder';
    placeholder.textContent = project.title + ' · TODO: скриншот';
    media.append(placeholder);
  }

  for (const technology of project.technologies) {
    const tag = document.createElement('li');
    tag.textContent = technology;
    card.querySelector('.project-tech').append(tag);
  }

  const links = card.querySelector('.project-links');
  for (const item of project.links) {
    const link = document.createElement('a');
    link.className = 'button project-link';
    link.textContent = item.label;
    link.href = item.href;
    if (/^https?:\/\//i.test(item.href)) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    links.append(link);
  }
  links.hidden = project.links.length === 0;

  if (project.run) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const steps = document.createElement('p');
    summary.textContent = 'Как запустить';
    steps.textContent = project.run;
    details.append(summary, steps);
    if (project.extraImage) {
      const image = document.createElement('img');
      image.className = 'project-extra-image';
      image.src = project.extraImage.src;
      image.alt = project.extraImage.alt;
      image.loading = 'lazy';
      details.append(image);
    }
    links.after(details);
  }

  return card;
}

function renderProjects() {
  const technology = filter.value;
  const visible = projects.filter(project => !technology || project.technologies.includes(technology));
  projectGrid.replaceChildren(...visible.map(createProjectCard));
  document.querySelector('.project-count').textContent = visible.length
    ? 'Показано ' + visible.length + ' из ' + projects.length
    : 'По этой технологии пока нет проектов.';
}

const technologies = [...new Set(projects.flatMap(project => project.technologies))];
for (const technology of technologies.sort((a, b) => a.localeCompare(b, 'ru'))) {
  filter.add(new Option(technology, technology));
}
filter.addEventListener('change', renderProjects);
document.querySelector('.filter').hidden = false;
renderProjects();

const themeButton = document.querySelector('.theme-button');
function updateThemeButton(theme) {
  const dark = theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.querySelector('.theme-label').textContent = dark ? 'Тёмная' : 'Светлая';
}
themeButton.hidden = false;
themeButton.addEventListener('click', () => updateThemeButton(portfolioTheme.toggle()));
portfolioTheme.onSystemChange(() => updateThemeButton(portfolioTheme.applyTheme()));
updateThemeButton(portfolioTheme.applyTheme());

// Моё изменение 1
// Кнопки переключают две панели сравнения, сохраняя фокус на выбранной кнопке.
function setupComparison() {
  const buttons = [...document.querySelectorAll('[data-version]')];

  function showVersion(active) {
    for (const button of buttons) {
      const selected = button === active;
      button.setAttribute('aria-pressed', String(selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  for (const button of buttons) button.addEventListener('click', () => showVersion(button));
  showVersion(buttons[0]);
  document.querySelector('.comparison-buttons').hidden = false;
}

// Моё изменение 2
// При прокрутке выделяем ссылку на раздел, который сейчас под шапкой.
function setupSectionNavigation() {
  const header = document.querySelector('.site-header');
  const links = [...header.querySelectorAll('.site-nav a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));

  function updateCurrentSection() {
    const boundary = header.offsetHeight + 24;
    let current = -1;
    for (const [index, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= boundary) current = index;
    }
    // Короткий последний раздел может не дойти до верхней границы экрана.
    if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
      current = sections.length - 1;
    }
    for (const [index, link] of links.entries()) {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  window.addEventListener('scroll', updateCurrentSection, { passive: true });
  window.addEventListener('resize', updateCurrentSection);
  updateCurrentSection();
}

// Моё изменение 3
// Кнопка появляется при прокрутке. После нажатия фокус возвращается к началу.
function setupBackToTop() {
  const button = document.querySelector('.back-to-top');
  const brand = document.querySelector('.brand');

  function updateVisibility() {
    button.hidden = window.scrollY < 520;
  }

  window.addEventListener('scroll', updateVisibility, { passive: true });
  button.addEventListener('click', () => {
    brand.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  updateVisibility();
}

setupComparison();
setupSectionNavigation();
setupBackToTop();

