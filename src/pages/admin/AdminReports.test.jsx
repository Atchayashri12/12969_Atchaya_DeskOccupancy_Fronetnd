import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import AdminReports from "./AdminReports";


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

// Mock UsageCharts
vi.mock("../../components/admin/UsageCharts", () => ({
  default: () => <div>UsageCharts</div>,
}));

// Mock booking service
vi.mock("../../services/bookingService", () => ({
  getBookingStats: vi.fn().mockResolvedValue({
    floorData: [],
    trendData: [],
  }),
}));

/* =========================
   TESTS
   ========================= */

describe("AdminReports Page", () => {

  it("renders page header and subtitle", async () => {
    render(<AdminReports />);

    // Appears in Navbar + page title
    expect(screen.getAllByText("Reports").length)
      .toBeGreaterThan(0);

    expect(
      await screen.findByText("Reports & Analytics")
    ).toBeTruthy();

    expect(
      await screen.findByText(
        "Utilization trends, peak analysis, and zone heatmaps"
      )
    ).toBeTruthy();
  });

  it("shows loader initially", async () => {
    render(<AdminReports />);
    expect(await screen.findByText("Loader")).toBeTruthy();
  });

  it("renders usage charts after data loads", async () => {
    render(<AdminReports />);
    expect(await screen.findByText("UsageCharts")).toBeTruthy();
  });

  it("renders weekly heatmap section", async () => {
    render(<AdminReports />);

    expect(
      await screen.findByText("Weekly Booking Heatmap")
    ).toBeTruthy();

    // Days header check (safe)
    expect(await screen.findByText("Mon")).toBeTruthy();
  });

  it("renders zone utilization summary table", async () => {
    render(<AdminReports />);

    expect(
      await screen.findByText("Zone Utilization Summary")
    ).toBeTruthy();

    expect(await screen.findByText("OPEN")).toBeTruthy();
    expect(await screen.findByText("QUIET")).toBeTruthy();
    expect(await screen.findByText("MEETING")).toBeTruthy();
    expect(await screen.findByText("TEAM")).toBeTruthy();
  });

});
