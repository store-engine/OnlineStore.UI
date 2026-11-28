import React, { useEffect } from "react";
import { Field, FieldType, ViewSize } from "../../hooks/types";
import { Card, Col, Row } from "react-bootstrap";
import {
  Activity,
  Camera,
  CheckCircle,
  Circle,
  Eye,
  EyeSlash,
  People,
  Person,
  Trash,
} from "react-bootstrap-icons";
import { cardStyle, imageStyle } from "../../pages/Management/MngStyle";

type GridItem = {
  id: string;
  image?: string | null;
  name?: string;
  isPublic?: boolean;
  isDeleted?: boolean;
  isOwner?: boolean;
  [key: string]: unknown;
};

interface GridContentProps {
  items: GridItem[];
  fields: Field[];
  selectItems?(items: string[]): void;
  contentSize?: ViewSize;
}

const normalizeId = (value: unknown): string =>
  value === undefined || value === null ? "" : String(value);

const getNestedValue = (item: GridItem, field: string): unknown => {
  const fields = field.split(".");
  let value: unknown = item;

  fields.forEach((segment) => {
    if (typeof value === "object" && value !== null && segment in value) {
      value = (value as Record<string, unknown>)[segment];
    } else {
      value = undefined;
    }
  });

  return value;
};

const GridMngProducts: React.FC<GridContentProps> = (props) => {
  const { items, fields, selectItems, contentSize } = props;
  const [selected, setSelected] = React.useState<string[]>([]);

  const onClick = (e: string) => {
    if (selected.includes(e)) {
      setSelected(selected.filter((id) => id !== e));
    } else {
      setSelected(selected.concat(e));
    }
  };

  useEffect(() => {
    if (selectItems) {
      selectItems(selected);
    }
  }, [selected, selectItems]);

  const getSizeValue = () => {
    switch (contentSize) {
      case ViewSize.SMALL:
        return 4;
      case ViewSize.MEDIUM:
        return 3;
      case ViewSize.LARGE:
        return 2;
      default:
        return 3;
    }
  };

  const getImage = (item: GridItem) => {
    const itemImage = item.image;
    return fields.find((f) => f.field === "image") && itemImage !== null && itemImage !== undefined ? (
      <Card.Img variant="top" src={itemImage} />
    ) : (
      <Camera size={120} style={imageStyle} />
    );
  };

  const getValue = (item: GridItem, field: string) => {
    return getNestedValue(item, field);
  };

  const renderScalarValue = (value: unknown) => {
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return value;
    }
    return "";
  };

  const getIconSize = () => {
    switch (contentSize) {
      case ViewSize.SMALL:
        return 30;
      case ViewSize.MEDIUM:
        return 40;
      case ViewSize.LARGE:
        return 50;
      default:
        return 40;
    }
  };

  const renderCell = (item: GridItem, field: Field) => {
    switch (field.type) {
      case FieldType.TEXT:
        return renderScalarValue(getValue(item, field.field));
      case FieldType.NUMBER:
        return renderScalarValue(getValue(item, field.field));
      case FieldType.FLOAT: {
        const value = getValue(item, field.field);
        return typeof value === "number" ? value.toFixed(2) : "0.00";
      }
      case FieldType.BOOLEAN: {
        const value = getValue(item, field.field) === true;
        if (value) {
          switch (field.field) {
            case "isPublic":
              return <Eye color="#7B89A1" size={getIconSize()} />;
            case "isDeleted":
              return (
                <>
                  <Trash color="#7B89A1" size={getIconSize()} />
                  DELETED
                </>
              );
            case "isOwner":
              return <Person color="#7B89A1" size={getIconSize()} />;
            default:
              return "True";
          }
        }

        switch (field.field) {
          case "isPublic":
            return <EyeSlash color="#7B89A1" size={getIconSize()} />;
          case "isDeleted":
            return <Activity color="#7B89A1" size={getIconSize()} />;
          case "isOwner":
            return <People color="#7B89A1" size={getIconSize()} />;
          default:
            return "False";
        }
      }
      case FieldType.EMPTY:
        return <></>;
      case FieldType.LINK:
        return (
          <a
            href={getLink(
              field.fieldName.link,
              field.fieldName.dynamicValues,
              item
            )}
          >
            {renderScalarValue(getValue(item, field.field))}
          </a>
        );
      default:
        return "";
    }
  };

  const getLink = (link: string, dynamicValues: string[], value: GridItem) => {
    let newLink = link;
    dynamicValues?.forEach((dynamicValue) => {
      const dynamicValueFromItem = getNestedValue(value, dynamicValue);
      newLink = newLink.replace(`:${dynamicValue}`, String(dynamicValueFromItem ?? ""));
    });
    return newLink;
  };

  const renderName = (item: GridItem) => {
    const field = fields.find((f) => f.field === "name");
    return field ? <Card.Title>{renderCell(item, field)}</Card.Title> : <></>;
  };

  const renderHeader = (item: GridItem) => {
    const field = fields.find((f) => f.field === "isPublic");
    return field ? <Card.Header>{renderCell(item, field)}</Card.Header> : <></>;
  };

  const renderCheckbox = (item: GridItem) => {
    const field = fields.find((f) => f.type === FieldType.CHECKBOX);
    const itemId = normalizeId(item.id);

    if (!field) {
      return <></>;
    }

    return selected.includes(itemId) ? (
      <footer className="text-muted" key={itemId} onClick={() => onClick(itemId)}>
        <CheckCircle color="#7B89A1" size={25} />
      </footer>
    ) : (
      <footer className="text-muted" key={itemId} onClick={() => onClick(itemId)}>
        <Circle color="#7B89A1" size={25} />
      </footer>
    );
  };

  return (
    <>
      <Row xs={2} md={getSizeValue()} className="g-4">
        {items.map((item) => {
          const itemId = normalizeId(item.id);

          return (
            <Col key={"col_" + itemId}>
              {renderHeader(item)}

              <Card style={cardStyle} key={"card_" + itemId}>
                {fields.find((f) => f.field === "image") ? getImage(item) : <></>}
                <Card.Body key={"body_" + itemId}>
                  {renderName(item)}
                  {fields
                    .filter(
                      (f) =>
                        f.field !== "image" &&
                        f.field !== "name" &&
                        f.field !== "isPublic"
                    )
                    .map((field) => (
                      <Card.Text key={field.field + "_" + itemId}>
                        {renderCell(item, field)}
                      </Card.Text>
                    ))}
                  {renderCheckbox(item)}
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </>
  );
};

export default GridMngProducts;
