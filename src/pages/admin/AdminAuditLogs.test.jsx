import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import AdminAuditLogs from "./AdminAuditLogs";



vi.mock("../../components/admin/AdminSidebar", () => ({
  default: () => <div>AdminSidebar</div>,
}));

// Mock navbar
vi.mock("../../components/shared/Navbar", () => ({
  default: ({ title }) => <div>{title}</div>,
}));

// Mock loader
vi.mock("../../components/shared/Loader", () => ({
  default: () => <div>Loader</div>,
}));

// Mock api
vi.mock("../../services/api", () => ({
  default: {
    get: vi.fn().mockResolvedValue({
      data: [
        {
          id: 1,
          action: "APPROVED",
          details: "Booking approved",
          performedBy: "admin@desk.com",
          timestamp: "2025-12-10T10:00:00",
        },
        {
          id: 2,
          action: "REJECTED",
          details: "Booking rejected",
          performedBy: "admin2@desk.com",
          timestamp: "2025-12-09T09:00:00",
        },
      ],
    }),
  },
}));

// Mock date utils
vi.mock("../../utils/dateUtils", () => ({
  formatDateTime: () => "10 Dec 2025, 10:00 AM",
}));

/* =========================
   TESTS
   ========================= */

describe("AdminAuditLogs Page", () => {

  it("renders page header and titles", async () => {
    render(<AdminAuditLogs />);

    // ✅ Audit Logs appears multiple times
    expect(screen.getAllByText("Audit Logs").length).toBeGreaterThan(0);

    expect(
      await screen.findByText("Immutable record of all system actions")
    ).toBeTruthy();
  });

  it("renders audit log entries", async () => {
    render(<AdminAuditLogs />);

    expect(await screen.findByText("APPROVED")).toBeTruthy();
    expect(await screen.findByText("REJECTED")).toBeTruthy();

    expect(
      await screen.findByText((text) => text.includes("Booking approved"))
    ).toBeTruthy();

    expect(
      await screen.findByText((text) => text.includes("Booking rejected"))
    ).toBeTruthy();
  });

  it("filters logs based on search input", async () => {
    render(<AdminAuditLogs />);

    const input = await screen.findByPlaceholderText(
      "Search by action or user..."
    );
    fireEvent.change(input, { target: { value: "approved" } });

    expect(screen.getByText("APPROVED")).toBeTruthy();
  });

  it("shows no logs found when search has no match", async () => {
    render(<AdminAuditLogs />);

    const input = await screen.findByPlaceholderText(
      "Search by action or user..."
    );
    fireEvent.change(input, { target: { value: "unknown" } });

    // ✅ REQUIRED assertion
    expect(await screen.findByText("No logs found")).toBeTruthy();
  });

});
