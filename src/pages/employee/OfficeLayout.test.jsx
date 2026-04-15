import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import OfficeLayout from "./OfficeLayout";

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
    connected: true,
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

// Mock desk grid
vi.mock("../../components/shared/DeskGrid", () => ({
  default: () => <div>DeskGrid</div>,
}));

// Mock loader
vi.mock("../../components/shared/Loader", () => ({
  default: ({ text }) => <div>{text || "Loader"}</div>,
}));

// Mock desk service
vi.mock("../../services/deskService", () => ({
  getAllDesks: vi.fn().mockResolvedValue([
    {
      id: 1,
      deskId: "D-01",
      status: "AVAILABLE",
    },
    {
      id: 2,
      deskId: "D-02",
      status: "OCCUPIED",
    },
  ]),
}));

/* =========================
   TESTS
   ========================= */

describe("OfficeLayout Page", () => {

  it("renders layout titles and header", async () => {
    render(<OfficeLayout />);

    expect(await screen.findByText("Office Layout")).toBeTruthy();
    expect(await screen.findByText("Select Your Desk")).toBeTruthy();
    expect(
      await screen.findByText("Click on an available (green) desk to begin booking")
    ).toBeTruthy();
  });

  it("shows loader text initially", async () => {
    render(<OfficeLayout />);

    expect(
      await screen.findByText("Loading office layout...")
    ).toBeTruthy();
  });

  it("renders desk grid after desks are loaded", async () => {
    render(<OfficeLayout />);

    expect(await screen.findByText("DeskGrid")).toBeTruthy();
  });

  it("shows live connection status", async () => {
    render(<OfficeLayout />);

    expect(await screen.findByText("Live")).toBeTruthy();
  });

  it("renders refresh button", async () => {
    render(<OfficeLayout />);

    expect(await screen.findByText("Refresh")).toBeTruthy();
  });

});
