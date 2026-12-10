import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { OfficeLocatorClient } from "@/components/OfficeLocatorClient";
import { OFFICES } from "@/data/offices";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n";

describe("OfficeLocatorClient", () => {
  beforeEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  });

  afterEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  });

  it("updates district map labels accurately, distinguishes unverified entries, exposes official locators, and switches to Hindi cleanly", async () => {
    render(
      <PortalProvider>
        <OfficeLocatorClient offices={OFFICES} />
      </PortalProvider>
    );

    // Explicitly labels sample entries as unverified illustrative data
    expect(
      screen.getByText(/Unverified Sample Directory Notice/i)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Unverified Illustrative Data/i).length
    ).toBeGreaterThan(0);

    // Default Nellore shows Nellore map labels
    expect(screen.getByText(/ATMAKUR CORRIDOR/i)).toBeInTheDocument();
    expect(screen.getByText(/NELLORE REGION/i)).toBeInTheDocument();

    // Switching to Tirupati must remove all hardcoded Nellore SVG corridor/river labels from the map
    const districtSelect = document.getElementById(
      "office-district-select"
    ) as HTMLSelectElement;
    fireEvent.change(districtSelect, { target: { value: "Tirupati" } });
    const mapRegion = screen.getByRole("region", { name: "Interactive Office Map" });
    expect(within(mapRegion).queryByText(/NELLORE/i)).not.toBeInTheDocument();
    expect(within(mapRegion).queryByText(/ATMAKUR CORRIDOR/i)).not.toBeInTheDocument();
    expect(within(mapRegion).queryByText(/Pennar Basin/i)).not.toBeInTheDocument();
    expect(within(mapRegion).getByText(/TIRUPATI REGION/i)).toBeInTheDocument();

    // Reliable verified official discovery portals remain linked
    expect(
      screen.getByRole("link", { name: /National CSC Locator/i })
    ).toHaveAttribute("href", "https://locator.csccloud.in/");
    expect(
      screen.getByRole("link", { name: /UIDAI Bhuvan Aadhaar Seva Kendra Locator/i })
    ).toHaveAttribute("href", "https://bhuvan-app3.nrsc.gov.in/aadhaar/");

    // PII search guard
    const searchInput = document.getElementById(
      "office-search-input"
    ) as HTMLInputElement;
    fireEvent.change(searchInput, { target: { value: "1234 5678 9012" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);
    fireEvent.change(searchInput, { target: { value: "" } });

    // Switch district to All Districts + empty fallback state
    fireEvent.change(districtSelect, { target: { value: "All Districts" } });
    expect(within(mapRegion).queryByText(/ATMAKUR CORRIDOR/i)).not.toBeInTheDocument();
    expect(screen.getByText(/12/i)).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "zzzz-nonexistent-office" } });
    expect(screen.getByText(/0 /)).toBeInTheDocument();
    expect(
      screen.getByText(/No verified local office matches your current filter/i)
    ).toBeInTheDocument();

    // Switch office type and verify lazy Hindi translation bundle loads cleanly
    fireEvent.change(searchInput, { target: { value: "" } });
    const typeSelect = document.getElementById(
      "office-type-select"
    ) as HTMLSelectElement;
    fireEvent.change(typeSelect, { target: { value: "MeeSeva Centre" } });
    expect(screen.getAllByText(/MeeSeva/i).length).toBeGreaterThan(0);

    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "hi");
    window.dispatchEvent(new Event("sarkaar-saathi-lang-change"));
    await waitFor(() => {
      expect(screen.getAllByText(/मीसेवा केंद्र/i).length).toBeGreaterThan(0);
    });
  });
});
