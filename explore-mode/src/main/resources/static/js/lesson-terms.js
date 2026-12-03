let active;
let pinned = false;
let closeTimer;

function closeTerm() {
  clearTimeout(closeTimer);
  if (!active) return;
  active.button.setAttribute('aria-expanded', 'false');
  active.definition.hidden = true;
  active = undefined;
  pinned = false;
}

function positionDefinition() {
  if (!active) return;
  const { term, definition } = active;
  const anchor = term.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;
  if (anchor.bottom < 0 || anchor.top > height) {
    closeTerm();
    return;
  }
  const margin = 10;
  const { width: panelWidth, height: panelHeight } = definition.getBoundingClientRect();
  const center = anchor.left + anchor.width / 2;
  const top = anchor.top - panelHeight - margin;
  const left = Math.max(margin, Math.min(center - panelWidth / 2, width - panelWidth - margin));
  definition.style.left = `${left}px`;
  definition.style.top = `${top >= margin ? top : Math.max(margin, Math.min(anchor.bottom + margin, height - panelHeight - margin))}px`;
}

function showTerm(item) {
  if (active !== item) {
    closeTerm();
    active = item;
    item.definition.hidden = false;
    item.button.setAttribute('aria-expanded', 'true');
  }
  clearTimeout(closeTimer);
  positionDefinition();
}

const terms = [...document.querySelectorAll('.lesson-term')];
terms.forEach((term, index) => {
  const button = term.querySelector('.lesson-term-trigger');
  const definition = term.querySelector('.lesson-term-definition');
  const item = { term, button, definition };
  definition.id = `lesson-term-definition-${index + 1}`;
  definition.setAttribute('role', 'tooltip');
  button.setAttribute('aria-controls', definition.id);
  button.setAttribute('aria-describedby', definition.id);
  button.hidden = false;

  term.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && (!pinned || active === item)) showTerm(item);
  });
  term.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && active === item && !pinned && document.activeElement !== button) {
      closeTimer = setTimeout(closeTerm, 160);
    }
  });
  button.addEventListener('focus', () => showTerm(item));
  button.addEventListener('blur', () => {
    if (active === item) closeTerm();
  });
  button.addEventListener('click', () => {
    if (active === item && pinned) {
      closeTerm();
    } else {
      showTerm(item);
      pinned = true;
    }
  });
});

if (terms.length) {
  document.addEventListener('pointerdown', (event) => {
    if (active && !active.term.contains(event.target)) closeTerm();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && active) {
      event.preventDefault();
      closeTerm();
    }
  });
  window.addEventListener('scroll', positionDefinition, { passive: true });
  window.addEventListener('resize', positionDefinition);
}
