export type Field = {
  fieldName: FieldName;
  field: string;
  type: FieldType;
  sorting?: boolean;
  component?: React.FC;
  keyPrefix?: string;
};

export enum FieldType {
  IMAGE = "image",
  TEXT = "text",
  NUMBER = "number",
  BOOLEAN = "boolean",
  EMPTY = "empty",
  CHECKBOX = "checkbox",
  LINK = "link",
  FLOAT = "float",
  COMPONENT = "component",
}

export type FieldName = {
  name: string;
  link: string;
  // dynamicValue: string;
  dynamicValues: Array<string>;
};

export enum SortDirection {
  ASC = "ASC",
  DESC = "DESC",
}

export enum ViewSize {
  SMALL = "small",
  MEDIUM = "medium",
  LARGE = "large",
}

export enum PageViewType {
  TABLE = "table",
  GRID = "grid",
}

export const PageSizes = [12, 24, 48];