import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { JourneyEngineClient } from "@/components/JourneyEngineClient";
import { buildCitizenJourney } from "@/lib/journeyEngine";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";

describe("JourneyEngineClient", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("generates a 7-step journey, persists completed checkboxes across remounts, and clears cleanly", async () => {
    const knowledge = retrieveVerifiedKnowledge("I lost my PAN card.", [], "en");
    const sampleJourney = buildCitizenJourney(knowledge, "I lost my PAN card.");

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          answer: "Here is your verified PAN replacement guide.",
          language: "en",
          mode: "demo-verified-kb",
          providerName: "Saathi Demo Mode (Verified Knowledge Base)",
          verificationStatus: "verified",
          verificationNote: "Verified against Protean/UTIITSL guidelines.",
          identifiedDocSlug: "pan-card",
          identifiedUpdateId: "pan-reprint",
          sources: sampleJourney?.sources ?? [],
          suggestedActions: [],
          journey: sampleJourney,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    const { unmount } = render(
      <PortalProvider>
        <JourneyEngineClient
          initialRuntimeMode="demo-verified-kb"
          initialProviderName="Saathi Demo Mode (Verified Knowledge Base)"
        />
      </PortalProvider>
    );

    const input = screen.getByLabelText(/Describe your government service objective/i);
    const submitBtn = screen.getByRole("button", { name: /Generate Journey/i });

    // PII input guard check
    fireEvent.change(input, { target: { value: "1234 5678 9012" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);
    expect(submitBtn).toBeDisabled();

    // Valid journey submit
    fireEvent.change(input, { target: { value: "I lost my PAN card." } });
    expect(submitBtn).not.toBeDisabled();
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/0 of 7 steps completed/i)).toBeInTheDocument();
    });

    const step1Checkbox = screen.getByLabelText("Done", {
      selector: "#journey-check-step-1-requirement",
    });
    fireEvent.click(step1Checkbox);
    expect(screen.getByText(/1 of 7 steps completed/i)).toBeInTheDocument();

    // Verify localStorage persistence across component remount
    unmount();
    render(
      <PortalProvider>
        <JourneyEngineClient
          initialRuntimeMode="demo-verified-kb"
          initialProviderName="Saathi Demo Mode (Verified Knowledge Base)"
        />
      </PortalProvider>
    );

    expect(screen.getByText(/1 of 7 steps completed/i)).toBeInTheDocument();

    // Clear journey removes state from UI and localStorage
    fireEvent.click(screen.getByRole("button", { name: /Clear Journey/i }));
    expect(
      screen.getByText(/Start Your Guided 7-Step Citizen Journey/i)
    ).toBeInTheDocument();
    expect(window.localStorage.getItem("sarkaar_saathi_active_journey_v1")).toBeNull();
  });

  it("shows follow-up user turn immediately and preserves concurrent step checkbox toggles after AI resolves", async () => {
    const knowledge = retrieveVerifiedKnowledge("I lost my PAN card.", [], "en");
    const sampleJourney = buildCitizenJourney(knowledge, "I lost my PAN card.");
    window.localStorage.setItem(
      "sarkaar_saathi_active_journey_v1",
      JSON.stringify({
        journey: sampleJourney,
        completedStepIds: ["step-1-requirement"],
        followUps: [],
      })
    );

    let resolveFollowUp!: (res: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolveFollowUp = resolve;
        })
    );

    render(
      <PortalProvider>
        <JourneyEngineClient
          initialRuntimeMode="demo-verified-kb"
          initialProviderName="Saathi Demo Mode (Verified Knowledge Base)"
        />
      </PortalProvider>
    );

    expect(screen.getByText(/1 of 7 steps completed/i)).toBeInTheDocument();

    // Ask follow-up while keeping request open
    const followUpInput = screen.getByLabelText(/Ask a follow-up question/i);
    fireEvent.change(followUpInput, { target: { value: "What are the official fees?" } });
    fireEvent.submit(followUpInput.closest("form")!);

    // User follow-up message appears optimistically right away
    expect(screen.getByText("What are the official fees?")).toBeInTheDocument();

    // Concurrent checkbox toggle while AI fetch is still pending
    const step2Checkbox = screen.getByLabelText("Done", {
      selector: "#journey-check-step-2-eligibility",
    });
    fireEvent.click(step2Checkbox);
    expect(screen.getByText(/2 of 7 steps completed/i)).toBeInTheDocument();

    // Resolve follow-up AI response
    resolveFollowUp(
      new Response(
        JSON.stringify({
          answer: "Reprint fee is ₹50 inside India.",
          language: "en",
          mode: "demo-verified-kb",
          providerName: "Saathi Demo Mode",
          verificationStatus: "verified",
          verificationNote: "Verified",
          sources: [],
          suggestedActions: [],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    await waitFor(() => {
      expect(screen.getByText(/Reprint fee is ₹50/i)).toBeInTheDocument();
    });
    // Step 2 toggle MUST NOT be overwritten by stale closure!
    expect(screen.getByText(/2 of 7 steps completed/i)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("preserves saved journey progress on reload even when ?doc= launch param matches active journey", async () => {
    const knowledge = retrieveVerifiedKnowledge("PAN card", [], "en");
    const sampleJourney = buildCitizenJourney(knowledge, "PAN card");
    window.localStorage.setItem(
      "sarkaar_saathi_active_journey_v1",
      JSON.stringify({
        journey: sampleJourney,
        completedStepIds: ["step-1-requirement", "step-2-eligibility"],
        followUps: [],
      })
    );
    window.history.pushState({}, "", "/journey?doc=pan-card");

    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(
      <PortalProvider>
        <JourneyEngineClient
          initialRuntimeMode="demo-verified-kb"
          initialProviderName="Saathi Demo Mode (Verified Knowledge Base)"
        />
      </PortalProvider>
    );

    await new Promise((r) => setTimeout(r, 40));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/2 of 7 steps completed/i)).toBeInTheDocument();
    window.history.pushState({}, "", "/");
  });
});
