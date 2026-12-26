const { test, expect } = require("@playwright/test");
test("Scenario 1", async ({ page }) => {
  const text = "Welcome to TestMu AI.";
  await page.goto("https://www.testmuai.com/selenium-playground/");
  await page.getByText("Simple Form Demo").click();
  await expect(page).toHaveURL(/simple-form-demo/);
  await page.getByPlaceholder("Please enter your Message").fill(text);
  await page.locator("#showInput").click();  
  await expect(page.locator("#message")).toHaveText(text);
  
  });

test("Scenario 2 - set the default value 15 slider to 95", async ({ page }) => {
  await page.goto("https://www.testmuai.com/selenium-playground/");
  await page.getByText("Drag & Drop Sliders").click();
  await expect(page).toHaveURL(/drag-drop-range-sliders-demo/);
  const slider = page
    .getByText("Default value 15", { exact: true })
    .locator("xpath=following::input[@type='range'][1]");
  const rangeValue = slider.locator("xpath=following-sibling::output[1]");

  await expect(rangeValue).toHaveText("15");
  await slider.focus();
  await slider.press("End");
  for (let i = 0; i < 5; i++) {
    await slider.press("ArrowLeft");
  }

  await expect(rangeValue).toHaveText("95");
});


test("Scenario 3 - submit the input form", async ({ page, browserName }) => {
  await page.goto("https://www.testmuai.com/selenium-playground/");
  await page.getByText("Input Form Submit").click();
  await expect(page).toHaveURL(/input-form-demo/);

  const name = page.locator("#name");
  await page.getByRole("button", { name: "Submit" }).click();
  const expectedValidationMessage =
    browserName === "webkit" ? "Fill out this field" : "Please fill out this field.";
  await expect
    .poll(() => name.evaluate((input) => input.validationMessage))
    .toBe(expectedValidationMessage);

  await name.fill("Test User");
  await page.locator("#inputEmail4").fill("test@example.com");
  await page.locator("#inputPassword4").fill("Secret123!");
  await page.locator("#company").fill("Example Inc");
  await page.locator("#websitename").fill("https://example.com");
  await page.locator('select[name="country"]').selectOption({ label: "United States" });
  await page.locator("#inputCity").fill("Seattle");
  await page.locator("#inputAddress1").fill("123 Test Street");
  await page.locator("#inputAddress2").fill("Suite 1");
  await page.locator("#inputState").fill("Washington");
  await page.locator("#inputZip").fill("98101");

  await page.getByRole("button", { name: "Submit" }).click();
  await expect(
    page.getByText("Thanks for contacting us, we will get back to you shortly.")
  ).toBeVisible();
});
