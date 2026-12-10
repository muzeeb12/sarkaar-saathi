import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { SchemeFinderClient } from "@/components/SchemeFinderClient";
import { SCHEME_CATEGORIES, SCHEMES, getSchemeBySlug } from "@/data/schemes";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n";

describe("SchemeFinderClient", () => {
  beforeEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  });

  afterEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  });

  it("renders dynamic 17 scheme counts (11 Central · 6 AP), blocks PII, matches AP farmer, renders accurate portal roles, and switches to Telugu and Hindi", () => {
    render(
      <PortalProvider>
        <SchemeFinderClient schemes={SCHEMES} categories={SCHEME_CATEGORIES} />
      </PortalProvider>
    );

    expect(
      screen.getByRole("heading", { name: /Government Scheme Finder/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/17 Schemes \(11 Central · 6 AP\)/i)).toBeInTheDocument();

    // PII search protection
    const searchBox = screen.getByLabelText(/Search schemes/i);
    fireEvent.change(searchBox, { target: { value: "1234 5678 9012" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);
    fireEvent.change(searchBox, { target: { value: "" } });

    // Eligibility matching for AP Farmer
    fireEvent.change(screen.getByLabelText("State"), {
      target: { value: "Andhra Pradesh" },
    });
    fireEvent.change(screen.getByLabelText("Occupation"), {
      target: { value: "farmer" },
    });

    expect(screen.getAllByText(/Strong Fit/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("heading", { name: /AP Annadata Sukhibhava/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Additional confirmation required/i).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Verified against official source/i).length
    ).toBeGreaterThan(0);

    // Inspect AP Deepam 2.0 details -> Beneficiary Status role & OMC related links
    fireEvent.click(screen.getByRole("button", { name: /Reset Profile & Filters/i }));
    fireEvent.change(searchBox, { target: { value: "Deepam" } });
    fireEvent.click(
      screen.getByRole("button", { name: /View Full Details|Viewing Full Details/i })
    );
    expect(
      screen.getByText(/Eligibility Assessment Breakdown/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Related Official Portals/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Indane Gas Consumer Portal \(IOCL\)/i })
    ).toBeInTheDocument();

    // Inspect AP Thalliki Vandanam (null lastVerified honest disclosure)
    fireEvent.change(searchBox, { target: { value: "Thalliki" } });
    fireEvent.click(
      screen.getByRole("button", { name: /View Full Details|Viewing Full Details/i })
    );
    expect(
      screen.getByText(/Verification date not established/i)
    ).toBeInTheDocument();

    // Switch to Telugu
    fireEvent.click(
      screen.getByRole("button", { name: /Switch interface language to Telugu/i })
    );
    expect(
      screen.getByRole("heading", { name: /ప్రభుత్వ పథకాల అన్వేషణ/i })
    ).toBeInTheDocument();

    // Switch to Hindi
    fireEvent.click(
      screen.getByRole("button", { name: /Switch interface language to Hindi/i })
    );
    expect(
      screen.getByRole("heading", { name: /सरकारी योजना खोजकर्ता/i })
    ).toBeInTheDocument();
  });

  it("renders outdated and unavailable verification statuses clearly without alarming errors", () => {
    const baseVerified = getSchemeBySlug("pm-kisan")!;
    const outdatedMock = {
      ...baseVerified,
      slug: "mock-outdated",
      name: "Mock Outdated Scheme",
      verificationStatus: "outdated" as const,
      lastVerified: "2024-01-01",
      outdatedWarning: "Superseded by newer Government Order.",
    };
    const unavailableMock = {
      ...getSchemeBySlug("ap-thalliki-vandanam")!,
      slug: "mock-unavailable",
      name: "Mock Unavailable Scheme",
      verificationStatus: "unavailable" as const,
      lastVerified: null,
    };

    render(
      <PortalProvider>
        <SchemeFinderClient schemes={[outdatedMock, unavailableMock]} />
      </PortalProvider>
    );

    expect(
      screen.getAllByText(/Information may be outdated/i).length
    ).toBeGreaterThan(0);
    expect(
      screen.getByText(/Official information currently unavailable/i)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Superseded by newer Government Order/i).length
    ).toBeGreaterThan(0);
  });

  it("moves the detail panel into the filtered list when filters exclude the previously selected scheme", () => {
    render(
      <PortalProvider>
        <SchemeFinderClient schemes={SCHEMES} categories={SCHEME_CATEGORIES} />
      </PortalProvider>
    );

    const searchBox = screen.getByLabelText(/Search schemes/i);
    fireEvent.change(searchBox, { target: { value: "Deepam" } });
    fireEvent.click(
      screen.getByRole("button", { name: /View Full Details|Viewing Full Details/i })
    );
    expect(
      screen.getByRole("heading", { level: 2, name: /AP Deepam/i })
    ).toBeInTheDocument();

    // Now clear text and filter to Central Govt -> AP Deepam (State scheme) is excluded, so detail panel must switch
    fireEvent.change(searchBox, { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: /^Central Govt$/i }));

    expect(
      screen.queryByRole("heading", { level: 2, name: /AP Deepam/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /PM-KISAN|National Scholarship|Ayushman/i })
    ).toBeInTheDocument();
  });

  it("renders up to two deduplicated valid checklist actions per scheme and handles schemes with no matching checklists cleanly", () => {
    const pmKisan = getSchemeBySlug("pm-kisan")!;
    render(
      <PortalProvider>
        <SchemeFinderClient schemes={[pmKisan]} categories={SCHEME_CATEGORIES} />
      </PortalProvider>
    );

    const topChecklistLinks = screen
      .getAllByRole("link", { name: /^Checklist:/i })
      .map((el) => el.getAttribute("href"));
    expect(topChecklistLinks).toHaveLength(2);
    expect(new Set(topChecklistLinks).size).toBe(2);

    const noChecklistScheme = {
      ...pmKisan,
      slug: "no-checklist-scheme",
      requiredDocuments: [
        { name: "Department Certificate Without Interactive Checklist", nameTe: "ప్రత్యేక పత్రం" },
      ],
    };
    render(
      <PortalProvider>
        <SchemeFinderClient schemes={[noChecklistScheme]} categories={SCHEME_CATEGORIES} />
      </PortalProvider>
    );
    expect(
      screen.getByText(/No interactive pre-built document checklist maps directly/i)
    ).toBeInTheDocument();
  });
});
