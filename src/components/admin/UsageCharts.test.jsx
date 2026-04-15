import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import UsageCharts from "./UsageCharts";

/* =========================
   MOCK RECHARTS (REQUIRED)
   ========================= */

vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }) => (
    <div data-testid="responsive-container">{children}</div>
  ),
  BarChart: ({ children }) => <div>{children}</div>,
  LineChart: ({ children }) => <div>{children}</div>,
  Bar: () => <div>Bar</div>,
  Line: () => <div>Line</div>,
  XAxis: () => <div>XAxis</div>,
  YAxis: () => <div>YAxis</div>,
  Tooltip: () => <div>Tooltip</div>,
  CartesianGrid: () => <div>Grid</div>,
}));

/* =========================
   TEST DATA
   ========================= */

const mockFloorData = [
  { floor: "1", occupied: 10, available: 5 },
  { floor: "2", occupied: 8, available: 7 },
];

const mockTrendData = [
  { date: "2025-12-01", bookings: 15 },
  { date: "2025-12-02", bookings: 22 },
];

/* =========================
   TESTS
   ========================= */

describe("UsageCharts Component", () => {

  it("renders Floor-wise Utilization chart title", () => {
    render(
      <UsageCharts
        floorData={mockFloorData}
        trendData={mockTrendData}
      />
    );

    expect(
      screen.getByText("Floor-wise Utilization")
    ).toBeTruthy();
  });

  it("renders Daily Booking Trend chart title", () => {
    render(
      <UsageCharts
        floorData={mockFloorData}
        trendData={mockTrendData}
      />
    );

    expect(
      screen.getByText("Daily Booking Trend")
    ).toBeTruthy();
  });

  it("renders two chart containers", () => {
    render(
      <UsageCharts
        floorData={mockFloorData}
        trendData={mockTrendData}
      />
    );

    expect(
      screen.getAllByTestId("responsive-container").length
    ).toBe(2);
  });

});