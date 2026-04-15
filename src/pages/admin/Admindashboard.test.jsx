import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import AdminDashboard from "./AdminDashboard";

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

// Mock KPI Cards
vi.mock("../../components/admin/KPICards", () => ({
  default: () => <div>KPICards</div>,
}));

// Mock Usage Charts
vi.mock("../../components/admin/UsageCharts", () => ({
  default: () => <div>UsageCharts</div>,
}));

// Mock booking service
vi.mock("../../services/bookingService", () => ({
  getBookingStats: vi.fn().mockResolvedValue({
    totalBookings: 120,
    approvedBookings: 80,
    pendingBookings: 25,
    rejectedBookings: 15,
    floorData: [],
    trendData: [],
  }),
}));

/* =========================
   TESTS
   ========================= */

describe("AdminDashboard Page", () => {

  it("renders dashboard header and subtitle", async () => {
    render(<AdminDashboard />);

    // Appears in Navbar + page title
    expect(screen.getAllByText("Admin Dashboard").length)
      .toBeGreaterThan(0);

    expect(
      await screen.findByText("Dashboard Overview")
    ).toBeTruthy();

    expect(
      await screen.findByText(
        "Real-time workspace utilization and booking metrics"
      )
    ).toBeTruthy();
  });

  it("shows loader initially", async () => {
    render(<AdminDashboard />);
    expect(await screen.findByText("Loader")).toBeTruthy();
  });

  it("renders KPI cards after data loads", async () => {
    render(<AdminDashboard />);
    expect(await screen.findByText("KPICards")).toBeTruthy();
  });

  it("renders usage charts after data loads", async () => {
    render(<AdminDashboard />);
    expect(await screen.findByText("UsageCharts")).toBeTruthy();
  });

});
