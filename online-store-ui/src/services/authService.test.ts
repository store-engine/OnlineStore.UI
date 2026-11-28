import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isTokenExpired } from "./authService";

describe("isTokenExpired", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns true when no expiration is stored", () => {
    expect(isTokenExpired()).toBe(true);
  });

  it("returns false for a future expiration", () => {
    localStorage.setItem("expiration", "2026-01-02T00:00:00.000Z");
    expect(isTokenExpired()).toBe(false);
  });

  it("returns true for a past expiration", () => {
    localStorage.setItem("expiration", "2025-12-31T23:59:59.000Z");
    expect(isTokenExpired()).toBe(true);
  });
});
