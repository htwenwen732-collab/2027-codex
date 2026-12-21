/* Keep decoration lightweight and all state changes available to the keyboard. */
const scene = document.querySelector('#scene');
const card = document.querySelector('#greeting-card');
const cardToggle = document.querySelector('#card-toggle');
const cardLabel = document.querySelector('#card-button-label');
const newYearToggle = document.querySelector('#new-year-toggle');
const announcement = document.querySelector('#announcement');
const snow = document.querySelector('#snow');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function makeSnow() {
  if (reducedMotion.matches) return;
  const count = window.innerWidth < 600 ? 22 : 38;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'flake';
    flake.textContent = i % 5 === 0 ? '✧' : '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${9 + Math.random() * 13}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.fontSize = `${5 + Math.random() * 7}px`;
    snow.append(flake);
  }
}

function showFireworks() {
  if (reducedMotion.matches) return;
  const colors = ['#ffe6a3', '#f7b5a4', '#c7cbff'];
  for (let i = 0; i < 5; i += 1) {
    window.setTimeout(() => {
      const burst = document.createElement('span');
      burst.className = 'firework';
      burst.setAttribute('aria-hidden', 'true');
      burst.style.setProperty('--x', `${12 + Math.random() * 76}vw`);
      burst.style.setProperty('--y', `${12 + Math.random() * 38}vh`);
      burst.style.setProperty('--spark', colors[i % colors.length]);
      document.body.append(burst);
      window.setTimeout(() => burst.remove(), 1500);
    }, i * 190);
  }
}

cardToggle.addEventListener('click', () => {
  const opening = card.hidden;
  card.hidden = !opening;
  cardToggle.setAttribute('aria-expanded', String(opening));
  cardLabel.textContent = opening ? 'Close Christmas Card' : 'Open Christmas Card';
  announcement.textContent = opening ? 'Christmas greeting opened.' : 'Christmas greeting closed.';
  if (opening && window.innerWidth < 700) card.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
});

newYearToggle.addEventListener('click', () => {
  const isNewYear = !scene.classList.contains('is-new-year');
  scene.classList.toggle('is-new-year', isNewYear);
  document.body.classList.toggle('is-new-year', isNewYear);
  newYearToggle.setAttribute('aria-pressed', String(isNewYear));
  document.querySelector('#hero-title').innerHTML = isNewYear ? 'Happy New Year<br><em>2027</em>' : 'Merry Christmas<br><em>2026</em>';
  announcement.textContent = isNewYear ? 'Happy New Year 2027 mode.' : 'Christmas 2026 mode.';
  if (isNewYear) showFireworks();
});

document.querySelector('#replay').addEventListener('click', () => {
  scene.classList.remove('replay');
  // Force a fresh animation cycle while keeping card and theme state intact.
  void scene.offsetWidth;
  scene.classList.add('replay');
  window.setTimeout(() => scene.classList.remove('replay'), 900);
  if (scene.classList.contains('is-new-year')) showFireworks();
  announcement.textContent = reducedMotion.matches ? 'Animation replayed with reduced motion.' : 'Winter animation replayed.';
});

makeSnow();
reducedMotion.addEventListener?.('change', () => {
  snow.replaceChildren();
  makeSnow();
});


