{
  const menu = document.querySelector('.site-header .category-menu');

  if (menu) {
    document.addEventListener('click', event => {
      if (menu.open && !event.composedPath().includes(menu)) {
        menu.open = false;
      }
    }, { capture: true });

    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }
}
