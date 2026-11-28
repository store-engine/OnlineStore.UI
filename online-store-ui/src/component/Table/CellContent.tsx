import {
  Eye,
  Trash,
  Person,
  EyeSlash,
  Activity,
  People,
  CheckCircle,
  Circle,
} from "react-bootstrap-icons";
import { Field, FieldType, ViewSize } from "../../hooks/types";

type TableItem = Record<string, unknown> & {
  id?: string | number;
  name?: string;
};

type ImageEntry = {
  id?: string | number;
  image?: string | null;
};

const getValue = (item: TableItem, field: string): string | number | boolean => {
  const fields = field.split(".");
  let value: unknown = item;

  for (const f of fields) {
    if (typeof value !== "object" || value === null || !(f in value)) {
      return "";
    }
    value = (value as Record<string, unknown>)[f];
  }

  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  return "";
};

const getImgSize = (contentSize: ViewSize) => {
  switch (contentSize) {
    case ViewSize.SMALL:
      return "30px";
    case ViewSize.MEDIUM:
      return "50px";
    case ViewSize.LARGE:
      return "70px";
    default:
      return "50px";
  }
};

const getIconSize = (contentSize: ViewSize) => {
  switch (contentSize) {
    case ViewSize.SMALL:
      return 20;
    case ViewSize.MEDIUM:
      return 30;
    case ViewSize.LARGE:
      return 40;
    default:
      return 30;
  }
};

// const getLink = (link: string, dynamicValue: string, value: string) => {
//   return link.replace(`:${dynamicValue}`, value);
// };

const getLink = (link: string, dynamicValues: string[], value: TableItem) => {
  let newLink = link;
  dynamicValues?.forEach((dynamicValue) => {
    const rawValue = (value as Record<string, unknown>)[dynamicValue];
    const resolvedValue = typeof rawValue === "string" || typeof rawValue === "number"
      ? String(rawValue)
      : "";
    newLink = newLink.replace(`:${dynamicValue}`, resolvedValue);
  });
  return newLink;
};

const getImage = (item: TableItem, images?: ImageEntry[]) => {
  const image = images?.find((i) => String(i.id) === String(item.id))?.image;
  return image ?? "";
};

export const renderCell = (item: TableItem, column: Field, contentSize: ViewSize, isSelected: boolean = false, images?: ImageEntry[]) => {
  switch (column.type) {
    case FieldType.IMAGE: {
      const image = getImage(item, images);
      return image ? (
        <img src={image} alt={item.name ?? "product image"} width={getImgSize(contentSize)} />
      ) : (
        <></>
      );
    }
    case FieldType.TEXT:
      return getValue(item, column.field);
    case FieldType.NUMBER:
      return getValue(item, column.field);
    case FieldType.FLOAT: {
      const value = getValue(item, column.field);
      if (typeof value === "number") {
        return value.toFixed(2);
      }
      if (typeof value === "string" && value !== "") {
        return Number(value).toFixed(2);
      }
      return "";
    }
    case FieldType.BOOLEAN:
      if (getValue(item, column.field) === true) {
        switch (column.field) {
          case "isPublic":
            return <Eye color="#7B89A1" size={getIconSize(contentSize)} />;
          case "isDeleted":
            return (
              <>
                <Trash color="#7B89A1" size={getIconSize(contentSize)} />
                DELETED
              </>
            );
          case "isOwner":
            return <Person color="#7B89A1" size={getIconSize(contentSize)} />;
          default:
            return "True";
        }
      } else {
        switch (column.field) {
          case "isPublic":
            return <EyeSlash color="#7B89A1" size={getIconSize(contentSize)} />;
          case "isDeleted":
            return <Activity color="#7B89A1" size={getIconSize(contentSize)} />;
          case "isOwner":
            return <People color="#7B89A1" size={getIconSize(contentSize)} />;
          default:
            return "False";
        }
      }
    case FieldType.EMPTY:
      return <></>;
    case FieldType.CHECKBOX:
      return isSelected ? (
        <CheckCircle color="#7B89A1" size={20} />
      ) : (
        <Circle color="#7B89A1" size={20} />
      );
    case FieldType.LINK:
      return (
        <a
          href={getLink(
            column.fieldName.link,
            column.fieldName.dynamicValues,
            // column.fieldName.dynamicValue,
            item
            // item.id
          )}
        >
          {getValue(item, column.field)}
        </a>
      );
    case FieldType.COMPONENT:
        return column.component ? column.component(item) : <>asd</>;
    default:
      return "";
  }
};
