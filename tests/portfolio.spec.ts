import { test, expect } from "@playwright/test";

test("LumBarong project links to its case study and GitHub repository", async ({ page }) => {
  await page.goto("/");
  const projectCard = page.locator("article").filter({
    has: page.getByRole("heading", { name: "LumBarong" }),
  });
  await expect(projectCard).toBeVisible();
  await expect(projectCard.getByText("Laravel 11")).toBeVisible();
  await projectCard.getByRole("link", { name: "Read case study" }).click();

  await expect(page).toHaveURL(/\/projects\/lumbarong$/);
  await expect(page.locator("h1")).toHaveText("LumBarong");
  await expect(page.getByRole("img", { name: /LumBarong logo/ })).toBeVisible();
  await expect(page.getByText("1 / 4", { exact: true })).toBeVisible();
  await expect(page.getByText("Home - Featured Filipiniana blouse")).toBeVisible();
  await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/ramsfromlu/Lumbarong",
  );
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByText("2 / 4", { exact: true })).toBeVisible();
  await expect(page.getByText("Product catalog")).toBeVisible();
});

test("homepage, navigation, theme, filter, project, resume, form, and 404", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Ramil Bonifacio");
  await expect(page.locator("body")).not.toHaveCSS("overflow-x", "scroll");

  if ((page.viewportSize()?.width ?? 1280) < 768) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
  }

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.locator("#projects").scrollIntoViewIfNeeded();
  const jeepProjectCard = page.locator("article").filter({
    has: page.getByRole("heading", { name: "Jeep PS Tracker" }),
  });
  const lumbarongProjectCard = page.locator("article").filter({
    has: page.getByRole("heading", { name: "LumBarong" }),
  });
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(page.getByRole("button", { name: "Web", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(lumbarongProjectCard).toBeVisible();
  await expect(jeepProjectCard).not.toBeVisible();
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(jeepProjectCard).toBeVisible();
  await expect(lumbarongProjectCard).not.toBeVisible();
  await page.getByRole("button", { name: "Full-stack", exact: true }).click();
  await expect(jeepProjectCard).toBeVisible();
  await expect(lumbarongProjectCard).toBeVisible();
  await page.getByRole("button", { name: "All", exact: true }).click();

  await page.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL(/\/projects\/jeep-ps-tracker/);
  await expect(page.locator("h1")).toContainText("Jeep PS Tracker");
  await expect(page.getByRole("img", { name: "Jeep PS Tracker logo" })).toBeVisible();
  await expect(page.getByText("1 / 8", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByText("2 / 8", { exact: true })).toBeVisible();
  await expect(page.getByText("Student 1 - Map")).toBeVisible();
  await page.getByRole("button", { name: /^Enlarge screenshot:/ }).click();
  const enlargedScreenshot = page.getByRole("dialog", { name: "Enlarged project screenshot" });
  await expect(enlargedScreenshot).toBeVisible();
  await enlargedScreenshot.getByRole("button", { name: "Next screenshot" }).click();
  await expect(enlargedScreenshot).toContainText("3 / 8");
  await enlargedScreenshot.getByRole("button", { name: "Close enlarged screenshot" }).click();
  await expect(enlargedScreenshot).not.toBeVisible();

  await page.goto("/BONIFACIO_CV.pdf");
  await expect(page).toHaveURL(/BONIFACIO_CV\.pdf/);

  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  const submitButton = page.getByRole("button", { name: "Send message" });
  await expect(page.locator("#contact-gotcha")).toHaveValue("");
  if (await submitButton.isDisabled()) {
    await expect(page.getByText("The contact form is not configured yet.")).toBeVisible();
  } else {
    await submitButton.click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Message must be at least 10 characters.")).toBeVisible();
  }
  const internshipOption = page.getByRole("radio", { name: "Internship" });
  await internshipOption.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Project" })).toBeChecked();

  await page.goto("/missing-page");
  await expect(page.locator("h1")).toContainText("This page drifted away");
});
