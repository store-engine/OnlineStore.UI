import React from "react";
import { Field, FieldType, ViewSize } from "../../hooks/types";
import { Card, Col, Row } from "react-bootstrap";
import { Camera, Cart3 } from "react-bootstrap-icons";
import { cardStyle, imageStyle } from "../../pages/Management/MngStyle";

type GridProductItem = Record<string, unknown> & {
  id?: string | number;
  shopName?: string;
  name?: string;
};

type GridImage = {
  id?: string | number;
  image?: string;
};

interface GridContentProps {
  items: GridProductItem[];
  fields: Field[];
  images?: GridImage[];
  contentSize?: ViewSize;
  addToCart?(item: GridProductItem): void;
}

const GridProducts: React.FC<GridContentProps> = (props) => {
  // const [selected, setSelected] = React.useState<string[]>([]);

  // const onClick = (e: any) => {
  //   console.log(e);

  //   if (selected.includes(e)) {
  //     setSelected(selected.filter((id) => id !== e));
  //   } else {
  //     setSelected(selected.concat(e));
  //   }
  // };

  // useEffect(() => {
  //   if (props.selectItems) {
  //     props.selectItems(selected);
  //   }
  // }, [selected]);

  //   const mainContent = () => {
  //     return (
  //       <Row xs={1} md={2} className="g-4">
  //         {Array.from({ length: 4 }).map((_, idx) => (
  //           <Col key={idx}>
  //             <Card>
  //               <Card.Img variant="top" src="holder.js/100px160" />
  //               <Card.Body>
  //                 <Card.Title>Card title</Card.Title>
  //                 <Card.Text>
  //                   This is a longer card with supporting text below as a natural
  //                   lead-in to additional content. This content is a little bit
  //                   longer.
  //                 </Card.Text>
  //               </Card.Body>
  //             </Card>
  //           </Col>
  //         ))}
  //       </Row>
  //     );
  //   };

  const getSizeValue = () => {
    switch (props.contentSize) {
      case ViewSize.SMALL:
        return 5;
      case ViewSize.MEDIUM:
        return 4;
      case ViewSize.LARGE:
        return 3;
      default:
        return 4;
    }
  };

  const getImage = (item: GridProductItem) => {
    const image = props.images?.find((i) => String(i.id) === String(item.id))?.image;

    return props.fields.find((f) => f.field === "image") && image ? (
      <Card.Img variant="top" src={image} />
    ) : (
      <Camera size={120} style={imageStyle} />
    );
  };

  const getValue = (item: GridProductItem, field: string): string | number | boolean => {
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

  // const getIconSize = () => {
  //   switch (props.contentSize) {
  //     case ViewSize.SMALL:
  //       return 30;
  //     case ViewSize.MEDIUM:
  //       return 40;
  //     case ViewSize.LARGE:
  //       return 50;
  //     default:
  //       return 40;
  //   }
  // };

  const renderCell = (item: GridProductItem, field: Field) => {
    switch (field.type) {
      case FieldType.TEXT:
      case FieldType.NUMBER:
        return getValue(item, field.field);
      case FieldType.FLOAT: {
        const value = getValue(item, field.field);
        if (typeof value === "number") {
          return value.toFixed(2);
        }
        if (typeof value === "string" && value !== "") {
          return Number(value).toFixed(2);
        }
        return "";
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
            {getValue(item, field.field)}
          </a>
        );
      default:
        return "";
    }
  };

  const getLink = (link: string, dynamicValues: string[], value: GridProductItem) => {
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

  const renderName = (item: GridProductItem) => {
    const field = props.fields.find((f) => f.field === "name");
    return field ? (
      <Card.Title>{renderCell(item, field)}</Card.Title>
    ) : (
      <></>
    );
  };

  const renderHeader = (item: GridProductItem) => {
    const field = props.fields.find((f) => f.field === "isPublic");
    return field ? (
      <Card.Header>
        {item.shopName ?? ""}
      </Card.Header>
    ) : (
      <></>
    );
  };

  // const renderCheckbox = (item: any) => {
  //   const field = props.fields.find((f) => f.type === FieldType.CHECKBOX);
  //   return field !== null ? (
  //     selected.includes(item.id) ? (
  //       <footer className="text-muted" key={item.id} onClick={() => onClick(item.id)}>
  //         <CheckCircle color="#7B89A1" size={25} />
  //       </footer>
  //     ) : (
  //       <footer className="text-muted" key={item.id} onClick={() => onClick(item.id)}>
  //         <Circle color="#7B89A1" size={25} />
  //       </footer>
  //     )
  //   ) : (
  //     <></>
  //   );
  // };

  const onAddToCart = (item: GridProductItem) => {
    if (props.addToCart) {
      props.addToCart(item);
    }
  };

  const renderBasket = (item: GridProductItem) => {
    return (
      <Cart3
        color="#7B89A1"
        key={"cart_" + String(item.id)}
        size={25}
        onClick={() => onAddToCart(item)}
      />
    );
  };

  return (
    <>
      <Row xs={2} md={getSizeValue()} className="g-4">
        {props.items.map((item) => (
          <Col key={"col_" + String(item.id)}>
            {renderHeader(item)}

            <Card style={cardStyle} key={"card_" + String(item.id)}>
              {props.fields.find((f) => f.field === "image") ? (
                getImage(item)
              ) : (
                <></>
              )}
              <Card.Body key={"body_" + String(item.id)}>
                {renderName(item)}
                {props.fields
                  .filter(
                    (f) =>
                      f.field !== "image" &&
                      f.field !== "name" &&
                      f.field !== "price"
                  )
                  .map((field) => (
                    <Card.Text key={field.field + "_" + String(item.id)}>
                      {renderCell(item, field)}
                    </Card.Text>
                  ))}
                {/* <Card.Text>
                  This is a longer card with supporting text below as a natural
                  lead-in to additional content. This content is a little bit
                  longer.
                </Card.Text> */}
                {/* <footer className="blockquote-footer">
                  Someone famous in{" "}
                  <cite title="Source Title">Source Title</cite>
                </footer> */}
                {/* {renderBasket(item)} */}
              </Card.Body>
              <Card.Footer>
                {/* <small className="text-muted">Last updated 3 mins ago</small> */}
                <Row>
                  <Col md={{ span: 8, offset: 0 }}>
                    <>
                      {renderCell(
                        item,
                        props.fields.find((f) => f.field === "price")! as Field
                      )}
                    </>
                  </Col>
                  <Col>{renderBasket(item)}</Col>
                </Row>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default GridProducts;
