import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("home page", () => {
  test("renders hero, sections and contact", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Growth that");
    await expect(page.locator("#services .card")).toHaveCount(4);
    await expect(page.locator(".pills li")).toHaveCount(8);
    await expect(page.locator(".faq-list .qa")).toHaveCount(4);
    await expect(page.locator(".proof-card")).toHaveCount(4);
    await expect(page.locator("#contact .btn-cream")).toHaveAttribute("href", /mailto:basia@justbasiadigital\.com/);
  });

  test("header nav links resolve", async ({ page }) => {
    await page.goto("/");
    const menuBtn = page.locator(".menu-btn");
    if (await menuBtn.isVisible()) await menuBtn.click();
    const nav = page.locator("#nav");
    await expect(nav.getByRole("link", { name: "Approach" })).toHaveAttribute("href", /\/approach\/?$/);
    await expect(nav.getByRole("link", { name: "FAQ" })).toHaveAttribute("href", /\/#faq$/);
  });

  test("passes WCAG 2.2 AA", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("approach page", () => {
  test("renders framework steps and truths", async ({ page }) => {
    await page.goto("/approach/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Connect");
    await expect(page.locator(".steps .step")).toHaveCount(4);
    await expect(page.locator(".truths .truth")).toHaveCount(3);
  });

  test("passes WCAG 2.2 AA", async ({ page }) => {
    await page.goto("/approach/");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("free resources and color finder", () => {
  test("Resources menu opens a panel that links to each resource", async ({ page }) => {
    await page.goto("/");
    const menuBtn = page.locator(".menu-btn");
    if (await menuBtn.isVisible()) await menuBtn.click();
    const trigger = page.locator("#nav .nav-trigger");
    await expect(trigger).toHaveText(/Resources/);
    await expect(page.locator("#resources-menu")).toBeHidden();
    await trigger.click();
    await expect(page.locator("#resources-menu")).toBeVisible();
    await expect(page.locator("#resources-menu .mega-item")).toHaveCount(5);
    await expect(page.locator("#resources-menu").getByRole("link", { name: /headshot color/ })).toHaveAttribute("href", /\/colors\/?$/);
    await page.keyboard.press("Escape");
    await expect(page.locator("#resources-menu")).toBeHidden();
  });

  test("resources page lists every resource and links to the color finder", async ({ page }) => {
    await page.goto("/resources/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Things to use");
    await expect(page.locator(".resource-grid .card")).toHaveCount(5);
    await expect(page.locator("#headshot-color .btn")).toHaveAttribute("href", /\/colors\/?$/);
  });

  test("color finder renders and is ready for a photo", async ({ page }) => {
    await page.goto("/colors/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("first ad");
    await expect(page.locator("#file")).toBeAttached();
    await expect(page.locator("input[name=goal]")).toHaveCount(5);
    await expect(page.locator("#cv")).toHaveAttribute("data-ready", "1");
  });

  test("app pages have a notify button", async ({ page }) => {
    for (const [path, name] of [["/looking-away/", "looking away"], ["/coloring/", "coloring"]] as const) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
      await expect(page.locator(".app-hero .btn-dark")).toHaveAttribute("href", /^mailto:basia@justbasiadigital\.com/);
    }
  });

  test("journaling page links to the Luma events", async ({ page }) => {
    await page.goto("/journaling/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("just b journaling");
    await expect(page.locator(".app-hero .btn-dark")).toHaveAttribute("href", "https://luma.com/user/justbjournaling");
  });

  test("every click on a link or button pushes a named cta_click event", async ({ page }) => {
    await page.goto("/looking-away/");
    await page.evaluate(() => {
      document.addEventListener("click", (e) => e.preventDefault());
    });
    await page.locator(".app-hero .btn-dark").click();
    await page.locator("header .logo").click();
    const events = await page.evaluate(() => (window.dataLayer || []).filter((e) => e.event === "cta_click"));
    expect(events[0]).toMatchObject({ cta_id: "notify-looking-away", cta_notify: "looking-away", cta_kind: "email", cta_url: "mailto", page_path: "/looking-away/" });
    expect(events[1]).toMatchObject({ cta_area: "header", cta_kind: "internal" });
    expect(String(events[1].cta_id)).toMatch(/^header-/);
  });

  test("resources and color finder pass WCAG 2.2 AA", async ({ page }) => {
    for (const path of ["/resources/", "/colors/", "/looking-away/", "/coloring/", "/journaling/"]) {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations, path).toEqual([]);
    }
  });
});

test.describe("privacy and 404", () => {
  test("privacy page renders all sections", async ({ page }) => {
    await page.goto("/privacy/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Privacy");
    await expect(page.getByRole("heading", { name: "What we collect" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Cookies" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Your choices" })).toBeVisible();
  });

  test("unknown URL shows custom 404", async ({ page }) => {
    const response = await page.goto("/no-such-page/");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Lost a dot");
  });
});

test.describe("machine-readable endpoints", () => {
  test("llms.txt is served as text", async ({ request }) => {
    const res = await request.get("/llms.txt");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("text/plain");
    const body = await res.text();
    expect(body).toContain("# Just Basia Digital");
    expect(body).toContain("basia@justbasiadigital.com");
  });

  test("robots.txt and sitemap.xml resolve", async ({ request }) => {
    expect((await request.get("/robots.txt")).status()).toBe(200);
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("/approach/");
  });

  test("structured data is present on home", async ({ page }) => {
    await page.goto("/");
    const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(jsonLd).toContain('"ProfessionalService"');
    expect(jsonLd).toContain('"FAQPage"');
  });
});

test.describe("Polish version", () => {
  const pages = ["/pl/", "/pl/approach/", "/pl/resources/", "/pl/colors/", "/pl/looking-away/", "/pl/coloring/", "/pl/journaling/", "/pl/privacy/"];

  for (const path of pages) {
    test(`${path} is marked as Polish, links back to English and passes WCAG 2.2 AA`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", "pl");
      const en = path.replace(/^\/pl/, "");
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", new RegExp(`${en.replace(/\//g, "\\/")}?$`));
      await expect(page.locator('link[rel="alternate"][hreflang="pl"]')).toHaveAttribute("href", new RegExp(`${path.replace(/\//g, "\\/")}?$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test("language switch moves between the same page in both languages", async ({ page }) => {
    await page.goto("/colors/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const menuBtn = page.locator(".menu-btn");
    if (await menuBtn.isVisible()) await menuBtn.click();
    await page.locator('[data-cta="lang-pl"]').click();
    await expect(page).toHaveURL(/\/pl\/colors\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pl");
    if (await menuBtn.isVisible()) await menuBtn.click();
    await page.locator('[data-cta="lang-en"]').click();
    await expect(page).toHaveURL(/\/colors\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("Polish menu keeps visitors inside the Polish pages", async ({ page }) => {
    await page.goto("/pl/");
    const menuBtn = page.locator(".menu-btn");
    if (await menuBtn.isVisible()) await menuBtn.click();
    await page.locator("#nav .nav-trigger").click();
    await expect(page.locator("#resources-menu .mega-item").first()).toHaveAttribute("href", /^\/pl\//);
  });

  test("color finder runs in Polish", async ({ page }) => {
    await page.goto("/pl/colors/");
    await expect(page.locator(".cf .steptitle").first()).toContainText("Dodaj zdjęcie");
    await page.waitForFunction(() => document.getElementById("cv")?.dataset.ready === "1");
    const missing = await page.evaluate(() => typeof window.__jbdColorsPl === "object" && Object.keys(window.__jbdColorsPl ?? {}).length > 100);
    expect(missing).toBe(true);
  });
});
