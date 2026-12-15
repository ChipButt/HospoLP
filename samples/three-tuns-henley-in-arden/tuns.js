document.documentElement.classList.add('js');
const toggle = document.querySelector('#toggle');
const links = document.querySelector('#links');
function navigation(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.onclick = () => navigation(!links.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    navigation(false);
    toggle.focus();
  }
});
for (const type of ['click', 'focusin']) {
  document.addEventListener(type, event => {
    if (!event.target.closest('header')) navigation(false);
  });
}
window.addEventListener('pageshow', () => navigation(false));
matchMedia('(max-width:880px)').addEventListener('change', () => navigation(false));

const viewer = document.querySelector('dialog');
if (viewer?.showModal) {
  const photos = Array.from(document.querySelectorAll('.gallery a'));
  const [close, prev, next] = viewer.querySelectorAll('button');
  const image = viewer.querySelector('img');
  let current;
  function show(n) {
    current = (n + photos.length) % photos.length;
    const item = photos[current];
    image.src = item.href;
    image.alt = item.querySelector('img').alt;
    viewer.querySelector('span').textContent = item.textContent;
  }
  photos.forEach((item, i) => item.onclick = event => {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  });
  close.onclick = () => viewer.close();
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') prev.click();
    if (event.key === 'ArrowRight') next.click();
  };
}
