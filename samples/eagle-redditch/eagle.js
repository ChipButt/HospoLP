const toggle = document.querySelector('#toggle');
const links = document.querySelector('#links');
const compact = matchMedia('(max-width: 900px)');
function menu(open) {
  links.hidden = compact.matches && !open;
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
menu(false);
compact.addEventListener('change', () => menu(false));
toggle.addEventListener('click', () => menu(links.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !links.hidden) {
    menu(false);
    toggle.focus();
  }
});
const today = document.querySelector('[data-today]');
if (today || document.querySelector('.times')) {
  const dayName = new Intl.DateTimeFormat('en-GB', {weekday:'long', timeZone:'Europe/London'});
  function updateHours() {
    const day = dayName.format(new Date());
    document.querySelectorAll('.times dt').forEach(dt => {
      dt.parentElement.classList.toggle('today', dt.textContent === day);
    });
    if (today && schedule) {
      const entry = Array.from(schedule.querySelectorAll('dt')).find(dt => dt.textContent === day);
      if (entry) today.textContent = day + ' · ' + entry.nextElementSibling.textContent;
    }
  }
  let schedule;
  if (today) {
    fetch('visit.html').then(response => response.text()).then(html => {
      schedule = new DOMParser().parseFromString(html,'text/html').querySelector('.times');
      updateHours();
    }).catch(() => { today.textContent = 'Opening hours'; });
  }
  updateHours();
  document.addEventListener('visibilitychange',updateHours);
  setInterval(updateHours,60000);
}
