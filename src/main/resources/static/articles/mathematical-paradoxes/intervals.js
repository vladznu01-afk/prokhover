(() => {
  const ru = document.documentElement.lang === 'ru';
  const local = text => ru ? text.replace('.', ',') : text;

  function steps(panel, max, render) {
    const buttons = panel.querySelector('.paradox-buttons');
    const [back, next] = buttons.querySelectorAll('button');
    let level = 0;
    function update(value) {
      level = value;
      back.disabled = level === 0;
      next.disabled = level === max;
      render(level, panel.querySelector('output'));
    }
    back.addEventListener('click', () => update(level - 1));
    next.addEventListener('click', () => update(level + 1));
    update(0);
    buttons.hidden = false;
  }

  const zoom = document.querySelector('[data-root-zoom]');
  if (zoom) {
    const ruler = zoom.querySelector('.paradox-ruler');
    const [left, right] = zoom.querySelectorAll('.paradox-ends span');
    steps(zoom, 7, (level, output) => {
      const scale = 10 ** level;
      const start = Math.floor(Math.SQRT2 * scale);
      const position = Math.SQRT2 * scale - start;
      const digit = Math.floor(position * 10);
      const format = (n, places) => local((n / 10 ** places).toFixed(places));
      left.textContent = format(start, level);
      right.textContent = format(start + 1, level);
      ruler.style.setProperty('--point', position * 100 + '%');
      ruler.style.setProperty('--left', digit * 10 + '%');
      const lower = start * 10 + digit;
      const width = format(1, level + 1);
      const bounds = format(lower, level + 1) + ' < √2 < ' + format(lower + 1, level + 1);
      output.textContent = bounds + (ru ? '. Ширина выделенного участка — ' : '. Highlighted width is ') + width + '.';
    });
  }

  const stairs = document.querySelector('[data-steps]');
  if (stairs) {
    const path = stairs.querySelector('[data-route]');
    steps(stairs, 6, (level, output) => {
      const count = 2 ** level;
      const side = 256 / count;
      path.setAttribute('d', 'M32 288' + ('h' + side + 'v-' + side).repeat(count));
      output.textContent = (ru ? 'Ступеней — ' : 'Steps · ') + count +
        (ru ? '. Длина пути — ' : '. Path length · ') + count + ' × (' + local(String(1 / count)) + ' + ' +
        local(String(1 / count)) + ') = 2.';
    });
  }
})();
