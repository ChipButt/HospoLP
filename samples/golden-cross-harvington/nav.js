const toggle = document.querySelector('header button');
const nav = document.querySelector('header nav');
const small = matchMedia('(max-width: 880px)');

function setMenu(open) {
  toggle.hidden = !small.matches;
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = small.matches && !open;
}

toggle.addEventListener('click', () => setMenu(nav.hidden));
small.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && small.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
setMenu(false);
