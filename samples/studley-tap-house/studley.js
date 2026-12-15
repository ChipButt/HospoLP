document.documentElement.classList.add('js');
const toggle = document.querySelector('#toggle');
const nav = document.querySelector('#links');
function menu(open) {
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
for (const event of ['click','focusin']) {
  document.addEventListener(event,e => {
    if (!e.target.closest('header')) menu(false);
  });
}
window.addEventListener('pageshow',() => menu(false));
matchMedia('(max-width:900px)').addEventListener('change',() => menu(false));

const board = document.querySelector('.board');
if (board) {
  const pins = [...board.querySelectorAll('.pins button')];
  const notes = [...board.querySelectorAll('article')];
  const [prev,all,next] = board.querySelectorAll('.controls button');
  let index = 2;
  function display(n, expanded = false) {
    index = (n + notes.length) % notes.length;
    pins.forEach((pin,i) => {
      pin.setAttribute('aria-pressed',String(!expanded && index === i));
      notes[i].hidden = !expanded && index !== i;
    });
    all.textContent = expanded ? 'Show one' : 'Show all five';
    all.setAttribute('aria-expanded', String(expanded));
    board.classList.toggle('expanded',expanded);
  }
  pins.forEach((pin,i) => pin.onclick = () => display(i));
  prev.onclick = () => display(index - 1);
  next.onclick = () => display(index + 1);
  all.onclick = () => display(index,all.getAttribute('aria-expanded') !== 'true');
  display(index);
}
