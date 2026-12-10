import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { SaathiAiClient } from "@/components/SaathiAiClient";

describe("SaathiAiClient", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders Demo Mode status, blocks sensitive PII input, and displays sourced answers", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          answer: "**Aadhaar Card — Update Photograph**\nVisit Aadhaar Seva Kendra (₹125).",
          language: "en",
          mode: "demo-verified-kb",
          providerName: "Saathi Demo Mode (Verified Knowledge Base)",
          verificationStatus: "verified",
          verificationNote: "Verified against official portal guidelines.",
          identifiedDocSlug: "aadhaar-card",
          identifiedUpdateId: "photograph",
          sources: [
            {
              title: "myAadhaar Portal (UIDAI)",
              department: "UIDAI",
              url: "https://myaadhaar.uidai.gov.in/",
              lastVerified: "2026-12-07",
              verifiedStatus: "verified",
            },
          ],
          suggestedActions: [
            {
              label: "Open Aadhaar Card Guide",
              labelTe: "ఆధార్ కార్డ్ గైడ్",
              href: "/documents/aadhaar-card",
              kind: "guide",
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    render(
      <PortalProvider>
        <SaathiAiClient
          initialRuntimeMode="demo-verified-kb"
          initialProviderName="Saathi Demo Mode (Verified Knowledge Base)"
        />
      </PortalProvider>
    );

    expect(screen.getByText(/Demo Mode · Verified KB/i)).toBeInTheDocument();

    const input = screen.getByLabelText(/Ask Saathi AI a government services question/i);
    const submitBtn = screen.getByRole("button", { name: /Ask Saathi AI/i });

    // PII input triggers alert and disables submit
    fireEvent.change(input, { target: { value: "1234 5678 9012" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);
    expect(submitBtn).toBeDisabled();

    // Valid question submits cleanly and shows verified source + copy/clear actions
    fireEvent.change(input, { target: { value: "Can I change my Aadhaar photograph?" } });
    expect(submitBtn).not.toBeDisabled();
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/Visit Aadhaar Seva Kendra/i)).toBeInTheDocument();
    });

    expect(screen.getByRole("link", { name: /myAadhaar Portal/i })).toHaveAttribute(
      "href",
      "https://myaadhaar.uidai.gov.in/"
    );
    expect(screen.getByRole("button", { name: /Copy Answer/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Clear Chat/i }));
    expect(screen.queryByText(/Visit Aadhaar Seva Kendra/i)).not.toBeInTheDocument();
  });

  it("aborts in-flight requests on Clear Chat and renders HTTP error alerts cleanly", async () => {
    let resolveDeferred!: (res: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolveDeferred = resolve;
        })
    );

    render(
      <PortalProvider>
        <SaathiAiClient
          initialRuntimeMode="demo-verified-kb"
          initialProviderName="Saathi Demo Mode (Verified Knowledge Base)"
        />
      </PortalProvider>
    );

    const input = screen.getByLabelText(/Ask Saathi AI a government services question/i);
    const submitBtn = screen.getByRole("button", { name: /Ask Saathi AI/i });

    fireEvent.change(input, { target: { value: "Can I update my address?" } });
    fireEvent.click(submitBtn);
    expect(screen.getByText("Can I update my address?")).toBeInTheDocument();

    // Clear Chat while request is still in-flight
    fireEvent.click(screen.getByRole("button", { name: /Clear Chat/i }));
    expect(screen.queryByText("Can I update my address?")).not.toBeInTheDocument();

    // Late response settles AFTER Clear Chat -> must NOT repopulate UI
    resolveDeferred(
      new Response(
        JSON.stringify({
          answer: "Stale response that should be ignored",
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
    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1));
    expect(
      screen.queryByText(/Stale response that should be ignored/i)
    ).not.toBeInTheDocument();

    // HTTP 500 recovery displays error banner cleanly
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "Upstream unavailable" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      })
    );
    fireEvent.change(input, { target: { value: "Retry question" } });
    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/Upstream unavailable/i);
    });
  });
});
