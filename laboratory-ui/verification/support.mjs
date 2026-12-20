import assert from 'node:assert/strict';

// Never send payment traffic from CI. The site check blocks external requests.
export async function verifySupport(page, origin) {
  let requested = false;
  page.on('request', request => {
    if (request.url().startsWith('https://cdn.whop.com/')) requested = true;
  });
  await page.goto(origin + '/article/mathematical-paradoxes');
  const link = page.locator('.article-support a');
  assert.equal(await link.getAttribute('href'), '/terms#payments');
  assert.equal(await page.locator('.footer-support').getAttribute('href'), '/terms#payments');
  assert.match(await link.innerText(), /Support Prokhover/);
  await link.click();
  const dialog = page.locator('#author-support');
  const amount = dialog.locator('#support-usd');
  const adult = dialog.locator('[name=adult]');
  const fallback = dialog.locator('.support-fallback');
  await dialog.getByText('Continue').click();
  assert.equal(requested, false);
  assert.ok(await fallback.isHidden());
  assert.ok(await adult.evaluate(input => input.validity.valueMissing));
  await adult.check();
  await amount.fill('1.5');
  await dialog.getByText('Continue').click();
  assert.ok(await amount.evaluate(input => !input.validity.valid));
  assert.equal(requested, false);
  await amount.fill('7');
  await amount.press('Enter');
  await dialog.getByText(/Checkout could not load/).waitFor();
  assert.ok(requested);
  assert.ok(await fallback.isVisible());
  assert.match(await fallback.getAttribute('href'), /^https:\/\/whop\.com\/prokhover\/exp_/);
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
  await dialog.getByText(/Change amount/).click();
  assert.equal(await amount.inputValue(), '7');
  assert.equal(await adult.isChecked(), false);
  assert.ok(await fallback.isHidden());
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
}
