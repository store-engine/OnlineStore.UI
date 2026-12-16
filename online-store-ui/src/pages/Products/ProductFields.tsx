import { Field, FieldType } from "../../hooks/types";

export const fields = [
  { fieldName: { name: "Image" }, field: "image", type: FieldType.IMAGE },
  {
    fieldName: {
      name: "Name",
      link: "/product/:id",
      dynamicValues: ["id"],
    },
    field: "name",
    type: FieldType.LINK,
    sorting: true,
  },
  {
    fieldName: { name: "Category" },
    field: "categoryName",
    type: FieldType.TEXT,
    sorting: true,
  },
  {
    fieldName: { name: "Price" },
    field: "price",
    type: FieldType.FLOAT,
    sorting: true,
  },
] as Field[];
