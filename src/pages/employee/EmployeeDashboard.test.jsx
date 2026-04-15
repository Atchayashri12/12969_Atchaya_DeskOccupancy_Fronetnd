import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import EmployeeDashboard from "./EmployeeDashboard";

/* =========================
   MOCKS
   ========================= */

// Mock router
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

// Mock WebSocket hook
vi.mock("../../hooks/useWebSocket", () => ({
  useWebSocket: () => ({
    subscribe: vi.fn(),
  }),
}));

// Mock sidebar
vi.mock("../../components/employee/EmployeeSidebar", () => ({
  default: () => <div>EmployeeSidebar</div>,
}));

// Mock navbar
vi.mock("../../components/shared/Navbar", () => ({
  default: ({ title }) => <div>{title}</div>,
}));

// Mock cards
vi.mock("../../components/employee/MyDeskCard", () => ({
  default: () => <div>MyDeskCard</div>,
}));

vi.mock("../../components/employee/BookingStatusCard", () => ({
  default: () => <div>BookingStatusCard</div>,
}));

// Mock loader
vi.mock("../../components/shared/Loader", () => ({
  default: () => <div>Loader</div>,
}));

// Mock service
vi.mock("../../services/bookingService", () => ({
  getMyBookings: vi.fn().mockResolvedValue([
    {
      id: 1,
      deskId: "D-1",
      zone: "Zone A",
      bookingDate: "2025-12-10",
      status: "PENDING",
    },
    {
      id: 2,
      deskId: "D-2",
      zone: "Zone B",
      bookingDate: "2025-12-05",
      status: "REJECTED",
    },
  ]),
}));

/* =========================
   TESTS
   ========================= */

describe("EmployeeDashboard Page", () => {

  it("renders dashboard header and greeting", async () => {
    render(<EmployeeDashboard />);

    expect(await screen.findByText("Employee Dashboard")).toBeTruthy();
    expect(await screen.findByText("Good morning 👋")).toBeTruthy();
  });

  it("renders desk and booking cards after loading", async () => {
    render(<EmployeeDashboard />);

    expect(await screen.findByText("MyDeskCard")).toBeTruthy();
    expect(await screen.findByText("BookingStatusCard")).toBeTruthy();
  });

  it("shows navigation buttons", async () => {
    render(<EmployeeDashboard />);

    expect(await screen.findByText("View Office Layout")).toBeTruthy();
  });

  it("renders booking history table", async () => {
    render(<EmployeeDashboard />);

    expect(await screen.findByText("Booking History")).toBeTruthy();
    expect(await screen.findByText("D-1")).toBeTruthy();
    expect(await screen.findByText("D-2")).toBeTruthy();
    expect(await screen.findByText("PENDING")).toBeTruthy();
    expect(await screen.findByText("REJECTED")).toBeTruthy();
  });

});
