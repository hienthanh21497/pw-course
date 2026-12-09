import { test } from '@playwright/test';

test('Input', async ({page}) => {
    await test.step('Navigate to Register Page', async () => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator('//a[@href="01-xpath-register-page.html"]').click();
    })

    await test.step('Input', async () => {
        await page.locator('//input[@id="username"]').fill("User name");
        await page.locator('//input[@id="email"]').fill("username@gmail.com");
        await page.locator('//input[@id="female"]').check();
        await page.locator('//input[@id="traveling"]').check();
        await page.locator('//select[@id="interests"]').selectOption("sports");
        await page.locator('//select[@id="country"]').selectOption("australia");
        await page.locator('//input[@id="dob"]').pressSequentially("21041997");
        await page.locator('//input[@id="profile"]').setInputFiles("tests/lesson-05/data-test/images.jpeg");
        await page.locator('//textarea[@id="bio"]').fill("testing 12356 324234 sfnds");
    })

    await test.step('Click', async () => {
        await page.locator('//button[@type="submit"]').click();
    })
})