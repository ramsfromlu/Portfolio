import { test, expect } from "@playwright/test";

test("homepage, navigation, theme, filter, project, resume, form, and 404", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Ramil Merida");
  await expect(page.locator("body")).not.toHaveCSS("overflow-x", "scroll");

  if ((page.viewportSize()?.width ?? 1280) < 768) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
  }

  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(page.getByRole("button", { name: "Web", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "All", exact: true }).click();

  await page.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL(/\/projects\/jeep-ps-tracker/);
  await expect(page.locator("h1")).toContainText("Jeep PS Tracker");

  await page.goto("/BONIFACIO_CV.pdf");
  await expect(page).toHaveURL(/BONIFACIO_CV\.pdf/);

  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("button", { name: "Send message" })).toBeVisible();

  await page.goto("/missing-page");
  await expect(page.locator("h1")).toContainText("This page drifted away");
});
