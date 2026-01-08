// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

Q//2. Verify Login Functionality
test('User can login with valid credentials', async ({ page }) => {
  await page.goto('https://automationexercise.com/login');

  await page.getByRole('textbox', { name: 'Email Address' })
    .fill('test@gmail.com');

  await page.getByRole('textbox', { name: 'Password' })
    .fill('1234');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Logged in as')).toBeVisible();
});

// handle alert
test('Handle alert', async ({ page }) => {
  page.on('dialog', dialog => dialog.accept());

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  await page.getByText('Click for JS Alert').click();
});


//Q4. Handle iframe
test('Handle iframe', async ({ page }) => {
  await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml_iframe');

  const frame = page.frameLocator('#iframeResult');
  await expect(frame.locator('iframe')).toBeVisible();
});


//Q4. Handle iframe
test('Handle iframe', async ({ page }) => {
  await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml_iframe');

  const frame = page.frameLocator('#iframeResult');
  await expect(frame.locator('iframe')).toBeVisible();
});

//Handling Multiple Tabs / Windows

Use context.waitForEvent()

const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('a[target="_blank"]')
]);