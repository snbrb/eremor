import  { test, expect } from '@playwright/test'
import {beforeAll} from "vitest";




test.describe('Registration', async () =>  {

    test.beforeEach( async ({page}) => {
        await page.goto("/");
    });


    test("should display registration form",  ({ page }) => {



         expect(
            page.getByText("User Registration Form")
        ).toBeVisible();

         expect(
            page.getByRole("button", { name: /submit/i })
        ).toBeVisible();

    });

    test("should fill registration form",  async ({ page }) => {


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

    test("should accept terms", async ({ page }) => {
        const checkbox = page.locator("#terms");

        const label = page.locator(
            'label[for="terms"][data-checked]'
        );

        console.log("Before:", await checkbox.isChecked());

        await label.click();

        console.log("After:", await checkbox.isChecked());
        console.log(await label.getAttribute("data-checked"));

        await expect(checkbox).toBeChecked();
    });

    test("should reject empty form", async ({ page }) => {
        await page.getByRole("button", {
            name: /submit/i
        }).click();

        await expect(
            page.getByText("Full name is required")
        ).toBeVisible();

        await expect(
            page.getByText("Email is required")
        ).toBeVisible();
    });

    test("validate email address", async ({ page }) => {

        await page.getByLabel("Your Full Name").fill("Sarah");

        await page.getByLabel("Your Email").fill("testexample.com");

        await page.getByLabel("Password", {
            exact: true
        }).fill("Password123");

        const checkbox = page.locator("#terms");

        const label = page.locator(
            'label[for="terms"][data-checked]'
        );

        console.log("Before:", await checkbox.isChecked());

        await label.click();

        const submitButton =  page.getByRole("button", { name: /submit/i })
        await submitButton.click();
        await expect(
            page.getByText("Invalid email")
        ).toBeVisible();


    });
})