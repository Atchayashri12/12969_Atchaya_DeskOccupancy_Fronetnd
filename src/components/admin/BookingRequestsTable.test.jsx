import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BookingRequestsTable from "./BookingRequestsTable";

/* =========================
   MOCKS
   ========================= */

// Mock StatusBadge
vi.mock("../shared/StatusBadge", () => ({
  default: ({ status }) => <span>{status}</span>,
}));

// Mock CountdownTimer
vi.mock("../shared/CountDownTimer", () => ({
  default: () => <span>CountdownTimer</span>,
}));

// Mock booking service
vi.mock("../../services/bookingService", () => ({
  approveBooking: vi.fn().mockResolvedValue({}),
  rejectBooking: vi.fn().mockResolvedValue({}),
}));

// Mock toast
vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

/* =========================
   TEST DATA
   ========================= */

const mockBookings = [
  {
    id: 1,
    employeeName: "John Doe",
    employeeEmail: "john@company.com",
    deskId: "D-101",
    zone: "OPEN",
    bookingDate: "2025-12-10",
    createdAt: "2025-12-09T08:00:00",
    status: "PENDING",
  },
];

/* =========================
   TESTS
   ========================= */

describe("BookingRequestsTable Component", () => {

  it("renders table headers", () => {
    render(<BookingRequestsTable bookings={[]} onRefresh={vi.fn()} />);

    expect(screen.getByText("Employee")).toBeTruthy();
    expect(screen.getByText("Desk")).toBeTruthy();
    expect(screen.getByText("Zone")).toBeTruthy();
    expect(screen.getByText("Date")).toBeTruthy();
    expect(screen.getByText("Status")).toBeTruthy();
    expect(screen.getByText("Actions")).toBeTruthy();
  });

  it("shows 'No booking requests' when there are no bookings", () => {
    render(<BookingRequestsTable bookings={[]} onRefresh={vi.fn()} />);

    expect(screen.getByText("No booking requests")).toBeTruthy();
  });

  it("renders booking row details", () => {
    render(
      <BookingRequestsTable bookings={mockBookings} onRefresh={vi.fn()} />
    );

    expect(screen.getByText("John Doe")).toBeTruthy();
    expect(screen.getByText("john@company.com")).toBeTruthy();
    expect(screen.getByText("D-101")).toBeTruthy();
    expect(screen.getByText("OPEN")).toBeTruthy();
    expect(screen.getByText("PENDING")).toBeTruthy();
  });

  it("renders Approve and Reject buttons for pending bookings", () => {
    render(
      <BookingRequestsTable bookings={mockBookings} onRefresh={vi.fn()} />
    );

    expect(screen.getByText("Approve")).toBeTruthy();
    expect(screen.getByText("Reject")).toBeTruthy();
  });

  it("opens reject modal when Reject button is clicked", () => {
    render(
      <BookingRequestsTable bookings={mockBookings} onRefresh={vi.fn()} />
    );

    fireEvent.click(screen.getByText("Reject"));

    expect(screen.getByText("Reject Booking")).toBeTruthy();
    expect(screen.getByText("Confirm Reject")).toBeTruthy();
    expect(screen.getByText("Cancel")).toBeTruthy();
  });

});