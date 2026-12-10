import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
] as const;

async function openReadinessFromNav(page: Page) {
  const desktopNav = page.getByRole("navigation", { name: "Main navigation" });
  if (await desktopNav.isVisible()) {
    await desktopNav.getByRole("link", { name: /Readiness/i }).click();
  } else {
    await page.getByRole("button", { name: /Toggle Menu/i }).click();
    await page
      .locator("#mobile-nav-drawer")
      .getByRole("link", { name: /Readiness/i })
      .click();
  }
}

test.describe("Citizen Readiness Checker E2E, Accessibility & Responsive Validation", () => {
  test("navigates from Homepage/Navbar, handles deep links, browser back/forward, and refresh safely", async ({
    page,
  }) => {
    await page.goto("/");
    await openReadinessFromNav(page);
    await expect(page).toHaveURL(/\/readiness$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Check If You Are Ready Before Applying/i,
      })
    ).toBeVisible();

    // Direct URL ?target=
    await page.goto("/readiness?target=ews-certificate");
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: /EWS Income & Asset Certificate/i,
      })
    ).toBeVisible();

    // Refresh while assessment is active must preserve clean interactive rendering with zero sensitive storage
    await page.reload();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: /EWS Income & Asset Certificate/i,
      })
    ).toBeVisible();

    // Navigate to nested target, then test browser Back and Forward
    await page.goto("/readiness?target=income-certificate");
    await expect(
      page.getByRole("heading", { level: 2, name: /Income Certificate/i })
    ).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/target=ews-certificate/);
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: /EWS Income & Asset Certificate/i,
      })
    ).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(/target=income-certificate/);
    await expect(
      page.getByRole("heading", { level: 2, name: /Income Certificate/i })
    ).toBeVisible();
  });

  test("completes document readiness flow, preserves back/edit answers, follows prerequisite links, and resets cleanly", async ({
    page,
  }) => {
    await page.goto("/readiness");

    // Select EWS Certificate
    await page
      .getByRole("button", { name: /EWS Income & Asset Certificate/i })
      .click();

    // Advancing empty triggers validation alert
    await page.getByRole("button", { name: /Continue to Documents/i }).click();
    await expect(page.locator("section").getByRole("alert")).toContainText(
      /select an option for every question/i
    );

    // Answer questions cleanly
    const yesButtons = page.getByRole("button", { name: /^Yes$/i });
    await yesButtons.nth(0).click();
    await yesButtons.nth(1).click();
    await yesButtons.nth(2).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();

    // Verify Proof step and go Back -> Answers must stay preserved!
    await expect(page.getByText(/Step 3 of 3/i)).toBeVisible();
    await page.getByRole("button", { name: /^Back$/i }).click();
    await expect(page.getByText(/Step 2 of 3/i)).toBeVisible();
    await expect(
      page.getByRole("button", { name: /^Yes$/i }).nth(0)
    ).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: /Continue to Documents/i }).click();

    // Select proof states with Income Certificate Missing
    await page
      .getByRole("button", { name: /Aadhaar Card & PAN Card: Digital \/ Copy/i })
      .click();
    await page
      .getByRole("button", { name: /Valid State Income Certificate.*: Missing/i })
      .click();
    await page
      .getByRole("button", {
        name: /Land Passbook \/ Residence Proof.*: Original Ready/i,
      })
      .click();
    await page.getByRole("button", { name: /View Readiness Result/i }).click();

    // Separated dimensions & disclaimer
    await expect(
      page.getByText(/Action Needed — Missing Prerequisites/i)
    ).toBeVisible();
    await expect(page.getByText(/Indicatively Eligible/i)).toBeVisible();
    await expect(
      page.getByText(/Missing Mandatory Documents & Prerequisite Path/i)
    ).toBeVisible();
    await expect(
      page.getByText(/final eligibility and approval rest solely/i)
    ).toBeVisible();

    // Edit Answers preserves proofs and returns to Step 3
    await page.getByRole("button", { name: /Edit Answers/i }).click();
    await expect(page.getByText(/Step 3 of 3/i)).toBeVisible();
    await expect(
      page.getByRole("button", {
        name: /Valid State Income Certificate.*: Missing/i,
      })
    ).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: /View Readiness Result/i }).click();

    // Follow Missing Prerequisite Readiness link
    await page
      .getByRole("link", { name: /Check Prerequisite Readiness/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/readiness\?target=income-certificate/);
    await expect(
      page.getByRole("heading", { level: 2, name: /Income Certificate/i })
    ).toBeVisible();

    // Start Over returns to catalog
    await page.getByRole("button", { name: /^Back$/i }).click();
    await expect(page.getByText(/Step 1 of 3/i)).toBeVisible();
  });

  test("evaluates representative welfare schemes accurately and links into Scheme Finder and 7-step Citizen Journey", async ({
    page,
  }) => {
    // 1. PM-KISAN -> Scheme Finder + Journey
    await page.goto("/readiness?target=scheme:pm-kisan");
    await page.getByRole("button", { name: /^26–40 years$/i }).click();
    await page.getByRole("button", { name: /^Farmer \/ Cultivator$/i }).click();
    await page.getByRole("button", { name: /^Yes$/i }).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();

    const kisanProofs = page.getByRole("button", { name: /: Original Ready$/i });
    const count = await kisanProofs.count();
    for (let i = 0; i < count; i++) {
      await kisanProofs.nth(i).click();
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).click();
    await expect(
      page.getByText(/final eligibility and approval rest solely/i)
    ).toBeVisible();

    // Check Citizen Journey link opens with PM-KISAN selected
    await page.getByRole("link", { name: /Open 7-Step Guided Journey/i }).click();
    await expect(page).toHaveURL(/\/journey\?scheme=pm-kisan/);
    await expect(
      page.getByRole("heading", { name: /PM-KISAN/i })
    ).toBeVisible();

    // Check Scheme Finder link from verdict
    await page.goto("/readiness?target=scheme:pm-kisan");
    await page.getByRole("button", { name: /^26–40 years$/i }).click();
    await page.getByRole("button", { name: /^Farmer \/ Cultivator$/i }).click();
    await page.getByRole("button", { name: /^Yes$/i }).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();
    const kisanProofs2 = page.getByRole("button", { name: /: Original Ready$/i });
    for (let i = 0; i < (await kisanProofs2.count()); i++) {
      await kisanProofs2.nth(i).click();
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).click();
    await page.getByRole("link", { name: /View Scheme in Finder/i }).click();
    await expect(page).toHaveURL(/\/schemes\?scheme=pm-kisan/);
    await expect(page.getByText(/PM-KISAN Portal/i).first()).toBeVisible();

    // 2. Ayushman Bharat PM-JAY with Not Sure -> Confirmation Required (not ineligible)
    await page.goto("/readiness?target=scheme:ayushman-bharat-pmjay");
    await page.getByRole("button", { name: /^26–40 years$/i }).click();
    await page.getByRole("button", { name: /^Under ₹3 Lakh\/year$/i }).click();
    await page.getByRole("button", { name: /^Not Sure$/i }).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();
    const pmjayProofs = page.getByRole("button", { name: /: Original Ready$/i });
    for (let i = 0; i < (await pmjayProofs.count()); i++) {
      await pmjayProofs.nth(i).click();
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).click();
    await expect(
      page.getByText(/Additional Confirmation Required/i)
    ).toBeVisible();
    await expect(page.getByText(/Not Indicatively Eligible/i)).toHaveCount(0);

    // 3. PMAY-Urban 2.0 (>8L income -> MIG <=9L confirmation, never false rejection)
    await page.goto("/readiness?target=scheme:pmay-urban-2");
    await page.getByRole("button", { name: /^26–40 years$/i }).click();
    await page.getByRole("button", { name: /^Above ₹8 Lakh\/year$/i }).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();
    const pmayProofs = page.getByRole("button", { name: /: Digital \/ Copy$/i });
    for (let i = 0; i < (await pmayProofs.count()); i++) {
      await pmayProofs.nth(i).click();
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).click();
    await expect(
      page.getByText(/Additional Confirmation Required/i)
    ).toBeVisible();
    await expect(page.getByText(/Not Indicatively Eligible/i)).toHaveCount(0);

    // 4. NTR Bharosa (age 26-40 -> confirmation, never hard age rejection)
    await page.goto("/readiness?target=scheme:ap-ntr-bharosa");
    await page.getByRole("button", { name: /^Yes$/i }).click();
    await page.getByRole("button", { name: /^26–40 years$/i }).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();
    const ntrProofs = page.getByRole("button", { name: /: Original Ready$/i });
    for (let i = 0; i < (await ntrProofs.count()); i++) {
      await ntrProofs.nth(i).click();
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).click();
    await expect(
      page.getByText(/Additional Confirmation Required/i)
    ).toBeVisible();
    await expect(page.getByText(/Not Indicatively Eligible/i)).toHaveCount(0);

    // 5. Sukanya Samriddhi (parent 18-25 not excluded; girl child <10 confirmed)
    await page.goto("/readiness?target=scheme:sukanya-samriddhi");
    await page.getByRole("button", { name: /^18–25 years$/i }).click();
    await page.getByRole("button", { name: /^Yes$/i }).click();
    await page.getByRole("button", { name: /^Under ₹3 Lakh\/year$/i }).click();
    await page.getByRole("button", { name: /Continue to Documents/i }).click();
    const ssyProofs = page.getByRole("button", { name: /: Original Ready$/i });
    for (let i = 0; i < (await ssyProofs.count()); i++) {
      await ssyProofs.nth(i).click();
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).click();
    await expect(page.getByText(/Ready to Proceed/i)).toBeVisible();
  });

  test("switches EN -> TE -> HI -> EN seamlessly while preserving selections and lazy-loading Hindi chunks", async ({
    page,
  }) => {
    const scriptRequests: string[] = [];
    const postPayloads: string[] = [];
    page.on("response", (res) => {
      if (res.url().includes("/_next/static/chunks/") && res.url().endsWith(".js")) {
        scriptRequests.push(res.url());
      }
    });
    page.on("request", (req) => {
      if (req.method() !== "GET" && req.method() !== "HEAD") {
        postPayloads.push(`${req.method()} ${req.url()}`);
      }
    });

    await page.goto("/readiness?target=voter-id");
    await expect(
      page.getByRole("heading", { level: 2, name: /Voter ID Registration/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /^Yes$/i }).nth(0).click();
    const chunksBeforeHindi = scriptRequests.length;

    // EN -> TE
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Telugu/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "te");
    await expect(
      page.getByRole("heading", { level: 2, name: /ఓటర్ ID నమోదు/i })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /^అవును$/i }).nth(0)
    ).toHaveAttribute("aria-pressed", "true");

    // TE -> HI (verifies lazy chunk load + error message localization)
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Hindi/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");
    await expect(
      page.getByRole("heading", { level: 2, name: /वोटर ID पंजीकरण/i })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /^हाँ$/i }).nth(0)
    ).toHaveAttribute("aria-pressed", "true");

    // Trigger Hindi validation alert before answering remaining questions
    await page
      .getByRole("button", { name: /दस्तावेज़ जांच पर आगे बढ़ें/i })
      .click();
    await expect(page.locator("section").getByRole("alert")).toContainText(
      /कृपया प्रत्येक प्रश्न के लिए एक विकल्प चुनें/i
    );

    // Expect lazy chunk loaded dynamically for Hindi
    await expect
      .poll(() => scriptRequests.length)
      .toBeGreaterThan(chunksBeforeHindi);

    // HI -> EN preserves selection
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to English/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("button", { name: /^Yes$/i }).nth(0)
    ).toHaveAttribute("aria-pressed", "true");

    // Zero POST/mutation requests sent with user answers
    expect(postPayloads).toEqual([]);
  });

  test("audits console, failed network requests, security headers, and zero overflow across all 6 viewports", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon")) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      const response = await page.goto("/readiness");
      expect(response?.status()).toBe(200);
      const headers = response?.headers() ?? {};
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(
        overflow,
        `Horizontal overflow on /readiness at ${vp.width}x${vp.height}`
      ).toBe(false);

      // Verify desktop header nav has zero overlapping or clipped links at >= 1024px
      if (vp.width >= 1024) {
        const navMetrics = await page.evaluate(() => {
          const links = Array.from(
            document.querySelectorAll('header nav[aria-label="Main navigation"] a')
          );
          const rects = links.map((el) => {
            const r = el.getBoundingClientRect();
            return {
              text: el.textContent?.trim() ?? "",
              left: r.left,
              right: r.right,
              top: r.top,
              bottom: r.bottom,
            };
          });
          const overlaps: string[] = [];
          for (let i = 0; i < rects.length; i++) {
            const a = rects[i]!;
            if (a.right > window.innerWidth + 1) {
              overlaps.push(`Clipped right: ${a.text}`);
            }
            for (let j = i + 1; j < rects.length; j++) {
              const b = rects[j]!;
              const hOverlap = a.left < b.right - 1 && a.right > b.left + 1;
              const vOverlap = a.top < b.bottom - 1 && a.bottom > b.top + 1;
              if (hOverlap && vOverlap) {
                overlaps.push(`Overlap: ${a.text} & ${b.text}`);
              }
            }
          }
          return { count: rects.length, overlaps };
        });
        expect(navMetrics.count).toBe(10);
        expect(
          navMetrics.overlaps,
          `Navbar issues at ${vp.width}x${vp.height}`
        ).toEqual([]);
      }
      // Verify desktop header nav + zero clipping in Telugu/Hindi at 1024px+
      if (vp.width === 1024) {
        await page
          .locator("#main-content")
          .getByRole("button", { name: /Switch interface language to Telugu/i })
          .click();
        const teOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(teOverflow, "Telugu navbar overflow at 1024x768").toBe(false);
        await page
          .locator("#main-content")
          .getByRole("button", { name: /Switch interface language to English/i })
          .click();
      }
    }

    // Check Verdict screen + recovery links + footer overflow on narrow 360x800 Hindi viewport
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/readiness?target=ews-certificate");
    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Hindi/i })
      .click();
    const haanBtns = page.getByRole("button", { name: /^हाँ$/i });
    await haanBtns.nth(0).click();
    await haanBtns.nth(1).click();
    await haanBtns.nth(2).click();
    await page
      .getByRole("button", { name: /दस्तावेज़ जांच पर आगे बढ़ें/i })
      .click();
    await page
      .getByRole("button", { name: /Aadhaar कार्ड व PAN कार्ड: डिजिटल \/ कॉपी/i })
      .click();
    await page
      .getByRole("button", { name: /वैध राज्य आय प्रमाणपत्र.*: उपलब्ध नहीं/i })
      .click();
    await page
      .getByRole("button", { name: /भूमि पासबुक \/ निवास प्रमाण.*: मूल दस्तावेज़ है/i })
      .click();
    await page.getByRole("button", { name: /तैयारी परिणाम देखें/i }).click();
    await expect(
      page.getByText(/कार्रवाई आवश्यक — दस्तावेज़ \/ शर्तें अधूरी/i)
    ).toBeVisible();
    const verdictOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(verdictOverflow, "Hindi verdict overflow at 360x800").toBe(false);

    expect(consoleErrors, `Console errors: ${consoleErrors.join(" | ")}`).toEqual([]);
    expect(pageErrors, `Page errors: ${pageErrors.join(" | ")}`).toEqual([]);
    expect(failedResponses, `Failed requests: ${failedResponses.join(" | ")}`).toEqual([]);
  });

  test("supports keyboard-only completion and passes axe-core WCAG 2.1 AA across all stages and Hindi mode", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // 1. Welcome Stage axe-core
    await page.goto("/readiness");
    let results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, "Welcome stage axe violations").toEqual([]);

    // 2. Direct target -> Questions Stage axe-core
    await page.goto("/readiness?target=birth-certificate");
    await expect(
      page.getByRole("heading", { level: 2, name: /Birth Certificate/i })
    ).toBeVisible();
    await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");

    results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, "Questions stage axe violations").toEqual([]);

    // Complete Questions purely via keyboard (Tab + Enter)
    const firstOpt = page.getByRole("button", { name: /^Within 21 days/i });
    await firstOpt.focus();
    await expect(firstOpt).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(firstOpt).toHaveAttribute("aria-pressed", "true");

    const hospitalOpt = page.getByRole("button", {
      name: /^Registered Hospital/i,
    });
    await hospitalOpt.focus();
    await expect(hospitalOpt).toBeFocused();
    await page.keyboard.press("Enter");

    const nextBtn = page.getByRole("button", { name: /Continue to Documents/i });
    await nextBtn.focus();
    await expect(nextBtn).toBeFocused();
    await page.keyboard.press("Enter");

    // 3. Proof Stage axe-core
    await expect(page.getByText(/Step 3 of 3/i)).toBeVisible();
    results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, "Proof stage axe violations").toEqual([]);

    const proofs = page.getByRole("button", { name: /: Original Ready$/i });
    for (let i = 0; i < (await proofs.count()); i++) {
      await proofs.nth(i).focus();
      await page.keyboard.press("Enter");
    }
    await page.getByRole("button", { name: /View Readiness Result/i }).focus();
    await page.keyboard.press("Enter");

    // 4. Verdict Stage axe-core (EN + HI)
    await expect(page.getByText(/Ready to Proceed/i)).toBeVisible();
    results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, "Verdict stage EN axe violations").toEqual([]);

    await page
      .locator("#main-content")
      .getByRole("button", { name: /Switch interface language to Hindi/i })
      .click();
    await expect(page.getByText(/आवेदन के लिए तैयार/i)).toBeVisible();
    results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, "Verdict stage HI axe violations").toEqual([]);
  });
});
