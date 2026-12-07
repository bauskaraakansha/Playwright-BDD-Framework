import { expect } from '@playwright/test';
import { Given, When, Then } from './fixtures';

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
});

When('I log in as {string} with password {string}', async ({ loginPage }, user: string, pass: string) => {
  await loginPage.login(user, pass);
});

When('I log in with the default user', async ({ loginPage }) => {
  const user = process.env.SHOP_USER;
  const password = process.env.SHOP_PASSWORD;

  if (!user || !password) {
    throw new Error('Set SHOP_USER and SHOP_PASSWORD in the environment or GitHub Actions secrets.');
  }

  await loginPage.login(user, password);
});

Then('I should see the greeting {string}', async ({ loginPage }, greeting: string) => {
  await expect(loginPage.accountLabel).toHaveText(greeting);
});

Then('I should see the login error {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.error).toHaveText(message);
});