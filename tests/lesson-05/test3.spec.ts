import { test } from '@playwright/test';

test('Todo Page', async ({ page }) => {
    await test.step('Navigate to Todo page', async () => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator('//a[@href="03-xpath-todo-list.html"]').click();
    })

    await test.step('Add 100 todo', async () => {
        for (let i = 1; i <= 100; i++) {
            await page.locator('//input[@id="new-task"]').fill(`Todo ${i}`);
            await page.locator('//button[@id="add-task"]').click();
        }
    })

    await test.step('Add 100 todo', async () => {
        page.on('dialog', async dialog => dialog.accept());
        for (let i = 1; i <= 100; i++) {
            if (i % 2 !== 0) {
                await page.click(`//button[@id="todo-${i}-delete"]`);
            }
        }
    })
})
