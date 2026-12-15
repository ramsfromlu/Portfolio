import { test, expect } from "@playwright/test";

test("LumBarong project links to its case study and GitHub repository", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const projectCard = page.locator("article").filter({
    has: page.getByRole("heading", { name: "LumBarong" }),
  });
  await expect(projectCard).toBeVisible();
  await expect(projectCard.getByText("Laravel 11")).toBeVisible();
  await projectCard.getByRole("link", { name: "Read case study" }).click();

  await expect(page).toHaveURL(/\/projects\/lumbarong$/);
  await expect(page.getByRole("heading", { name: "LumBarong", exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: /LumBarong logo/ })).toBeVisible();
  await expect(page.getByText("1 / 4", { exact: true })).toBeVisible();
  await expect(page.getByText("Home - Featured Filipiniana blouse", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/ramsfromlu/Lumbarong",
  );
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByText("2 / 4", { exact: true })).toBeVisible();
  await expect(page.getByText("Product catalog", { exact: true })).toBeVisible();
});

test("homepage, navigation, theme, filter, project, resume, form, and 404", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("h1")).toContainText("Ramil Bonifacio");
  await expect(page.locator("body")).not.toHaveCSS("overflow-x", "scroll");

  if ((page.viewportSize()?.width ?? 1280) < 768) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
  }

  const initialThemeClass = await page.locator("html").getAttribute("class") ?? "";
  const startsDark = /\bdark\b/.test(initialThemeClass);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(startsDark ? /\blight\b/ : /\bdark\b/);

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

  await page.getByRole("link", { name: "Read case study" }).first().click();
  await expect(page).toHaveURL(/\/projects\/jeep-ps-tracker/);
  await expect(page.getByRole("heading", { name: "Jeep PS Tracker", exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Jeep PS Tracker logo" })).toBeVisible();
  await expect(page.getByText("1 / 8", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByText("2 / 8", { exact: true })).toBeVisible();
  await expect(page.getByText("Student 1 - Map", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /^Enlarge screenshot:/ }).click();
  const enlargedScreenshot = page.getByRole("dialog", { name: "Enlarged project screenshot" });
  await expect(enlargedScreenshot).toBeVisible();
  await enlargedScreenshot.getByRole("button", { name: "Next screenshot" }).click();
  await expect(enlargedScreenshot).toContainText("3 / 8");
  await enlargedScreenshot.getByRole("button", { name: "Close enlarged screenshot" }).click();
  await expect(enlargedScreenshot).not.toBeVisible();

  const resumeResponse = await page.request.get("/BONIFACIO_CV.pdf");
  expect(resumeResponse.ok()).toBe(true);
  expect(resumeResponse.headers()["content-type"]).toContain("application/pdf");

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

test("responsive layouts avoid horizontal overflow and carousel controls meet touch target size", async ({ page }) => {
  for (const width of [280, 320, 360, 768]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await expect.poll(() =>
      page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
    ).toBe(true);
  }

  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto("/projects/jeep-ps-tracker");
  const picker = page.getByRole("button", { name: /^Show screenshot/ }).first();
  const bounds = await picker.boundingBox();
  expect(bounds?.width).toBeGreaterThanOrEqual(44);
  expect(bounds?.height).toBeGreaterThanOrEqual(44);
});

test("reduced motion disables decorative project image transforms", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const projectCard = page.locator("#projects article").first();
  await projectCard.hover();
  const transform = await projectCard.locator(".motion-image-zoom").evaluate((image) =>
    getComputedStyle(image).transform,
  );
  expect(transform).toBe("none");

  const staggerItem = page.locator(".stagger-container > .stagger-item").first();
  await expect(staggerItem).toBeVisible();
  const staggerTransform = await staggerItem.evaluate((item) => getComputedStyle(item).transform);
  expect(staggerTransform).toBe("none");
});
