if (navigator.clipboard?.writeText) {
  for (const code of document.querySelectorAll('.it-prose pre > code')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'prompt-copy';
    const label = 'Copy';
    button.textContent = label;
    button.setAttribute('aria-live', 'polite');
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent.trimEnd());
        button.textContent = 'Copied';
      } catch {
        window.getSelection()?.selectAllChildren(code);
        button.textContent = 'Copy the selected text';
      }
      timer = setTimeout(() => { button.textContent = label; }, 2500);
    });
    code.before(button);
  }
}
