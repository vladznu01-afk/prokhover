const wheel = document.querySelector('.life-wheel');

if (wheel) {
  const form = wheel.querySelector('.life-wheel-form');
  const fields = [...form.querySelectorAll('input[type="number"]')];
  const names = [...form.querySelectorAll('.life-wheel-name')].map((name) => name.textContent.trim());
  const chart = wheel.querySelector('canvas');
  const empty = wheel.querySelector('.life-wheel-empty');
  const result = wheel.querySelector('.life-wheel-result');
  const totalScore = result.querySelector('.life-wheel-total strong');
  const assessment = result.querySelector('.life-wheel-assessment');
  const focus = result.querySelector('.life-wheel-focus');
  const choice = wheel.querySelector('.life-wheel-choice');
  const select = choice.querySelector('select');
  const advice = wheel.querySelector('.life-wheel-advice p');
  const context = chart.getContext('2d');
  const colors = ['#437961', '#477e8c', '#a16e51', '#687da0', '#a28a44', '#865f8d', '#a56873', '#547e69'];
  const size = 360;
  const center = size / 2;
  const radius = 138;
  const sector = 2 * Math.PI / fields.length;
  const firstBoundary = -Math.PI / 2 - sector / 2;
  let submitted = false;

  if (context) context.scale(chart.width / size, chart.height / size);

  function circle(x, y, r) {
    context.beginPath();
    context.arc(x, y, r, 0, Math.PI * 2);
  }

  function draw(scores) {
    if (!context) return;
    context.clearRect(0, 0, size, size);

    circle(center, center, radius);
    context.fillStyle = '#f6f9f6';
    context.fill();

    for (const [index, score] of scores.entries()) {
      const start = firstBoundary + index * sector;
      context.beginPath();
      context.moveTo(center, center);
      context.arc(center, center, radius * score / 10, start, start + sector);
      context.closePath();
      context.fillStyle = colors[index] + 'b8';
      context.fill();
    }

    for (let mark = 1; mark <= 10; mark++) {
      circle(center, center, radius * mark / 10);
      context.strokeStyle = mark === 10 ? '#82988b' : '#3556492b';
      context.lineWidth = mark === 10 ? 1.4 : 1;
      context.stroke();
    }

    context.lineWidth = 1;
    context.strokeStyle = '#4c675b61';
    for (let index = 0; index < fields.length; index++) {
      const boundary = firstBoundary + index * sector;
      context.beginPath();
      context.moveTo(center, center);
      context.lineTo(center + Math.cos(boundary) * radius, center + Math.sin(boundary) * radius);
      context.stroke();
    }

    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = '650 14px system-ui, sans-serif';
    for (const [index, color] of colors.entries()) {
      const angle = firstBoundary + (index + 0.5) * sector;
      const x = center + Math.cos(angle) * (radius + 21);
      const y = center + Math.sin(angle) * (radius + 21);
      circle(x, y, 11);
      context.fillStyle = color;
      context.fill();
      context.fillStyle = '#fff';
      context.fillText(String(index + 1), x, y);
    }
  }

  function showAdvice(index) {
    advice.textContent = index === null ? '' : fields[index].dataset.advice;
    advice.hidden = index === null;
    if (index !== null) advice.style.setProperty('--wheel-advice-accent', colors[index]);
  }

  function showFocus(indices, score) {
    focus.hidden = indices.length !== 1;
    choice.hidden = indices.length < 2;
    if (indices.length === 1) {
      focus.textContent = `${names[indices[0]]} · ${score}/10`;
    }

    const previousChoice = select.value;
    select.replaceChildren(
      new Option(select.dataset.placeholder, ''),
      ...indices.map((index) => new Option(`${names[index]} · ${score}/10`, index))
    );
    if (!choice.hidden && indices.some((index) => String(index) === previousChoice)) {
      select.value = previousChoice;
    }
    showAdvice(choice.hidden ? indices[0] ?? null : selectedArea());
  }

  function selectedArea() {
    return select.value === '' ? null : Number(select.value);
  }

  function clearResult() {
    draw([]);
    chart.setAttribute('aria-label', wheel.dataset.chartLabel);
    result.hidden = true;
    empty.hidden = false;
    showFocus([]);
  }

  function updateResult() {
    if (fields.some((field) => !field.validity.valid)) {
      clearResult();
      return;
    }
    const scores = fields.map((field) => field.valueAsNumber);
    draw(scores);
    chart.setAttribute('aria-label', wheel.dataset.chartLabel + '. '
      + names.map((name, index) => name + ' ' + scores[index] + '/10').join(', '));

    const total = scores.reduce((sum, score) => sum + score, 0);
    const minimum = Math.min(...scores);
    const spread = Math.max(...scores) - minimum;
    const lowScores = scores.filter((score) => score <= 4).length;
    // Use the overall average first, then check whether it hides an uneven set of scores.
    let profile = 'middle';
    if (total <= 4 * scores.length || lowScores > scores.length / 2) {
      profile = 'low';
    } else if (total >= 7 * scores.length) {
      profile = minimum <= 5 || spread >= 3 ? 'targeted' : 'steady';
    }

    const lowest = scores.map((_, index) => index).filter((index) => scores[index] === minimum);
    totalScore.textContent = `${total}/${scores.length * 10}`;
    assessment.replaceChildren(wheel.querySelector(`[data-assessment="${profile}"]`).content.cloneNode(true));
    empty.hidden = true;
    result.hidden = false;
    showFocus(profile === 'steady' ? [] : lowest, minimum);
  }

  for (const [index, field] of fields.entries()) {
    field.closest('.life-wheel-field').style.setProperty('--wheel-accent', colors[index]);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;
    updateResult();
  });
  form.addEventListener('input', () => {
    if (submitted) updateResult();
  });
  form.addEventListener('reset', () => {
    submitted = false;
    clearResult();
  });
  select.addEventListener('change', () => showAdvice(selectedArea()));

  clearResult();
}
