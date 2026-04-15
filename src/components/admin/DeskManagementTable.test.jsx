import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import DeskManagementTable from "./DeskManagementTable";

/* =========================
   MOCKS
   ========================= */

vi.mock("../shared/StatusBadge", () => ({
  default: ({ status }) => <span>{status}</span>,
}));

vi.mock("../../services/deskService", () => ({
  createDesk: vi.fn().mockResolvedValue({}),
  updateDesk: vi.fn().mockResolvedValue({}),
  deleteDesk: vi.fn().mockResolvedValue({}),
}));

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

/* =========================
   TEST DATA
   ========================= */

const mockDesks = [
  {
    id: 1,
    deskId: "D-01",
    floor: "1",
    zone: "OPEN",
    status: "AVAILABLE",
  },
];

/* =========================
   TESTS
   ========================= */

describe("DeskManagementTable Component", () => {

  it("renders table headers", () => {
    render(<DeskManagementTable desks={mockDesks} onRefresh={vi.fn()} />);

    expect(screen.getByText("Desk ID")).toBeTruthy();
    expect(screen.getByText("Floor")).toBeTruthy();
    expect(screen.getByText("Zone")).toBeTruthy();
    expect(screen.getByText("Status")).toBeTruthy();
    expect(screen.getByText("Actions")).toBeTruthy();
  });

  it("renders desk row data", () => {
    render(<DeskManagementTable desks={mockDesks} onRefresh={vi.fn()} />);

    expect(screen.getByText("D-01")).toBeTruthy();
    expect(screen.getByText("Floor 1")).toBeTruthy();
    expect(screen.getByText("OPEN")).toBeTruthy();
    expect(screen.getByText("AVAILABLE")).toBeTruthy();
  });

  it("renders Add Desk button", () => {
    render(<DeskManagementTable desks={mockDesks} onRefresh={vi.fn()} />);
    expect(screen.getByText("Add Desk")).toBeTruthy();
  });

  it("opens Add Desk modal when Add Desk is clicked", () => {
    render(<DeskManagementTable desks={mockDesks} onRefresh={vi.fn()} />);

    fireEvent.click(screen.getByText("Add Desk"));

    expect(screen.getByText("Add New Desk")).toBeTruthy();

    // ✅ BOTH labels & headers are allowed
    expect(screen.getAllByText("Desk ID").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Floor").length).toBeGreaterThan(0);

    expect(screen.getByText("Save")).toBeTruthy();
    expect(screen.getByText("Cancel")).toBeTruthy();
  });

  it("opens Edit Desk modal when Edit button is clicked", () => {
    render(<DeskManagementTable desks={mockDesks} onRefresh={vi.fn()} />);

    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[1]); // Edit button

    expect(screen.getByText("Edit Desk")).toBeTruthy();
    expect(screen.getByDisplayValue("D-01")).toBeTruthy();
  });

});
