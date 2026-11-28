import { FieldType, Field } from "../../../hooks/types";

export const fields = [
  { fieldName: { name: "" }, field: "", type: FieldType.CHECKBOX },
  { fieldName: { name: "Image" }, field: "image", type: FieldType.IMAGE },
  {
    fieldName: {
      name: "Name",
      link: "/mng/product/:id",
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
  // {
  //   columnName: { name: "Description" },
  //   field: "description",
  //   type: FieldType.TEXT,
  // },
  {
    fieldName: { name: "Price" },
    field: "price",
    type: FieldType.FLOAT,
    sorting: true,
  },
  {
    fieldName: { name: "Discount" },
    field: "discount",
    type: FieldType.NUMBER,
  },
  // { fieldName: { name: "Count" }, field: "count", type: FieldType.NUMBER },
  {
    fieldName: { name: "Public" },
    field: "isPublic",
    type: FieldType.BOOLEAN,
  },
  // {
  //   fieldName: { name: "Deleted" },
  //   field: "isDeleted",
  //   type: FieldType.BOOLEAN,
  // },
] as Field[];