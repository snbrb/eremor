import  { test, expect } from '@playwright/test'

test.describe('Registration', async () =>  {
    test("should display registration form", async ({ page }) => {

        await page.goto("/");

        await expect(
            page.getByText("User Registration Form")
        ).toBeVisible();

        await expect(
            page.getByRole("button", { name: /submit/i })
        ).toBeVisible();

    });

    test("should fill registration form", async ({ page }) => {
        await page.goto("/");

        await page.getByLabel("Your Full Name").fill("Sarah");

        await page.getByLabel("Your Email").fill("test@example.com");

        await page.getByLabel("Password", {
            exact: true
        }).fill("Password123");

        await page.locator('label[for="terms"][data-checked]').click();


        await page.getByText('I agree the').click();


        await expect(
            page.getByLabel("Your Full Name")
        ).toHaveValue("Sarah");
        
    });
})