import { test, expect, type Locator } from "@playwright/test";

async function getWorstCaseHeaderContrast(header: Locator) {
  return header.evaluate((element) => {
    const background = getComputedStyle(element).backgroundColor.match(/[\d.]+/g)?.map(Number);
    const brand = element.querySelector<HTMLAnchorElement>("nav > a");
    const text = brand && getComputedStyle(brand).color.match(/[\d.]+/g)?.map(Number);
    if (!background || background.length < 4 || !text || text.length < 3) return 0;

    const underlay = document.documentElement.classList.contains("dark") ? 255 : 0;
    const composite = background.slice(0, 3).map((channel) =>
      channel * background[3] + underlay * (1 - background[3]),
    );
    const linearChannel = (channel: number) => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    };
    const luminance = (channels: number[]) =>
      0.2126 * linearChannel(channels[0]) +
      0.7152 * linearChannel(channels[1]) +
      0.0722 * linearChannel(channels[2]);
    const textLuminance = luminance(text);
    const backgroundLuminance = luminance(composite);
    return (Math.max(textLuminance, backgroundLuminance) + 0.05) /
      (Math.min(textLuminance, backgroundLuminance) + 0.05);
  });
}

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
  if ((page.viewportSize()?.width ?? 1280) < 768) {
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(page.locator("#mobile-menu")).not.toBeVisible();
  }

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

test("sticky header stays visible and anchor targets clear it in both themes", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header.site-header");
  const isMobile = (page.viewportSize()?.width ?? 1280) < 768;

  for (const theme of ["light", "dark"]) {
    const currentTheme = await page.locator("html").getAttribute("class") ?? "";
    if (!currentTheme.includes(theme)) {
      if (isMobile) {
        await page.getByRole("button", { name: "Open menu" }).click();
      }
      await page.getByRole("button", { name: "Toggle color theme" }).click();
      if (isMobile) {
        await page.getByRole("button", { name: "Close menu" }).click();
      }
    }

    await expect(header).toHaveAttribute("data-scrolled", "false");
    const brandColor = await header.locator("nav > a").evaluate((link) => getComputedStyle(link).color);
    expect(brandColor).toBe(theme === "dark" ? "rgb(248, 250, 252)" : "rgb(23, 32, 51)");
    expect(await header.evaluate((element) => getComputedStyle(element).backgroundColor)).toContain("0.78");
    expect(await getWorstCaseHeaderContrast(header)).toBeGreaterThanOrEqual(4.5);

    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(header).toHaveAttribute("data-scrolled", "true");
    expect(await header.evaluate((element) => getComputedStyle(element).backgroundColor)).toContain("0.88");
    expect(await getWorstCaseHeaderContrast(header)).toBeGreaterThanOrEqual(4.5);
    const headerBox = await header.boundingBox();
    expect(headerBox?.y).toBe(0);
    expect(await header.evaluate((element) => getComputedStyle(element).transform)).toBe("none");

    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
    }
    await page.getByRole("link", { name: "About", exact: true }).click();
    await expect.poll(() =>
      page.locator("#about").evaluate((section) => section.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual((await header.boundingBox())?.height ?? 80);

    if (isMobile) {
      await expect(page.locator("#mobile-menu")).not.toBeVisible();
    }
    await page.evaluate(() => window.scrollTo(0, 0));
  }
});

test("mobile menu keeps its focus trap, backdrop, and scroll lock", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1280) >= 768);
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Open menu" });

  await menuButton.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await expect(menu.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("button", { name: "Toggle color theme" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link").first()).toBeFocused();

  await page.getByRole("button", { name: "Close navigation" }).click();
  await expect(menu).not.toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe("");
  await expect(menuButton).toBeFocused();

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(menu).not.toBeVisible();
  await expect(menuButton).toBeFocused();
});
