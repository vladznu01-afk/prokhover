const dialog = document.querySelector('#author-support');
const form = dialog.querySelector('#support-amount');
const amount = form.querySelector('#support-usd');
const edit = dialog.querySelector('.support-edit');
const status = dialog.querySelector('[role=status]');
const mount = dialog.querySelector('#support-checkout');
const fallback = dialog.querySelector('.support-fallback');
let sdk;
let checkout;
let attempt = 0;
let timeout;

function loadWhop() {
  if (!sdk) {
    sdk = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.whop.com/elements/amber/elements.js';
      script.dataset.whopElements = '';
      script.onload = () => resolve(window.WhopElements);
      script.onerror = () => {
        sdk = undefined;
        reject(new Error('Whop unavailable'));
      };
      document.head.append(script);
    });
  }
  return sdk;
}

function reset() {
  attempt++;
  clearTimeout(timeout);
  checkout?.destroy();
  checkout = undefined;
  mount.replaceChildren();
  form.hidden = false;
  dialog.scrollTop = 0;
  edit.hidden = true;
  status.textContent = '';
  form.elements.adult.checked = false;
  fallback.hidden = true;
}

for (const link of document.querySelectorAll('[data-support]')) {
  if (!dialog.showModal) continue;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    dialog.showModal();
    event.preventDefault();
    amount.focus();
    amount.select();
  });
}

dialog.addEventListener('close', reset);
edit.addEventListener('click', () => {
  reset();
  amount.focus();
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity() || !form.elements.adult.checked) return;
  const quantity = amount.valueAsNumber;
  if (!Number.isSafeInteger(quantity) || quantity < 1 || form.hidden) return;
  const id = ++attempt;
  form.hidden = true;
  fallback.hidden = false;
  edit.hidden = false;
  edit.textContent = 'Change amount ($' + quantity + ' USD)';
  edit.focus();
  status.textContent = 'Loading secure checkout…';
  function failed() {
    if (attempt !== id) return;
    clearTimeout(timeout);
    status.textContent = 'Checkout could not load. Try again or use Whop Tips below.';
  }
  timeout = setTimeout(failed, 20000);
  try {
    const WhopElements = await loadWhop();
    if (attempt !== id) return;
    checkout = WhopElements({ skipPixel: true }).checkout.create({
      plan: dialog.dataset.plan,
      quantity,
      onComplete() {
        if (attempt !== id) return;
        edit.hidden = true;
        fallback.hidden = true;
      },
    });
    checkout.create('checkout', {
      onReady() {
        if (attempt !== id) return;
        clearTimeout(timeout);
        status.textContent = '';
      },
      onError: failed,
    }).mount(mount);
  } catch {
    failed();
  }
});
