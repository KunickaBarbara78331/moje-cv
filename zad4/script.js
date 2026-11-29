function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const statusBox = document.querySelector('#status');

function showError(message, error) {
  if (error) {
    console.error(message, error);
  } else {
    console.error(message);
  }
  statusBox.textContent = message;
  statusBox.classList.add('error');
}

async function loadCv() {
  let response;
  try {
    response = await fetch('./cv.json');
  } catch (error) {
    showError('Nie udało się połączyć z serwerem. Uruchom stronę przez serwer HTTP, np. python3 -m http.server, zamiast otwierać plik bezpośrednio z dysku.', error);
    return;
  }

  if (!response.ok) {
    showError(`Nie udało się pobrać pliku cv.json (HTTP ${response.status}). Sprawdź, czy plik istnieje w folderze zadania.`);
    return;
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    showError('Plik cv.json zawiera błąd składni JSON, np. brakujący przecinek albo cudzysłów.', error);
    return;
  }

  try {
    renderCv(data);
  } catch (error) {
    showError('Dane w cv.json mają nieoczekiwaną strukturę, np. brakuje wymaganego pola.', error);
    return;
  }

  statusBox.hidden = true;
}

function renderCv(data) {
  document.title = `CV ${data.name}`;
  document.querySelector('#cv-name').textContent = data.name;
  document.querySelector('#cv-summary').textContent = data.summary;

  renderContact(data.contact);
  renderExperience(data.experience);
  renderEducation(data.education);
  renderSkills(data.skills, data.categories);
  renderLanguages(data.languages);

  document.querySelectorAll('main section').forEach((s) => { s.hidden = false; });
}

function renderContact(contact) {
  const list = document.querySelector('#contact-list');
  contact.forEach((item) => {
    const li = el('li', `${item.label}: `);
    if (item.url) {
      const a = el('a', item.text);
      a.href = item.url;
      li.append(a);
    } else {
      li.append(item.text);
    }
    list.append(li);
  });
}

function renderExperience(experience) {
  const container = document.querySelector('#experience-list');
  experience.forEach((job) => {
    const article = el('article');
    article.append(
      el('h3', `${job.position} - ${job.company}`),
      el('p', `${job.from} - ${job.to}`, 'muted'),
    );
    const ul = el('ul');
    job.tasks.forEach((task) => ul.append(el('li', task)));
    article.append(ul);
    container.append(article);
  });
}

function renderEducation(education) {
  const container = document.querySelector('#education-list');
  education.forEach((edu) => {
    const article = el('article');
    article.append(
      el('h3', `${edu.school} - ${edu.field}`),
      el('p', `${edu.from} - ${edu.to}, ${edu.level}`, 'muted'),
    );
    container.append(article);
  });
}

function renderLanguages(languages) {
  const list = document.querySelector('#languages-list');
  languages.forEach((lang) => list.append(el('li', lang)));
}

function renderSkills(skills, categories) {
  const list = document.querySelector('#skills-list');
  const filters = document.querySelector('#filters');
  const count = document.querySelector('#skills-count');

  skills.forEach((skill) => {
    const li = el('li', skill.name);
    li.dataset.category = skill.category;
    list.append(li);
  });

  const options = { all: 'Wszystkie', ...categories };
  Object.entries(options).forEach(([key, label]) => {
    const button = el('button', label, 'btn filter');
    button.type = 'button';
    button.dataset.filter = key;
    filters.append(button);
  });

  function applyFilter(category) {
    let shown = 0;
    list.querySelectorAll('li').forEach((li) => {
      const match = category === 'all' || li.dataset.category === category;
      li.hidden = !match;
      if (match) shown++;
    });
    filters.querySelectorAll('.filter').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === category);
    });
    count.textContent = `Wyświetlono ${shown} z ${skills.length} umiejętności.`;
  }

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter');
    if (button) applyFilter(button.dataset.filter);
  });

  applyFilter('all');
}

const themeButton = document.querySelector('#theme-toggle');
const themeIcon = themeButton.querySelector('.theme-icon');
const themeLabel = themeButton.querySelector('.theme-label');
themeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeIcon.textContent = isDark ? '\u2600\uFE0F' : '\u{1F319}';
  themeLabel.textContent = isDark ? 'Tryb jasny' : 'Tryb ciemny';
  themeButton.setAttribute('aria-pressed', String(isDark));
});

const experienceButton = document.querySelector('#toggle-experience');
const experienceList = document.querySelector('#experience-list');
experienceButton.addEventListener('click', () => {
  experienceList.hidden = !experienceList.hidden;
  const visible = !experienceList.hidden;
  experienceButton.textContent = visible ? 'Ukryj szczegóły' : 'Pokaż szczegóły';
  experienceButton.setAttribute('aria-expanded', String(visible));
});

loadCv();
