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
