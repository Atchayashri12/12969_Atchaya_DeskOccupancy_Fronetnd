import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

describe("AdminSidebar Component", () => {
  it("should render admin sidebar links", () => {
    render(
      <MemoryRouter>
        <AdminSidebar />
      </MemoryRouter>
    );

    expect(screen.getByText("Dashboard")).toBeTruthy();
    expect(screen.getByText("Booking Requests")).toBeTruthy();
    expect(screen.getByText("Desk Management")).toBeTruthy();
    expect(screen.getByText("Live Office View")).toBeTruthy();
    expect(screen.getByText("Reports")).toBeTruthy();
    expect(screen.getByText("Audit Logs")).toBeTruthy();
  });
});
