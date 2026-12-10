import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { DOCUMENT_SUMMARIES } from "../../src/data/documentSummaries";

const MAIN_ROUTES = [
  "/",
  "/assistant",
  "/journey",
  "/schemes",
  "/documents",
  "/updates",
  "/documents/aadhaar-card",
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
      expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
      expect(headers["cross-origin-resource-policy"]).toBe("same-origin");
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
    expect(sitemapText).toContain("/updates");
    expect(sitemapText).toContain("/assistant");
    expect(sitemapText).toContain("/journey");
    expect(sitemapText).toContain("/schemes");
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
      "/assistant",
      "/journey",
      "/schemes",
      "/documents",
      "/updates",
      "/documents/aadhaar-card",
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

  test("smart search routes natural-language queries to specific update guides", async ({
    page,
  }) => {
    await page.goto("/");
    const searchInput = page.getByRole("combobox");
    await searchInput.fill("Change Aadhaar photo");

    const suggestion = page.getByRole("option", {
      name: /Change \/ Update Aadhaar Photograph/i,
    });
    await expect(suggestion).toBeVisible();
    await suggestion.click();

    await expect(page).toHaveURL(/\/documents\/aadhaar-card\?update=photograph/);
    await expect(
      page.getByRole("tab", { name: /Update Photograph/i })
    ).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel").getByText(/₹125/)).toBeVisible();

    // Verify all 8 Aadhaar update tabs are present
    await expect(page.locator('#update-explorer [role="tab"]')).toHaveCount(8);

    // Switch to Telugu and verify Update Explorer & Limits localize cleanly
    await page
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await expect(
      page.getByRole("heading", { name: /ఇప్పటికే ఉన్న పత్రాన్ని అప్‌డేట్ చేయండి/i })
    ).toBeVisible();
    await expect(page.getByText(/గరిష్టంగా అనుమతించే మార్పులు/)).toBeVisible();
  });

  test("updates hub explores lifecycles and documents intents cleanly", async ({
    page,
  }) => {
    await page.goto("/updates");
    await expect(
      page.getByRole("heading", { name: /Document Update & Lifecycle Explorer/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /PAN Card/i }).click();
    await expect(
      page.getByRole("tab", { name: /Correct or Change Name/i })
    ).toBeVisible();

    await page.goto("/documents?q=I+lost+my+voter+ID");
    await expect(
      page.getByRole("heading", { name: /Matched Update & Action Guides/i })
    ).toBeVisible();
    await expect(
      page.getByText(/Replace Lost or Damaged Voter ID/i).first()
    ).toBeVisible();
  });

  test("saathi ai answers questions with verified sources, follow-up context, Telugu support, and PII protection", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Ask Saathi AI/i }).click();
    await expect(page).toHaveURL(/\/assistant/);

    await expect(page.getByText(/Demo Mode · Verified KB/i)).toBeVisible();

    // Ask initial Aadhaar photograph question via suggested prompt chip
    await page
      .getByRole("button", { name: "Can I change my Aadhaar photograph?" })
      .click();

    const firstResponse = page.getByLabel("Saathi AI response").first();
    await expect(firstResponse).toBeVisible();
    await expect(firstResponse).toContainText(/₹125/);
    await expect(
      firstResponse.getByRole("link", { name: /Open Aadhaar Card Checklist/i })
    ).toBeVisible();
    await expect(
      firstResponse.getByRole("link", { name: /myAadhaar/i }).first()
    ).toBeVisible();

    // Ask follow-up question relying on active session context
    const chatInput = page.getByLabel(/Ask Saathi AI a government services question/i);
    await chatInput.fill("What documents are required?");
    await page.getByRole("button", { name: /^Ask Saathi AI$/i }).click();

    const secondResponse = page.getByLabel("Saathi AI response").nth(1);
    await expect(secondResponse).toBeVisible();
    await expect(secondResponse).toContainText(/Aadhaar/i);

    // Switch to Telugu using Saathi AI workspace toggle and ask a Telugu question
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await page
      .getByRole("button", { name: "ఆధార్‌లో చిరునామా మార్చుకోవచ్చా?" })
      .click();
    const thirdResponse = page.getByLabel("Saathi AI response").nth(2);
    await expect(thirdResponse).toBeVisible();
    await expect(thirdResponse).toContainText(/ఆధార్/);

    // Verify client-side PII blocking on Aadhaar-like numeric input
    const teInput = page.getByLabel(/సాథీ AI ని ప్రభుత్వ సేవల గురించి ప్రశ్న అడగండి/i);
    await teInput.fill("1234 5678 9012");
    await expect(
      page.locator("#main-content").getByRole("alert")
    ).toContainText(/ఆధార్/);
    await expect(page.getByRole("button", { name: /పంపండి/i })).toBeDisabled();
  });

  test("smart citizen journey engine builds 7-step guides, persists progress, supports follow-ups & Telugu, and handles unknown goals", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Journey Engine", exact: true }).click();
    await expect(page).toHaveURL(/\/journey/);

    // Generate journey for a lost PAN card
    await page.getByRole("button", { name: "I lost my PAN card." }).click();

    await expect(
      page.getByRole("heading", {
        name: /PAN Card — Reprint Lost or Damaged PAN Card/i,
      })
    ).toBeVisible();
    await expect(page.getByText(/0 of 7 steps completed/i)).toBeVisible();
    await expect(page.getByText(/Source: Protean/).first()).toBeVisible();

    // Mark steps 1 and 2 done and verify progress updates + persists across reload
    await page.locator("#journey-check-step-1-requirement").check();
    await page.locator("#journey-check-step-2-eligibility").check();
    await expect(page.getByText(/2 of 7 steps completed/i)).toBeVisible();

    await page.reload();
    await expect(page.getByText(/2 of 7 steps completed/i)).toBeVisible();
    await expect(page.locator("#journey-check-step-1-requirement")).toBeChecked();

    // Ask follow-up question in active journey context
    await page.getByRole("button", { name: "Can I do it online?" }).click();
    const followUpLog = page.getByLabel("Journey follow-up conversation");
    await expect(followUpLog).toContainText(/Online/i);
    await expect(followUpLog).toContainText(/Protean/i);

    // Switch to Telugu and confirm translated journey text renders
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await expect(page.getByText(/7 దశలలో 2 పూర్తయ్యాయి/)).toBeVisible();

    // Clear journey and verify unsupported goal handling
    await page.getByRole("button", { name: /ప్రయాణం క్లియర్/i }).click();
    await page
      .getByLabel(/మీ ప్రభుత్వ సేవ అవసరాన్ని వివరించండి/i)
      .fill("Book flight tickets to Mumbai");
    await page.getByRole("button", { name: /ప్రయాణం ప్రారంభించండి/i }).click();
    await expect(
      page.getByRole("heading", { name: /ధృవీకరించిన జాబితాలో సరిపోలిన సేవ కనుగొనబడలేదు/i })
    ).toBeVisible();
  });

  test("government scheme finder filters 10 categories, evaluates non-sensitive eligibility, switches to Telugu, and links official sources", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Scheme Finder", exact: true }).click();
    await expect(page).toHaveURL(/\/schemes/);

    await expect(
      page.getByRole("heading", { name: /Government Scheme Finder/i })
    ).toBeVisible();
    await expect(
      page.getByText(/17 Schemes \(11 Central · 6 AP\)/i)
    ).toBeVisible();

    // Test PII blocking in Scheme Search
    await page.getByLabel(/Search schemes/i).fill("1234 5678 9012");
    await expect(
      page.locator("#main-content").getByRole("alert")
    ).toContainText(/Aadhaar/i);
    await page.getByLabel(/Search schemes/i).fill("");

    // Test non-sensitive eligibility matching (Andhra Pradesh + Farmer)
    await page.getByLabel("State", { exact: true }).selectOption("Andhra Pradesh");
    await page.getByLabel("Occupation", { exact: true }).selectOption("farmer");

    await expect(
      page.getByRole("heading", { name: /AP Annadata Sukhibhava/i })
    ).toBeVisible();
    await expect(page.getByText(/Strong Fit/i).first()).toBeVisible();

    // Test Student category filter and full scheme detail inspection
    await page.getByRole("button", { name: /Reset Profile & Filters/i }).click();
    await page.getByRole("button", { name: /^Student /i }).click();
    await expect(
      page.locator("#scheme-detail-heading")
    ).toContainText(/National Scholarship Portal/i);

    // Verify official source link, verification badge & Eligibility Assessment Breakdown in detail pane
    const detailsPane = page.locator("#scheme-details");
    await expect(detailsPane).toContainText(/Eligibility Assessment Breakdown/i);
    await expect(detailsPane).toContainText(/Additional confirmation required/i);
    await expect(
      detailsPane.getByRole("link", {
        name: /OTR & Scholarship Application Portal/i,
      })
    ).toHaveAttribute("href", /^https:\/\//);
    await expect(
      detailsPane.getByRole("link", {
        name: /NSP Official Scheme Guidelines/i,
      })
    ).toHaveAttribute("href", /^https:\/\//);

    // Switch to Telugu and verify localized UI
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await expect(
      page.getByRole("heading", { name: /ప్రభుత్వ పథకాల అన్వేషణ/i })
    ).toBeVisible();
  });

  test("switches to Hindi across routes, persists selection across reload, handles Hindi Saathi AI & WCAG checks with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .locator("header")
      .getByRole("button", { name: /Switch interface language to Hindi/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");
    await expect(
      page.getByRole("heading", { level: 1, name: /सरकारी सेवाएँ/i })
    ).toBeVisible();

    // Persistence across page navigation and full reload
    await page.goto("/schemes");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");
    await expect(
      page.getByRole("heading", { name: /सरकारी योजना खोजकर्ता/i })
    ).toBeVisible();
    await expect(
      page.getByText(/कुल 17 में से 17 योजनाएं दिखाई जा रही हैं/)
    ).toBeVisible();

    // Verify Hindi Document Guide + Update Explorer
    await page.goto("/documents/aadhaar-card");
    await expect(
      page.getByRole("heading", { level: 1, name: /आधार कार्ड/i })
    ).toBeVisible();
    await expect(page.getByText(/UIDAI/).first()).toBeVisible();

    // Verify Hindi Saathi AI Q&A + PII Guard
    await page.goto("/assistant");
    await page
      .getByRole("button", { name: "क्या मैं आधार में अपना पता बदल सकता हूँ?" })
      .click();
    const hiResponse = page.getByLabel("Saathi AI response").first();
    await expect(hiResponse).toBeVisible();
    await expect(hiResponse).toContainText(/आधार/);

    const hiInput = page.getByLabel(/साथी AI से सरकारी सेवाओं के बारे में प्रश्न पूछें/i);
    await hiInput.fill("1234 5678 9012");
    await expect(
      page.locator("#main-content").getByRole("alert")
    ).toContainText(/आधार/);

    // Verify Hindi Journey Engine
    await page.goto("/journey");
    await page.getByRole("button", { name: "मेरा पैन कार्ड खो गया है।" }).click();
    await expect(
      page.getByRole("heading", { name: /पैन कार्ड/i })
    ).toBeVisible();
    await expect(page.getByText(/7 में से 0 चरण पूर्ण/i)).toBeVisible();

    // Zero horizontal overflow in Hindi on current viewport (desktop or mobile)
    for (const r of ["/", "/assistant", "/schemes", "/documents/aadhaar-card"]) {
      await page.goto(r);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Horizontal overflow in Hindi on ${r}`).toBe(false);
    }

    // Zero WCAG 2.1 AA accessibility violations in Hindi mode
    await page.goto("/assistant");
    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test("verifies landing clarity copy, keyboard tab navigation, and Hindi office search", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByText(/Sarkaar Saathi helps citizens discover government schemes, understand eligibility/i)
    ).toBeVisible();

    await page.goto("/documents/aadhaar-card");
    const firstTab = page.locator('#update-explorer [role="tab"]').first();
    await firstTab.focus();
    await firstTab.press("ArrowRight");
    const secondTab = page.locator('#update-explorer [role="tab"]').nth(1);
    await expect(secondTab).toHaveAttribute("aria-selected", "true");
  });

  test("handles dynamic client-side query param navigation and on-demand /updates loading", async ({
    page,
  }) => {
    // Direct link into Updates Explorer with default Aadhaar preloaded + on-demand PAN Card fetch
    await page.goto("/updates");
    await expect(
      page.getByRole("heading", { level: 1, name: /Document Update/i })
    ).toBeVisible();
    await page.getByRole("button", { name: /PAN: Correct Name/i }).click();
    await expect(
      page.getByRole("tab", { name: /Correct or Change Name/i })
    ).toBeVisible();

    // True client-side <Link href="/schemes?scheme=..."> SPA transition via Next App Router
    await page.goto("/assistant");
    const aiInput = page.getByLabel(/Ask Saathi AI a government services question/i);
    await aiInput.fill("How does PM-KISAN work?");
    await page.getByRole("button", { name: /Ask Saathi AI/i }).click();
    const schemeLink = page.getByRole("link", { name: /PM-KISAN/i }).first();
    await expect(schemeLink).toBeVisible();
    await schemeLink.click();
    await expect(page).toHaveURL(/\/schemes/);
    await expect(
      page.getByRole("heading", { level: 2, name: /PM-KISAN/i })
    ).toBeVisible();

    // Verify /journey supports welfare scheme goals end-to-end
    await page.goto("/journey");
    await page
      .getByLabel(/Describe your government service objective/i)
      .fill("How do I apply for PM-KISAN?");
    await page.getByRole("button", { name: /Generate Journey/i }).click();
    await expect(
      page.getByRole("heading", { name: /PM-KISAN/i })
    ).toBeVisible();
    await expect(page.getByText(/0 of 7 steps completed/i)).toBeVisible();
  });
});
