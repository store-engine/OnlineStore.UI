import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PageSizeMenu from "./PageSizeMenu";

describe("PageSizeMenu", () => {
  it("renders selected page size", () => {
    render(
      <PageSizeMenu pageSize={24} pageSizes={[12, 24, 48]} onChange={vi.fn()} />
    );

    expect(screen.getAllByRole("button", { name: "24" })[0]).toBeInTheDocument();
  });

  it("calls onChange with selected size", () => {
    const onChange = vi.fn();
    render(
      <PageSizeMenu pageSize={12} pageSizes={[12, 24, 48]} onChange={onChange} />
    );

    fireEvent.click(screen.getAllByRole("button", { name: "12" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "48" }));

    expect(onChange).toHaveBeenCalledWith(48);
  });
});
