import assert from 'node:assert/strict';

// Never send payment traffic from CI. The site check blocks external requests.
export async function verifySupport(page, origin) {
  let requested = false;
  page.on('request', request => {
    if (request.url().startsWith('https://cdn.whop.com/')) requested = true;
  });
  await page.goto(origin + '/article/mathematical-paradoxes');
  const link = page.locator('.article-support a');
  const fallback = await link.getAttribute('href');
  assert.match(fallback, /^https:\/\/whop\.com\/prokhover\/exp_/);
  assert.equal(await page.locator('.footer-support').getAttribute('href'), fallback);
  await link.click();
  const dialog = page.locator('#author-support');
  const amount = dialog.locator('input');
  await amount.fill('1.5');
  await dialog.getByText('Continue').click();
  assert.ok(await amount.evaluate(input => !input.validity.valid));
  assert.equal(requested, false);
  await amount.fill('7');
  await amount.press('Enter');
  await dialog.getByText(/Checkout could not load/).waitFor();
  assert.ok(requested);
  assert.equal(await dialog.locator('.support-fallback').getAttribute('href'), fallback);
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
  await dialog.getByText(/Change amount/).click();
  assert.equal(await amount.inputValue(), '7');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
}
