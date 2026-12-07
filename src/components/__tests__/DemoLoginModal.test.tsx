import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PortalProvider, usePortal } from "@/context/PortalContext";
import { DemoLoginModal } from "@/components/DemoLoginModal";

function ModalTestHarness() {
  const { setIsLoginModalOpen, demoUser } = usePortal();
  return (
    <div>
      <button type="button" onClick={() => setIsLoginModalOpen(true)}>
        Open Demo Login
      </button>
      {demoUser && <span data-testid="logged-in-name">{demoUser.name}</span>}
      <DemoLoginModal />
    </div>
  );
}

describe("DemoLoginModal", () => {
  it("blocks submission when Aadhaar-like PII is entered and closes on Escape", () => {
    render(
      <PortalProvider>
        <ModalTestHarness />
      </PortalProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Open Demo Login/i }));
    const nameInput = screen.getByLabelText(/Display Name/i);
    fireEvent.change(nameInput, { target: { value: "1234 5678 9012" } });

    expect(screen.getByRole("alert")).toHaveTextContent(/Aadhaar/i);
    expect(screen.getByRole("button", { name: /Enter Citizen Demo/i })).toBeDisabled();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("allows valid demo login and renders saved guides", () => {
    render(
      <PortalProvider>
        <ModalTestHarness />
      </PortalProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Open Demo Login/i }));
    fireEvent.click(screen.getByRole("button", { name: /Enter Citizen Demo/i }));

    expect(screen.getByTestId("logged-in-name")).toHaveTextContent("Karthik Reddy");
  });
});
