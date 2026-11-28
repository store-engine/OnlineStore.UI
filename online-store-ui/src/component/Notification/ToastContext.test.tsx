import { renderHook } from "@testing-library/react";
import { PropsWithChildren } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToastContext, useToast } from "./ToastContext";

describe("useToast", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("throws when used outside of provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useToast())).toThrow(
      "useToast must be used within a ToastProvider"
    );
  });

  it("returns context value when wrapped in provider", () => {
    const showToast = vi.fn();
    const wrapper = ({ children }: PropsWithChildren) => (
      <ToastContext.Provider value={{ showToast }}>
        {children}
      </ToastContext.Provider>
    );

    const { result } = renderHook(() => useToast(), { wrapper });
    result.current.showToast({
      message: "done",
      header: "ok",
    });

    expect(showToast).toHaveBeenCalledWith({
      message: "done",
      header: "ok",
    });
  });
});
