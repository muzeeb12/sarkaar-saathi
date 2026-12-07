import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { SmartChecklistClient } from "@/components/SmartChecklistClient";

function renderChecklist(initialDocSlug?: string) {
  return render(
    <PortalProvider>
      <SmartChecklistClient initialDocSlug={initialDocSlug} />
    </PortalProvider>
  );
}

describe("SmartChecklistClient", () => {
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
});
