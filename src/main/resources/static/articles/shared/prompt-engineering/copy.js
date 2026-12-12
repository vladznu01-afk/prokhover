if (navigator.clipboard?.writeText) {
  const ru = document.documentElement.lang === 'ru';
  for (const code of document.querySelectorAll('.it-prose pre > code')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'prompt-copy';
    const label = ru ? 'Скопировать' : 'Copy';
    button.textContent = label;
    button.setAttribute('aria-live', 'polite');
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent.trimEnd());
        button.textContent = ru ? 'Скопировано' : 'Copied';
      } catch {
        window.getSelection()?.selectAllChildren(code);
        button.textContent = ru ? 'Скопируйте выделенный текст' : 'Copy the selected text';
      }
      timer = setTimeout(() => { button.textContent = label; }, 2500);
    });
    code.before(button);
  }
}
