import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FieldType, ViewSize } from "../../hooks/types";
import { renderCell } from "./CellContent";

describe("renderCell", () => {
  it("formats float values to two decimal places", () => {
    const value = renderCell(
      { price: 12.345 },
      {
        fieldName: { name: "Price", link: "", dynamicValues: [] },
        field: "price",
        type: FieldType.FLOAT,
      },
      ViewSize.MEDIUM,
      false,
      []
    );

    expect(value).toBe("12.35");
  });

  it("renders dynamic links with replaced route values", () => {
    const cell = renderCell(
      { id: "product-1", shopId: "shop-22", name: "Sample Product" },
      {
        fieldName: {
          name: "Name",
          link: "/shops/:shopId/products/:id",
          dynamicValues: ["shopId", "id"],
        },
        field: "name",
        type: FieldType.LINK,
      },
      ViewSize.MEDIUM,
      false,
      []
    );

    render(<>{cell}</>);
    const link = screen.getByRole("link", { name: "Sample Product" });
    expect(link).toHaveAttribute("href", "/shops/shop-22/products/product-1");
  });

  it("renders checkbox icon for selected rows", () => {
    const cell = renderCell(
      { id: "row-1" },
      {
        fieldName: { name: "Selection", link: "", dynamicValues: [] },
        field: "id",
        type: FieldType.CHECKBOX,
      },
      ViewSize.SMALL,
      true,
      []
    );

    const { container } = render(<>{cell}</>);
    expect(container.querySelector("svg")).not.toBeNull();
  });
});
