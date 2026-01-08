import { test, expect } from '@playwright/test';

const LoginData = require("../testData/loginData.json");
const {EmailAddress,Password,Name,FirstName,LastName,Company,Address,Address2,State,City,
  ZipCode,MobileNo,Nameoncard,expiryDate,Month,Year,CardNo}=LoginData;

  
async function stepScreenshot(page, stepName) {
  await page.screenshot({
    path: `screenshots/${stepName}.png`,
    fullPage: true
  });
}

//Hooks
test.beforeEach(async ({ page }) => {
  await page.goto('https://automationexercise.com/', {
    timeout: 60000,
    waitUntil: 'domcontentloaded'
  });
});

test.afterEach(async ({ page }, testInfo) => {
  await page.screenshot({
    path: `screenshots/${testInfo.title}_${testInfo.status}.png`,
    fullPage: true
  });
});

//Test
test('verify Login Functionality', async ({ page }) => {

  /* ===== SCENARIO 1: SIGNUP ===== */
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill(Name);
  await page
    .locator('form')
    .filter({ hasText: 'Signup' })
    .getByPlaceholder('Email Address')
    .fill(EmailAddress);
  await page.getByRole('button', { name: 'Signup' }).click();

  //await page.getByRole('radio', { name: 'Mr.' }).check();
await page.getByText('Mr.').click();

  await page.locator('#password').fill(Password);

  await page.locator('#days').selectOption('1');
  await page.locator('#months').selectOption('8');
  await page.locator('#years').selectOption('1996');

  const Firstname=await page.getByRole('textbox', { name: 'First name *' });
  await expect(Firstname).toBeVisible();
  await Firstname.fill(FirstName);

  const Lastname=await page.getByRole('textbox', { name: 'Last name *' });
  await expect(Lastname).toBeVisible();
  await Lastname.fill(LastName);

  const company=await page.getByRole('textbox', { name: 'Company', exact: true });
  await expect(company).toBeVisible();
  await company.fill(Company);

  const address=await page.getByRole('textbox', { name: 'Address * (Street address, P.' });
await expect(address).toBeVisible();
await address.fill(Address);

  const address2=await page.getByRole('textbox', { name: 'Address 2' });
  await expect(address2).toBeVisible();
  await address2.fill(Address2);


  const state=await page.getByRole('textbox', { name: 'State *' });
  await expect(state).toBeVisible();
  await state.fill(State);


  const city=await page.getByRole('textbox', { name: 'City * Zipcode *' });
  await expect(city).toBeVisible();
  await city.fill(City);

  const code=await page.locator('#zipcode');
  await expect(code).toBeVisible();
  await code.fill(ZipCode);


  const mobileno=await page.getByRole('textbox', { name: 'Mobile Number *' });
  await expect(mobileno).toBeVisible();
  await mobileno.fill(MobileNo);


  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page).toHaveURL(/account_created/);

  await stepScreenshot(page, '01_signup_success');

  await page.locator('.btn.btn-primary').click();
  await page.getByRole('link', { name: ' Logout' }).click();

  /* ===== SCENARIO 2: LOGIN ===== */
  await page
    .locator('form')
    .filter({ hasText: 'Login' })
    .getByPlaceholder('Email Address')
    .fill(EmailAddress);
  await page.getByRole('textbox', { name: 'Password' }).fill(Password);
  await page.getByRole('button', { name: 'Login' }).click();

  await stepScreenshot(page, '02_login_success');

// verify home page visible after login
  const loggedInUser = page.locator('a[href="/logout"]');
  await expect(loggedInUser).toBeVisible();


  /* ===== SCENARIO 3: PRODUCT & CART ===== */
  await page.getByRole('link', { name: ' Products' }).click();
  await page.getByRole('textbox', { name: 'Search Product' }).fill('jeans');
  await page.getByRole('button', { name: '' }).click();

  await page.getByRole('link', { name: ' View Product' }).first().click();
  await page.getByRole('button', { name: ' Add to cart' }).click();
  await page.getByRole('link', { name: 'View Cart' }).click();

  await stepScreenshot(page, '03_product_added_to_cart');

  /* ===== SCENARIO 4: CHECKOUT & PAYMENT ===== */
  await page.getByText('Proceed To Checkout').click();
  await page.locator('textarea[name="message"]').fill('good');
  await page.locator('.btn.btn-default.check_out').click();

  await page.locator('input[name="name_on_card"]').fill(Nameoncard);
  await page.locator('input[name="card_number"]').fill(CardNo);
  await page.getByRole('textbox', { name: 'ex.' }).fill(expiryDate);
  await page.getByRole('textbox', { name: 'MM' }).fill(Month);
  await page.getByRole('textbox', { name: 'YYYY' }).fill(Year);
  await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();

// verify order placed successfully
  const placed = page.locator('div.col-sm-9.col-sm-offset-1 p');
  await expect(placed).toContainText(
    'Congratulations! Your order has been confirmed!'
  );

  await stepScreenshot(page, '04_order_placed_successfully');
    /* ===== SCENARIO 5:check cart empty after order placed ===== */

  page.locator('.btn.btn-primary').click();
  await page.getByRole('link', { name: 'Cart' }).click();

  const emptyCart = page.locator('.text-center');
  await expect(emptyCart).toHaveText('Cart is empty! Click here to buy products.');
  await stepScreenshot(page, '05_cart_empty_after_order_placed');

});