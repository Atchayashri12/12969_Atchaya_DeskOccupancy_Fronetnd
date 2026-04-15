import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import AdminBookingRequests from "./AdminBookingRequests";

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

// Mock BookingRequestsTable
vi.mock("../../components/admin/BookingRequestsTable", () => ({
  default: ({ bookings }) => (
    <div>
      BookingRequestsTable
      <span data-testid="booking-count">{bookings.length}</span>
    </div>
  ),
}));

// Mock bookingService
vi.mock("../../services/bookingService", () => ({
  getAllBookings: vi.fn().mockResolvedValue([
    { id: 1, status: "PENDING" },
    { id: 2, status: "APPROVED" },
    { id: 3, status: "REJECTED" },
  ]),
}));

// Mock WebSocket hook
vi.mock("../../hooks/useWebSocket", () => ({
  useWebSocket: () => ({
    subscribe: vi.fn(),
  }),
}));

/* =========================
   TESTS
   ========================= */

describe("AdminBookingRequests Page", () => {

  it("renders page header and subtitle", async () => {
    render(<AdminBookingRequests />);

    // "Booking Requests" appears more than once (Navbar + page title)
    expect(screen.getAllByText("Booking Requests").length)
      .toBeGreaterThan(0);

    expect(
      await screen.findByText(
        "Manage and respond to employee desk booking requests"
      )
    ).toBeTruthy();
  });

  it("renders all filter buttons", async () => {
    render(<AdminBookingRequests />);

    expect(await screen.findByText("ALL")).toBeTruthy();
    expect(await screen.findByText("PENDING")).toBeTruthy();
    expect(await screen.findByText("APPROVED")).toBeTruthy();
    expect(await screen.findByText("REJECTED")).toBeTruthy();
    expect(await screen.findByText("EXPIRED")).toBeTruthy();
  });

  it("renders booking table after loading", async () => {
    render(<AdminBookingRequests />);

    expect(await screen.findByText("BookingRequestsTable")).toBeTruthy();
    expect(await screen.findByTestId("booking-count")).toBeTruthy();
  });

  it("filters bookings when PENDING filter is clicked", async () => {
    render(<AdminBookingRequests />);

    fireEvent.click(await screen.findByText("PENDING"));

    expect(await screen.findByText("BookingRequestsTable")).toBeTruthy();
  });

});