import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";

// ✅ Mock useAuth hook
vi.mock("../../hooks/useAuth", () => ({
  useAuth: () => ({
    login: vi.fn(),
    loading: false,
  }),
}));

// ✅ Mock react-hot-toast
vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("Login Component", () => {
  it("renders login form fields and button", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    // ✅ Simple, safe assertions
    expect(screen.getByPlaceholderText("you@company.com")).toBeTruthy();
    expect(screen.getByPlaceholderText("••••••••")).toBeTruthy();
    expect(screen.getByText("Sign In")).toBeTruthy();

expect(screen.getByText("Desk")).toBeTruthy();
expect(screen.getByText("Sync")).toBeTruthy();
  });
});
