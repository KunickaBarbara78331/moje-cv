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

const filterButtons = document.querySelectorAll('.filter');
const skills = document.querySelectorAll('.skills li');
const skillsCount = document.querySelector('#skills-count');

function applyFilter(category) {
  let shown = 0;
  skills.forEach((skill) => {
    const match = category === 'all' || skill.dataset.category === category;
    skill.hidden = !match;
    if (match) shown++;
  });
  skillsCount.textContent = `Wyświetlono ${shown} z ${skills.length} umiejętności.`;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    applyFilter(button.dataset.filter);
  });
});

applyFilter('all');
