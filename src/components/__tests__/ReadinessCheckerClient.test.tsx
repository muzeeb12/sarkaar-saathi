import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { ReadinessCheckerClient } from "@/components/ReadinessCheckerClient";
import { READINESS_RULES } from "@/data/readinessRules";
import { SCHEMES } from "@/data/schemes";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n";

function renderChecker(initialTargetId?: string) {
  return render(
    <PortalProvider>
      <ReadinessCheckerClient
        rules={READINESS_RULES}
        schemes={SCHEMES}
        initialTargetId={initialTargetId}
      />
    </PortalProvider>
  );
}

describe("ReadinessCheckerClient", () => {
  beforeEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    window.history.replaceState({}, "", "/readiness");
  });

  afterEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    window.history.replaceState({}, "", "/");
  });

  it("supports searchable catalog filtering, PII guard, required question validation, back navigation, and missing-doc results", () => {
    renderChecker();

    // Welcome screen counts & PII guard
    expect(screen.getByText(/All Services \(27\)/i)).toBeInTheDocument();
    const searchInput = document.getElementById(
      "readiness-search-input"
    ) as HTMLInputElement;
    fireEvent.change(searchInput, { target: { value: "1234 5678 9012" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);

    fireEvent.change(searchInput, { target: { value: "EWS" } });
    fireEvent.click(
      screen.getByRole("button", { name: /EWS Income & Asset Certificate/i })
    );

    // Step 2 validation prevents advancing before answering required questions
    fireEvent.click(
      screen.getByRole("button", { name: /Continue to Documents/i })
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      /select an option for every question/i
    );

    // Answer all 3 EWS questions "Yes"
    const yesButtons = screen.getAllByRole("button", { name: /^Yes$/i });
    expect(yesButtons).toHaveLength(3);
    for (const btn of yesButtons) {
      fireEvent.click(btn);
    }

    fireEvent.click(
      screen.getByRole("button", { name: /Continue to Documents/i })
    );

    // Back navigation must preserve all previously selected answers
    fireEvent.click(screen.getByRole("button", { name: /^Back$/i }));
    const preservedYesButtons = screen.getAllByRole("button", { name: /^Yes$/i });
    for (const btn of preservedYesButtons) {
      expect(btn).toHaveAttribute("aria-pressed", "true");
    }

    // Proceed again to Document Proof Checks
    fireEvent.click(
      screen.getByRole("button", { name: /Continue to Documents/i })
    );

    // Select Identity: Digital/Copy, Income Certificate: Missing, Land/Res: Original Ready
    fireEvent.click(
      screen.getByRole("button", {
        name: /Aadhaar Card & PAN Card: Digital \/ Copy/i,
      })
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: /Valid State Income Certificate.*Missing/i,
      })
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: /Land Passbook \/ Residence Proof.*Original Ready/i,
      })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /View Readiness Result/i })
    );

    // Separated dimensions: Eligible yet Missing Mandatory Document (Income Certificate + nested Residence)
    expect(
      screen.getByText(/Action Needed — Missing Prerequisites/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Indicatively Eligible/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Missing Mandatory Documents & Prerequisite Path/i)
    ).toBeInTheDocument();
    const prereqLinks = screen.getAllByRole("link", {
      name: /Check Prerequisite Readiness/i,
    });
    expect(prereqLinks[0]).toHaveAttribute(
      "href",
      "/readiness?target=income-certificate"
    );
    expect(
      screen.getByText(/final eligibility and approval rest solely/i)
    ).toBeInTheDocument();

    // Reset returns cleanly to Welcome screen
    fireEvent.click(screen.getByRole("button", { name: /Start Over/i }));
    expect(screen.getByText(/Step 1 of 3/i)).toBeInTheDocument();
  });

  it("switches smoothly across English, Telugu, and lazy-loaded Hindi while preserving user selections", async () => {
    renderChecker("voter-id");

    // Select Yes for Citizenship in English
    const yesButtons = screen.getAllByRole("button", { name: /^Yes$/i });
    fireEvent.click(yesButtons[0]!);

    // Switch to Telugu
    fireEvent.click(
      screen.getByRole("button", { name: /Switch interface language to Telugu/i })
    );
    expect(
      screen.getByRole("heading", { name: /ఓటర్ ID నమోదు/i })
    ).toBeInTheDocument();
    // First "అవును" must stay pressed!
    expect(
      screen.getAllByRole("button", { name: /^అవును$/i })[0]
    ).toHaveAttribute("aria-pressed", "true");

    // Switch to Hindi (lazy loaded)
    fireEvent.click(
      screen.getByRole("button", { name: /Switch interface language to Hindi/i })
    );
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /वोटर ID पंजीकरण/i })
      ).toBeInTheDocument();
    });
    expect(
      screen.getAllByRole("button", { name: /^हाँ$/i })[0]
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("evaluates welfare scheme readiness via scheme filters and official portals", () => {
    renderChecker();

    fireEvent.click(
      screen.getByRole("button", { name: /Welfare Schemes \(17\)/i })
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Pradhan Mantri Kisan Samman Nidhi/i })
    );

    // Answer age bracket, farmer occupation, income-taxpayer non-exclusion = Yes
    fireEvent.click(screen.getByRole("button", { name: /^26–40 years$/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /^Farmer \/ Cultivator$/i })
    );
    fireEvent.click(screen.getByRole("button", { name: /^Yes$/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /Continue to Documents/i })
    );

    // Mark all 3 required documents as Original Ready / Digital
    const originals = screen.getAllByRole("button", {
      name: /: Original Ready$/i,
    });
    for (const btn of originals) {
      fireEvent.click(btn);
    }

    fireEvent.click(
      screen.getByRole("button", { name: /View Readiness Result/i })
    );

    expect(
      screen.getByRole("link", { name: /Official Portal: PM-KISAN Portal/i })
    ).toHaveAttribute("href", "https://pmkisan.gov.in/");
    expect(
      screen.getByRole("link", { name: /Open 7-Step Guided Journey/i })
    ).toHaveAttribute("href", "/journey?scheme=pm-kisan");
  });

  it("handles PMAY-U 2.0 MIG cap, NTR Bharosa pension categories, and Hindi scheme translations accurately", async () => {
    // 1. PMAY-U 2.0 with >8L income triggers MIG confirmation rather than automatic exclusion
    const { unmount } = renderChecker("scheme:pmay-urban-2");
    fireEvent.click(screen.getByRole("button", { name: /^26–40 years$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^Above ₹8 Lakh\/year$/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /Continue to Documents/i })
    );
    for (const btn of screen.getAllByRole("button", {
      name: /: Original Ready$/i,
    })) {
      fireEvent.click(btn);
    }
    fireEvent.click(
      screen.getByRole("button", { name: /View Readiness Result/i })
    );
    expect(
      screen.getByText(/Additional Confirmation Required/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Not Indicatively Eligible/i)
    ).not.toBeInTheDocument();
    unmount();

    // 2. NTR Bharosa age 26-40 keeps confirmation open for Widow/PWD categories + translates cleanly to Hindi
    renderChecker("scheme:ap-ntr-bharosa");
    fireEvent.click(
      screen.getByRole("button", { name: /Switch interface language to Hindi/i })
    );
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /^26–40 वर्ष$/i })
      ).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole("button", { name: /^हाँ$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^26–40 वर्ष$/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /दस्तावेज़ जांच पर आगे बढ़ें/i })
    );
    for (const btn of screen.getAllByRole("button", {
      name: /: मूल दस्तावेज़ है$/i,
    })) {
      fireEvent.click(btn);
    }
    fireEvent.click(
      screen.getByRole("button", { name: /तैयारी परिणाम देखें/i })
    );
    expect(
      screen.getByText(/अतिरिक्त पुष्टि आवश्यक/i)
    ).toBeInTheDocument();
  });
});
