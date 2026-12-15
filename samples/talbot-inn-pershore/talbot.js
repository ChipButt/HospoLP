const menu = document.querySelector('#toggle');
const nav = document.querySelector('#nav');
const small = matchMedia('(max-width: 900px)');
function displayMenu(expanded) {
  menu.hidden = !small.matches;
  nav.hidden = small.matches && !expanded;
  menu.setAttribute('aria-expanded', String(expanded));
  menu.textContent = expanded ? 'Close' : 'Menu';
}
displayMenu(false);
small.addEventListener('change', () => displayMenu(false));
menu.addEventListener('click', () => displayMenu(nav.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && small.matches && !nav.hidden) {
    displayMenu(false);
    menu.focus();
  }
});
const filters = document.querySelector('#filters');
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const option of filters.children) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const ale of document.querySelectorAll('.list article')) {
      ale.hidden = button.dataset.show !== 'all' && ale.id !== button.dataset.show;
    }
  });
}
