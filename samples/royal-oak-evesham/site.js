const toggle = document.querySelector('#menuToggle');
const menu = document.querySelector('#mainNav');

function navigation(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', open);
}
toggle.onclick = () => navigation(!menu.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    navigation(false);
    toggle.focus();
  }
});
for (const type of ['click','focusin']) {
  document.addEventListener(type, event => {
    if (!event.target.closest('.header')) navigation(false);
  });
}
matchMedia('(max-width:880px)').addEventListener('change', () => navigation(false));
window.addEventListener('pageshow', () => navigation(false));

const choices = document.querySelector('.choices');
if (choices) {
  const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/London'}).format(new Date());
  document.querySelectorAll('[data-until]').forEach(el => {
    if (today > el.dataset.until) el.remove();
  });
  const sheets = [...document.querySelectorAll('.sheet')];
  function selectMenu(hash) {
    const active = sheets.find(el => '#' + el.id === hash) || sheets[0];
    sheets.forEach(el => el.hidden = el !== active);
    choices.querySelectorAll('a').forEach(a => {
      if (a.hash === '#' + active.id) a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    });
  }
  choices.onclick = event => {
    if (event.target.hash && !event.ctrlKey && !event.metaKey) selectMenu(event.target.hash);
  };
  selectMenu(location.hash);
  window.addEventListener('hashchange', () => {
    if (location.hash === '' || sheets.some(el => '#' + el.id === location.hash)) {
      selectMenu(location.hash);
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  });
}

const dialog = document.querySelector('dialog');
if (dialog && dialog.showModal) {
  const photos = [...document.querySelectorAll('.grid-gallery a')];
  let current;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const img = photos[current].querySelector('img');
    dialog.querySelector('img').src = img.src;
    dialog.querySelector('img').alt = photos[current].querySelector('figcaption').textContent;
    dialog.querySelector('span').textContent = photos[current].querySelector('figcaption').textContent;
  }
  photos.forEach((a, i) => a.onclick = event => {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    show(i);
    dialog.showModal();
  });
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.querySelector('.prev').onclick = () => show(current - 1);
  dialog.querySelector('.next').onclick = () => show(current + 1);
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  };
}
