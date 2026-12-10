import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { SmartChecklistClient } from "@/components/SmartChecklistClient";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n";

function renderChecklist(initialDocSlug?: string) {
  return render(
    <PortalProvider>
      <SmartChecklistClient initialDocSlug={initialDocSlug} />
    </PortalProvider>
  );
}

describe("SmartChecklistClient", () => {
  beforeEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    window.history.replaceState({}, "", "/checklist");
  });

  afterEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    window.history.replaceState({}, "", "/");
  });

  it("renders the matching checklist for passport instead of Income Certificate", () => {
    renderChecklist("passport");
    expect(
      screen.getByRole("heading", { name: /Indian Passport — Readiness/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Online Application & PSK Appointment Receipt/i)
    ).toBeInTheDocument();
  });

  it("renders a clear unavailable message for unknown document slugs", () => {
    renderChecklist("unknown-certificate-xyz");
    expect(
      screen.getByRole("heading", { name: /Checklist Unavailable/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Income Certificate — Readiness/i)).not.toBeInTheDocument();
  });

  it("updates progress bar when checklist items are toggled", () => {
    renderChecklist("voter-id");
    const progress = screen.getByRole("progressbar");
    expect(progress).toHaveAttribute("aria-valuenow", "0");

    const firstCheckbox = screen.getByRole("button", {
      name: /Form 6 Online Registration Submission/i,
    });
    fireEvent.click(firstCheckbox);
    expect(firstCheckbox).toHaveAttribute("aria-pressed", "true");
    expect(Number(progress.getAttribute("aria-valuenow"))).toBeGreaterThan(0);
  });

  it("updates Hindi state notes immediately when switching states without leaking AP MeeSeva to non-AP states", () => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "hi");
    renderChecklist("income-certificate");

    // Default state: Andhra Pradesh
    expect(screen.getByText(/AP MeeSeva/)).toBeInTheDocument();

    const stateSelect = document.getElementById(
      "checklist-state-select"
    ) as HTMLSelectElement;

    // Immediately updates to Karnataka instructions without needing form resubmit
    fireEvent.change(stateSelect, { target: { value: "Karnataka" } });
    expect(screen.getByText(/Nadakacheri/i)).toBeInTheDocument();
    expect(screen.queryByText(/AP MeeSeva/)).not.toBeInTheDocument();

    // Unsupported state fallback (Maharashtra) uses state-specific generic note, not AP MeeSeva
    fireEvent.change(stateSelect, { target: { value: "Maharashtra" } });
    expect(screen.getByText(/Maharashtra के मानक राज्य राजस्व/i)).toBeInTheDocument();
    expect(screen.queryByText(/AP MeeSeva/)).not.toBeInTheDocument();
  });

  it("synchronizes checklist with URL query changes and browser back/forward while preserving deliberate user selections", async () => {
    window.history.replaceState({}, "", "/checklist?doc=passport");
    renderChecklist("passport");
    expect(
      screen.getByRole("heading", { name: /Indian Passport — Readiness/i })
    ).toBeInTheDocument();

    // User manually generates Voter ID checklist without URL changing
    const docSelect = document.getElementById(
      "checklist-document-select"
    ) as HTMLSelectElement;
    fireEvent.change(docSelect, { target: { value: "voter-id" } });
    fireEvent.submit(docSelect.closest("form")!);
    expect(
      screen.getByRole("heading", { name: /Voter ID.*Readiness/i })
    ).toBeInTheDocument();

    // Deliberate user selection must survive state dropdown updates
    const stateSelect = document.getElementById(
      "checklist-state-select"
    ) as HTMLSelectElement;
    fireEvent.change(stateSelect, { target: { value: "Telangana" } });
    expect(
      screen.getByRole("heading", { name: /Voter ID.*Readiness/i })
    ).toBeInTheDocument();

    // Browser forward/back navigation via popstate updates active checklist
    window.history.pushState({}, "", "/checklist?doc=aadhaar-card");
    fireEvent(window, new PopStateEvent("popstate"));
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /Aadhaar Card.*Readiness/i })
      ).toBeInTheDocument();
    });

    window.history.pushState({}, "", "/checklist?doc=passport");
    fireEvent(window, new PopStateEvent("popstate"));
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /Indian Passport — Readiness/i })
      ).toBeInTheDocument();
    });
  });
});
