import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import AdminLiveView from "./AdminLiveView";

/* =========================
   MOCKS
   ========================= */

// Mock Admin Sidebar
vi.mock("../../components/admin/AdminSidebar", () => ({
  default: () => <div>AdminSidebar</div>,
}));

// Mock Navbar
vi.mock("../../components/shared/Navbar", () => ({
  default: ({ title }) => <div>{title}</div>,
}));

// Mock Loader
vi.mock("../../components/shared/Loader", () => ({
  default: () => <div>Loader</div>,
}));

// Mock LiveOfficeView
vi.mock("../../components/admin/LiveOfficeView", () => ({
  default: () => <div>LiveOfficeView</div>,
}));

// Mock desk service
vi.mock("../../services/deskService", () => ({
  getAllDesks: vi.fn().mockResolvedValue([
    { id: 1, deskId: "D-01", status: "AVAILABLE" },
    { id: 2, deskId: "D-02", status: "OCCUPIED" },
  ]),
}));

// Mock booking service
vi.mock("../../services/bookingService", () => ({
  getAllBookings: vi.fn().mockResolvedValue([
    { id: 1, deskId: "D-02", status: "APPROVED" },
  ]),
}));

// Mock WebSocket hook
vi.mock("../../hooks/useWebSocket", () => ({
  useWebSocket: () => ({
    subscribe: vi.fn(),
    connected: true,
  }),
}));

/* =========================
   TESTS
   ========================= */

describe("AdminLiveView Page", () => {

  it("renders page header and subtitle", async () => {
    render(<AdminLiveView />);

    // Appears twice (Navbar + page title)
    expect(screen.getAllByText("Live Office View").length)
      .toBeGreaterThan(0);

    expect(
      await screen.findByText(
        "Real-time desk occupancy — click occupied desks to reassign"
      )
    ).toBeTruthy();
  });

  it("shows loader initially", async () => {
    render(<AdminLiveView />);
    expect(await screen.findByText("Loader")).toBeTruthy();
  });

  it("shows live connection status", async () => {
    render(<AdminLiveView />);
    expect(await screen.findByText("Live Updates Active")).toBeTruthy();
  });

  it("renders live office view after data loads", async () => {
    render(<AdminLiveView />);
    expect(await screen.findByText("LiveOfficeView")).toBeTruthy();
  });

});
