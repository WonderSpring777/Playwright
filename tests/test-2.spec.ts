import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://platform.globaltradedept.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Logon to Global Trade Dept.' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('jclifton@exportdept.co.uk');
  await page.getByTestId('usernamePrimaryButton').click();
  await page.getByTestId('i0118').click();
  await page.getByTestId('i0118').fill('GTD?S1teTest');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByText('Don\'t show this again').click();
  await page.getByRole('button', { name: 'Yes' }).click();
});