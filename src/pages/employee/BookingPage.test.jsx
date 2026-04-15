import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import BookingPage from "./BookingPage";

// ✅ Mock router hooks
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useParams: () => ({ deskId: "D-101" }),
    useNavigate: () => vi.fn(),
  };
});

// ✅ Mock child components
vi.mock("../../components/employee/EmployeeSidebar", () => ({
  default: () => <div>EmployeeSidebar</div>,
}));

vi.mock("../../components/shared/Navbar", () => ({
  default: ({ title }) => <div>{title}</div>,
}));

// ✅ Mock DatePicker
vi.mock("react-datepicker", () => ({
  default: () => <input placeholder="DatePicker" />,
}));

// ✅ Mock services
vi.mock("../../services/deskService", () => ({
  getAllDesks: () =>
    Promise.resolve([
      {
        deskId: "D-101",
        status: "AVAILABLE",
        zone: "Zone A",
        floor: "1st Floor",
      },
    ]),
}));

vi.mock("../../services/bookingService", () => ({
  createBooking: vi.fn(),
}));

// ✅ Mock toast
vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("BookingPage", () => {
  it("renders booking page with desk details", async () => {
    render(
      <MemoryRouter>
        <BookingPage />
      </MemoryRouter>
    );

    // ✅ Assertions (safe + simple)
    expect(await screen.findByText("Book a Desk")).toBeTruthy();
    expect(await screen.findByText("Confirm Booking")).toBeTruthy();
    expect(await screen.findByText("D-101")).toBeTruthy();
    expect(await screen.findByText("Zone A")).toBeTruthy();
    expect(await screen.findByText("AVAILABLE")).toBeTruthy();
  });
});
