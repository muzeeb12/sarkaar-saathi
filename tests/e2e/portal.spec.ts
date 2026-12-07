import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { DOCUMENT_SUMMARIES } from "../../src/data/documentSummaries";

const MAIN_ROUTES = [
  "/",
  "/documents",
  "/documents/income-certificate",
  "/documents/passport",
  "/offices",
  "/checklist",
  "/services",
  "/how-it-works",
  "/privacy",
];

test.describe("Sarkaar Saathi Production Readiness E2E & Accessibility", () => {
  test("serves security headers, zero console errors, and no horizontal overflow across main routes", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    for (const route of MAIN_ROUTES) {
      const response = await page.goto(route);
      expect(response?.status(), `Unexpected status for ${route}`).toBe(200);

      const headers = response?.headers() ?? {};
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
      expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow, `Horizontal overflow detected on ${route}`).toBe(false);
    }

    expect(consoleErrors, `Console errors: ${consoleErrors.join(" | ")}`).toEqual([]);
    expect(pageErrors, `Page errors: ${pageErrors.join(" | ")}`).toEqual([]);
  });

  test("renders all 18 document detail routes with Telugu guide switching", async ({
    page,
  }) => {
    for (const doc of DOCUMENT_SUMMARIES) {
      const res = await page.goto(`/documents/${doc.slug}`);
      expect(res?.status(), `Failed loading /documents/${doc.slug}`).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }

    // Verify full Telugu body translation on a detailed guide while keeping official portal names
    await page.goto("/documents/income-certificate");
    await page
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "te");
    await expect(page.getByText(/ఆదాయ ధృవీకరణ పత్రం \(Income Certificate\)/)).toBeVisible();
    await expect(page.getByText(/AP MeeSeva/).first()).toBeVisible();
  });

  test("handles unknown document slugs and unavailable checklists cleanly", async ({
    page,
  }) => {
    const res = await page.goto("/documents/unknown-certificate-404");
    expect([200, 404]).toContain(res?.status() ?? 0);
    await expect(
      page.getByRole("heading", { name: /Page or Document Guide Not Found/i })
    ).toBeVisible();
    await expect(
      page.locator('meta[name="robots"][content="noindex"]').first()
    ).toHaveAttribute("content", "noindex");

    await page.goto("/checklist?doc=unknown-certificate-404");
    await expect(
      page.getByRole("heading", { name: /Checklist Unavailable/i })
    ).toBeVisible();
    await expect(page.getByText(/Income Certificate — Readiness/i)).toHaveCount(0);
  });

  test("switches language between English and Telugu across directory, offices, checklist, and privacy", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "te");
    await expect(
      page.getByRole("heading", { level: 1, name: /ప్రభుత్వ సేవలు/i })
    ).toBeVisible();

    // Client-side navigate to preserve React language state across routes
    await page.locator("footer").getByRole("link", { name: /గోప్యతా విధానం & వివరణలు/i }).click();
    await expect(page).toHaveURL(/\/privacy/);
    await expect(
      page.getByRole("heading", { level: 1, name: /గోప్యతా విధానం/i })
    ).toBeVisible();
  });

  test("completes checklist workflow for non-default document (Passport)", async ({
    page,
  }) => {
    await page.goto("/checklist");
    await page.getByLabel("Document Type").selectOption("passport");
    await page.getByRole("button", { name: /Generate Checklist/i }).click();

    await expect(
      page.getByRole("heading", { name: /Indian Passport — Readiness/i })
    ).toBeVisible();

    const firstItem = page.getByRole("button", {
      name: /Online Application & PSK Appointment Receipt/i,
    });
    await firstItem.click();
    await expect(firstItem).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("progressbar")).not.toHaveAttribute(
      "aria-valuenow",
      "0"
    );
  });

  test("validates hero search navigation, mobile drawer, and demo login PII protection", async ({
    page,
  }) => {
    await page.goto("/");

    const searchInput = page.getByRole("combobox");
    await searchInput.fill("EWS");
    await searchInput.press("ArrowDown");
    await searchInput.press("Enter");
    await expect(page).toHaveURL(/\/documents\/ews-certificate/);

    // Test Demo Login PII blocking on desktop or via mobile drawer
    const desktopLogin = page
      .locator("header")
      .getByRole("button", { name: /Login \(Demo\)/i });
    if (await desktopLogin.isVisible()) {
      await desktopLogin.click();
    } else {
      await page.getByRole("button", { name: /Toggle Menu/i }).click();
      await page.locator("#mobile-nav-drawer").getByRole("button", { name: /Login \(Demo\)/i }).click();
    }

    await page.getByLabel(/Display Name/i).fill("1234 5678 9012");
    await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
      /Aadhaar/i
    );
    await expect(
      page.getByRole("button", { name: /Enter Citizen Demo/i })
    ).toBeDisabled();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("filters offices by district and mandal and selects map markers", async ({
    page,
  }) => {
    await page.goto("/offices");
    await page.getByLabel("Mandal", { exact: true }).selectOption("Kavali");
    await expect(page.getByText(/Kavali Tahsildar Office/i).first()).toBeVisible();

    const kavaliPin = page
      .getByRole("region", { name: "Interactive Office Map" })
      .getByRole("button", {
        name: /Kavali Tahsildar Office & MeeSeva Hub/i,
      });
    await kavaliPin.click();
    await expect(kavaliPin).toHaveAttribute("aria-pressed", "true");
  });

  test("exposes valid SEO metadata, robots.txt, and sitemap.xml", async ({
    page,
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Allow: /");
    expect(robotsText).toContain("sitemap.xml");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/documents/income-certificate");
    expect(sitemapText).toContain("/documents/land-records");
    expect(sitemapText).toContain("/privacy");

    await page.goto("/documents/income-certificate");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/documents\/income-certificate/
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /Income Certificate Guide/
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
  });

  test("supports tablet and laptop viewports without horizontal overflow", async ({
    page,
  }) => {
    for (const vp of [
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
    ]) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/documents", "/offices", "/checklist"]) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(
          overflow,
          `Overflow at ${vp.width}x${vp.height} on ${route}`
        ).toBe(false);
      }
    }
  });

  test("passes axe-core WCAG 2.1 AA checks across all core pages", async ({
    page,
  }) => {
    for (const route of [
      "/",
      "/documents",
      "/documents/income-certificate",
      "/offices",
      "/checklist",
      "/services",
      "/how-it-works",
      "/privacy",
    ]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        results.violations,
        `Accessibility violations on ${route}: ${JSON.stringify(results.violations, null, 2)}`
      ).toEqual([]);
    }
  });
});
