import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthProvider } from "./AuthProvider";
import { useAuth } from "./AuthContext";

const AuthProbe = () => {
  const auth = useAuth();
  if (!auth) {
    return <span>missing-context</span>;
  }

  return (
    <>
      <span data-testid="auth-state">{String(auth.isAuthenticated)}</span>
      <button
        onClick={() =>
          auth.login({
            token: "token-1",
            expiration: "2026-01-01T00:00:00.000Z",
            email: "user@store.test",
            roles: "User",
          })
        }
      >
        login
      </button>
      <button onClick={() => auth.logout()}>logout</button>
    </>
  );
};

describe("AuthProvider", () => {
  it("starts unauthenticated when localStorage has no email", () => {
    localStorage.clear();
    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>
    );

    expect(screen.getByTestId("auth-state")).toHaveTextContent("false");
  });

  it("starts authenticated when localStorage contains email", () => {
    localStorage.setItem("email", "existing@store.test");
    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>
    );

    expect(screen.getByTestId("auth-state")).toHaveTextContent("true");
  });

  it("logs in and then logs out while updating localStorage", () => {
    localStorage.clear();
    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "login" }));
    expect(screen.getByTestId("auth-state")).toHaveTextContent("true");
    expect(localStorage.getItem("email")).toBe("user@store.test");
    expect(localStorage.getItem("token")).toBe("token-1");

    fireEvent.click(screen.getByRole("button", { name: "logout" }));
    expect(screen.getByTestId("auth-state")).toHaveTextContent("false");
    expect(localStorage.getItem("email")).toBeNull();
    expect(localStorage.getItem("token")).toBeNull();
  });
});
