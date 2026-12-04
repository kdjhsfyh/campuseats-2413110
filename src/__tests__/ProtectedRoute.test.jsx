import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import { useAuth } from "../hooks/useAuth.js";

vi.mock("../hooks/useAuth.js", () => ({
  useAuth: vi.fn(),
}));

function renderProtectedRoute() {
  return render(
    <MemoryRouter initialEntries={["/orders"]}>
      <Routes>
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <p>Orders page</p>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<p>Login page</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  it("redirects guests to the login page", () => {
    useAuth.mockReturnValue({
      user: null,
      loading: false,
    });

    renderProtectedRoute();

    expect(screen.getByText("Login page")).toBeInTheDocument();
  });

  it("allows signed-in users to access the protected page", () => {
    useAuth.mockReturnValue({
      user: { uid: "test-user" },
      loading: false,
    });

    renderProtectedRoute();

    expect(screen.getByText("Orders page")).toBeInTheDocument();
  });

  it("shows loading while authentication is being checked", () => {
    useAuth.mockReturnValue({
      user: null,
      loading: true,
    });

    renderProtectedRoute();

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});
