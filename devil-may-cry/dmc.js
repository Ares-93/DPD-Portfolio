const controls = document.querySelector('#order-controls');
const list = document.querySelector('#games');
const status = document.querySelector('#order-status');
const buttons = [...controls.querySelectorAll('button')];
controls.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    const order = button.dataset.order;
    const cards = [...list.children].sort((a, b) => Number(a.dataset[order]) - Number(b.dataset[order]));
    list.append(...cards);
    for (const control of buttons) control.setAttribute('aria-pressed', String(control === button));
    status.textContent = 'Showing the games in ' + button.textContent.toLowerCase() + '.';
  });
}

const searchForm = document.querySelector('#archive-search');
const searchField = document.querySelector('#archive-query');
const searchStatus = document.querySelector('#archive-status');
const sections = [...document.querySelectorAll('.dossier')];
const total = document.querySelectorAll('.record').length;
searchForm.hidden = false;
function filterArchive() {
  const words = searchField.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const section of sections) {
    let visible = 0;
    for (const entry of section.querySelectorAll('.record')) {
      entry.hidden = !words.every(word => entry.textContent.toLowerCase().includes(word));
      if (!entry.hidden) visible++;
    }
    section.querySelector('.dossier-empty').hidden = visible !== 0;
    count += visible;
  }
  searchStatus.textContent = words.length ? count + (count === 1 ? ' matching entry' : ' matching entries') : total + ' entries';
}
searchField.addEventListener('input', filterArchive);
searchForm.addEventListener('submit', event => event.preventDefault());
searchForm.addEventListener('reset', () => requestAnimationFrame(() => {filterArchive();searchField.focus();}));
filterArchive();

for (const button of document.querySelectorAll('.load-clip')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const clip = button.closest('[data-video]');
    const id = clip.dataset.video;
    if (!/^[\w-]{11}$/.test(id)) return;
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    player.title = clip.querySelector('h3').textContent;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    button.replaceWith(player);
    player.focus();
  }, {once:true});
}
