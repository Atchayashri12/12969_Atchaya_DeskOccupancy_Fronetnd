import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BookingStatus from "./BookingStatus";

// ✅ Mock child components
vi.mock("../../components/employee/EmployeeSidebar", () => ({
  default: () => <div>EmployeeSidebar</div>,
}));

vi.mock("../../components/shared/Navbar", () => ({
  default: ({ title }) => <div>{title}</div>,
}));

vi.mock("../../components/employee/BookingStatusCard", () => ({
  default: ({ booking }) => <div>BookingStatusCard {booking.id}</div>,
}));

vi.mock("../../components/shared/StatusBadge", () => ({
  default: ({ status }) => <span>{status}</span>,
}));

vi.mock("../../components/shared/Loader", () => ({
  default: () => <div>Loader</div>,
}));

// ✅ Mock services
vi.mock("../../services/bookingService", () => ({
  getMyBookings: vi.fn().mockResolvedValue([
    {
      id: 1,
      deskId: "D-01",
      zone: "Zone A",
      bookingDate: "2025-12-10",
      status: "PENDING",
    },
    {
      id: 2,
      deskId: "D-02",
      zone: "Zone B",
      bookingDate: "2025-12-01",
      status: "REJECTED",
    },
  ]),
  cancelBooking: vi.fn(),
}));

// ✅ Mock utils
vi.mock("../../utils/dateUtils", () => ({
  formatDate: () => "10 Dec 2025",
}));

// ✅ Mock toast
vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("BookingStatus Page", () => {

  it("renders page titles and layout", async () => {
    render(<BookingStatus />);

    expect(await screen.findByText("My Bookings")).toBeTruthy();
    expect(await screen.findByText("Booking Status")).toBeTruthy();
    expect(await screen.findByText("Track your current and past desk bookings")).toBeTruthy();
  });

  it("shows active booking section when active booking exists", async () => {
    render(<BookingStatus />);

    expect(await screen.findByText("Active Request")).toBeTruthy();
    expect(await screen.findByText("BookingStatusCard 1")).toBeTruthy();
  });

  it("renders booking history table", async () => {
    render(<BookingStatus />);

    expect(await screen.findByText("History")).toBeTruthy();
    expect(await screen.findByText("D-01")).toBeTruthy();
    expect(await screen.findByText("D-02")).toBeTruthy();
    expect(await screen.findByText("PENDING")).toBeTruthy();
    expect(await screen.findByText("REJECTED")).toBeTruthy();
  });

  it("renders cancel button for pending booking", async () => {
    render(<BookingStatus />);

    expect(await screen.findByText("Cancel Request")).toBeTruthy();
  });

});
