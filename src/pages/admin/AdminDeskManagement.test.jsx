import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import AdminDeskManagement from "./AdminDeskManagement";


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

// Mock Desk Management Table
vi.mock("../../components/admin/DeskManagementTable", () => ({
  default: ({ desks }) => (
    <div>
      DeskManagementTable
      <span data-testid="desk-count">{desks.length}</span>
    </div>
  ),
}));

// Mock desk service
vi.mock("../../services/deskService", () => ({
  getAllDesks: vi.fn().mockResolvedValue([
    { id: 1, deskId: "D-01", status: "AVAILABLE" },
    { id: 2, deskId: "D-02", status: "OCCUPIED" },
  ]),
}));

/* =========================
   TESTS
   ========================= */

describe("AdminDeskManagement Page", () => {

  it("renders page header and subtitle", async () => {
    render(<AdminDeskManagement />);

    // Appears in Navbar and page title
    expect(screen.getAllByText("Desk Management").length)
      .toBeGreaterThan(0);

    expect(
      await screen.findByText("Add, edit, and manage all office desks")
    ).toBeTruthy();
  });

  it("shows loader initially", async () => {
    render(<AdminDeskManagement />);
    expect(await screen.findByText("Loader")).toBeTruthy();
  });

  it("renders desk management table after data loads", async () => {
    render(<AdminDeskManagement />);

    expect(await screen.findByText("DeskManagementTable")).toBeTruthy();
    expect(await screen.findByTestId("desk-count")).toBeTruthy();
  });

});