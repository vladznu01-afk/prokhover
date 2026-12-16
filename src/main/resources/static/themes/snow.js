(() => {
  const key = 'prokhover.snow';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 650px)');
  const english = document.documentElement.lang === 'en';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'winter-toggle';
  const snow = document.createElement('div');
  snow.className = 'winter-snow';
  snow.setAttribute('aria-hidden', 'true');
  document.body.append(toggle, snow);

  let enabled = true;
  function refresh() {
    try {
      enabled = localStorage.getItem(key) !== 'off';
    } catch { /* Storage is optional in private browsing. */ }
    render();
  }

  function render() {
    toggle.textContent = english
      ? (enabled ? 'Stop snow' : 'Start snow')
      : (enabled ? 'Выключить снег' : 'Включить снег');
    snow.replaceChildren();
    if (!enabled || reduced.matches) return;

    // Stable positions and a shared clock keep the snowfall in phase across documents.
    const now = Date.now();
    for (let i = 0; i < (compact.matches ? 22 : 64); i++) {
      const flake = document.createElement('i');
      const x = (i * 61.803 + 3) % 100;
      const duration = 12000 + (i * 1777) % 15000;
      flake.textContent = i % 3 ? '•' : '❄';
      flake.style.left = x + '%';
      flake.style.fontSize = (12 + i * 5 % 14) + 'px';
      flake.style.opacity = x < 14 || x > 86 ? '0.55' : '0.23';
      snow.append(flake);
      const fall = flake.animate([
        { transform: 'translate(-12px, -32px) rotate(0deg)' },
        { transform: 'translate(16px, 50vh) rotate(90deg)' },
        { transform: 'translate(-12px, 100vh) rotate(180deg)' }
      ], { duration, iterations: Infinity });
      fall.currentTime = (now + i * 3571) % duration;
    }
  }

  toggle.addEventListener('click', () => {
    enabled = !enabled;
    try {
      localStorage.setItem(key, enabled ? 'on' : 'off');
    } catch { /* Keep the control working for this page. */ }
    render();
  });
  compact.addEventListener('change', render);
  reduced.addEventListener('change', render);
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  refresh();
})();
