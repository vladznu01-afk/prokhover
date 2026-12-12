(() => {
  const game = document.querySelector('.bridge-game');
  if (!game) return;

  const board = game.querySelector('.bridge-board');
  const status = game.querySelector('output');
  const closed = game.querySelector('input');
  const undo = game.querySelector('[data-undo]');
  const en = document.documentElement.lang === 'en';
  const route = [];
  const lands = new Map();
  const bridges = new Map();

  // Coordinates use the same 720 × 480 viewBox as bridges.svg.
  function marker(x, y, label, description) {
    const button = document.createElement('button');
    button.type = 'button';
    button.style.left = x / 720 * 100 + '%';
    button.style.top = y / 480 * 100 + '%';
    button.textContent = label;
    button.setAttribute('aria-label', description);
    board.append(button);
    return button;
  }

  for (const [land, x, y] of [['A', 320, 56], ['B', 150, 240], ['C', 320, 424], ['D', 570, 240]]) {
    const button = marker(x, y, land, en ? 'Start at ' + land : 'Начать с ' + land);
    button.dataset.land = land;
    button.onclick = () => {
      route.push({land});
      render();
    };
    lands.set(land, button);
  }

  const edges = [
    ['AB', 142, 86], ['AB', 290, 179], ['BC', 142, 394], ['BC', 290, 301],
    ['BD', 424, 240], ['AD', 445, 148], ['CD', 445, 332]
  ];
  edges.forEach(([ends, x, y], index) => {
    const number = index + 1;
    const label = (en ? 'Bridge ' : 'Мост ') + number + ', ' + ends[0] + ' — ' + ends[1];
    const button = marker(x, y, number, label);
    button.onclick = () => {
      const current = route.at(-1).land;
      route.push({land: ends.replace(current, ''), number});
      render();
    };
    bridges.set(number, {ends, button});
  });

  function render() {
    const current = route.at(-1)?.land;
    const total = closed.checked ? 6 : 7;
    let available = 0;
    for (const [land, button] of lands) {
      button.disabled = Boolean(current);
      button.classList.toggle('current', land === current);
    }
    for (const [number, {ends, button}] of bridges) {
      const used = route.some(step => step.number === number);
      const blocked = closed.checked && number === 5;
      button.disabled = blocked || used || !current || !ends.includes(current);
      button.classList.toggle('used', used);
      button.textContent = blocked ? '×' : used ? '✓' : number;
      if (!button.disabled) available++;
    }
    undo.disabled = !current;
    if (!current) {
      status.textContent = en ? 'Choose a starting letter, then a bridge number.' : 'Выберите букву для старта, затем номер моста.';
      return;
    }
    const count = route.length - 1;
    const trail = route.map(step => step.land).join(' → ');
    const result = count === total ? (en ? 'All crossed!' : 'Все мосты пройдены!')
      : available ? '' : (en ? 'Dead end. Undo a move.' : 'Тупик. Отмените ход.');
    status.textContent = trail + ' · ' + count + '/' + total + ' ' + result;
  }

  function reset() {
    route.length = 0;
    render();
  }

  undo.onclick = () => {
    route.pop();
    render();
  };
  game.querySelector('[data-reset]').onclick = reset;
  closed.onchange = reset;
  render();
  game.querySelector('.bridge-controls').hidden = false;
})();
