const menu = document.querySelector('.reader-sections');
const toggle = menu.querySelector('summary');
const links = [...menu.querySelectorAll('a')];

function markSection() {
  const edge = menu.closest('nav').getBoundingClientRect().bottom + 32;
  const current = links.findLast(link =>
    document.getElementById(link.hash.slice(1))?.getBoundingClientRect().top <= edge
  ) ?? links[0];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

menu.addEventListener('toggle', () => {
  if (menu.open) {
    markSection();
    window.addEventListener('scroll', markSection, { passive: true });
  } else {
    window.removeEventListener('scroll', markSection);
  }
});

document.addEventListener('click', event => {
  if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) {
    menu.open = false;
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    toggle.focus();
  }
});

document.addEventListener('focusin', event => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
