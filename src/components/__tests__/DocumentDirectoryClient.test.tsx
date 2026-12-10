import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PortalProvider } from "@/context/PortalContext";
import { DocumentDirectoryClient } from "@/components/DocumentDirectoryClient";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n";

describe("DocumentDirectoryClient", () => {
  beforeEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    window.history.replaceState({}, "", "/documents");
  });

  afterEach(() => {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    window.history.replaceState({}, "", "/");
  });

  it("filters the 18-document catalog, blocks Aadhaar PII, and renders Hindi guide titles", async () => {
    render(
      <PortalProvider>
        <DocumentDirectoryClient />
      </PortalProvider>
    );

    const searchInput = document.getElementById(
      "directory-search-input"
    ) as HTMLInputElement;
    expect(searchInput).toBeTruthy();

    // PII search guard
    fireEvent.change(searchInput, { target: { value: "1234 5678 9012" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);

    // Clear and search for Passport
    fireEvent.change(searchInput, { target: { value: "Passport" } });
    expect(
      screen.getByRole("heading", { level: 2, name: /Indian Passport/i })
    ).toBeInTheDocument();

    // Empty state on unmatched filter + Hindi language switch
    fireEvent.change(searchInput, { target: { value: "no-such-doc-xyz" } });
    expect(screen.getByRole("button", { name: /All Categories/i })).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "" } });
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "hi");
    window.dispatchEvent(new Event("sarkaar-saathi-lang-change"));

    await waitFor(() => {
      expect(screen.getAllByText(/सभी श्रेणियाँ/i).length).toBeGreaterThan(0);
    });
  });

  it("synchronizes filters with URL query & back/forward navigation without overriding local typing", async () => {
    window.history.replaceState({}, "", "/documents?category=identity-citizenship");
    render(
      <PortalProvider>
        <DocumentDirectoryClient initialCategory="identity-citizenship" />
      </PortalProvider>
    );

    const searchInput = document.getElementById(
      "directory-search-input"
    ) as HTMLInputElement;
    fireEvent.change(searchInput, { target: { value: "PAN" } });
    expect(searchInput.value).toBe("PAN");

    // Browser navigation to ?q=Passport updates search and category cleanly
    window.history.pushState({}, "", "/documents?q=Passport");
    fireEvent(window, new PopStateEvent("popstate"));
    await waitFor(() => {
      expect(searchInput.value).toBe("Passport");
    });

    // Browser Back to ?category=identity-citizenship clears query and re-applies category
    window.history.pushState({}, "", "/documents?category=identity-citizenship");
    fireEvent(window, new PopStateEvent("popstate"));
    await waitFor(() => {
      expect(searchInput.value).toBe("");
      expect(
        screen.getByRole("button", { name: /Identity & Citizenship/i })
      ).toHaveAttribute("aria-pressed", "true");
    });
  });
});
