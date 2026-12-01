import { test } from '@playwright/test';

test('Add to cart', async ({page}) => {
    await test.step('Navigate to Product page', async () => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator('//a[@href="02-xpath-product-page.html"]').click();
    })

    await test.step('Add Product 1', async () => {
        await page.locator('//button[@data-product-id="1"]').dblclick();
    })

    await test.step('Add Product 2', async () => {
        await page.locator('//button[@data-product-id="2"]').click({clickCount: 3});
    })

    await test.step('Add Product 3', async () => {
        await page.locator('//button[@data-product-id="3"]').click();
    })

})

