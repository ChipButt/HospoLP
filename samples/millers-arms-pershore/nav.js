const toggle = document.querySelector('#toggle');
const links = document.querySelector('#links');
const compact = matchMedia('(max-width: 900px)');
function setOpen(open) {
  toggle.hidden = !compact.matches;
  links.hidden = compact.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
setOpen(false);
compact.addEventListener('change', () => setOpen(false));
toggle.addEventListener('click', () => setOpen(links.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !links.hidden) {
    setOpen(false);
    toggle.focus();
  }
});
