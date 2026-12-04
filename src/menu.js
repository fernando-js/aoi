const menu = document.querySelector('.menu-movel');
const botao = menu.querySelector('summary');

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a[href^="#"]')) {
    menu.open = false;
  }
});

menu.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menu.open) {
    menu.open = false;
    botao.focus();
  }
});
