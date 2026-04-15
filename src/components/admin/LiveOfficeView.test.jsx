import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import LiveOfficeView from "./LiveOfficeView";

/* =========================
   MOCKS
   ========================= */

// Mock DeskSeat
vi.mock("../shared/DeskSeat", () => ({
  default: ({ desk }) => (
    <div>
      DeskSeat-{desk.deskId}
      {desk.occupiedBy && <span>{desk.occupiedBy}</span>}
    </div>
  ),
}));

// Mock ReassignmentModal
vi.mock("./ReassignmentModal", () => ({
  default: ({ booking, onClose }) => (
    <div>
      ReassignmentModal-{booking.deskId}
      <button onClick={onClose}>Close</button>
    </div>
  ),
}));

/* =========================
   TEST DATA
   ========================= */

const mockDesks = [
  {
    id: 1,
    deskId: "D-01",
    zone: "OPEN",
    status: "AVAILABLE",
  },
  {
    id: 2,
    deskId: "D-02",
    zone: "OPEN",
    status: "OCCUPIED",
  },
];

const mockBookings = [
  {
    id: 99,
    deskId: "D-02",
    status: "APPROVED",
    employeeName: "John Doe",
  },
];

/* =========================
   TESTS
   ========================= */

describe("LiveOfficeView Component", () => {

  it("renders legend items", () => {
    render(
      <LiveOfficeView
        desks={mockDesks}
        bookings={mockBookings}
        onRefresh={vi.fn()}
      />
    );

    expect(screen.getByText("Available")).toBeTruthy();
    expect(screen.getByText("Occupied")).toBeTruthy();
    expect(screen.getByText("Maintenance")).toBeTruthy();
  });

  it("renders zone sections", () => {
    render(
      <LiveOfficeView
        desks={mockDesks}
        bookings={mockBookings}
        onRefresh={vi.fn()}
      />
    );

    expect(screen.getByText("OPEN Zone")).toBeTruthy();
  });

  it("renders desks using DeskSeat component", () => {
    render(
      <LiveOfficeView
        desks={mockDesks}
        bookings={mockBookings}
        onRefresh={vi.fn()}
      />
    );

    expect(screen.getByText("DeskSeat-D-01")).toBeTruthy();
    expect(screen.getByText("DeskSeat-D-02")).toBeTruthy();
    expect(screen.getByText("John Doe")).toBeTruthy(); // occupied desk
  });

  it("shows REASSIGN button for occupied desk", () => {
    render(
      <LiveOfficeView
        desks={mockDesks}
        bookings={mockBookings}
        onRefresh={vi.fn()}
      />
    );

    expect(screen.getByText("REASSIGN")).toBeTruthy();
  });

  it("opens ReassignmentModal when REASSIGN is clicked", () => {
    render(
      <LiveOfficeView
        desks={mockDesks}
        bookings={mockBookings}
        onRefresh={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText("REASSIGN"));

    expect(screen.getByText("ReassignmentModal-D-02")).toBeTruthy();
  });

});
