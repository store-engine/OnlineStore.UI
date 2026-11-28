import React, { useEffect } from "react";
import { Field, ViewSize } from "../../hooks/types";
// import {
//   Activity,
//   CheckCircle,
//   Circle,
//   Eye,
//   EyeSlash,
//   People,
//   Person,
//   Trash,
// } from "react-bootstrap-icons";
import { renderCell } from "./CellContent";

type TableRowItem = Record<string, unknown> & {
  id?: string | number;
};

type TableImage = {
  id?: string | number;
  image?: string;
};

interface TableContentProps {
  items: TableRowItem[];
  images?: TableImage[];
  columns: Field[];
  selectItems?(items: string[]): void;
  contentSize?: ViewSize;
}

const TableContent: React.FC<TableContentProps> = ({
  items,
  images,
  columns,
  selectItems,
  contentSize = ViewSize.MEDIUM,
}) => {
  const [selected, setSelected] = React.useState<string[]>([]);

  const onClick = (e: string | number) => {
    const value = String(e);
    if (selected.includes(value)) {
      setSelected(selected.filter((id) => id !== value));
    } else {
      setSelected(selected.concat(value));
    }
  };

  useEffect(() => {
    if (selectItems) {
      selectItems(selected);
    }
  }, [selected]);

  // const getValue = (item: any, field: string) => {
  //   const fields = field.split(".");
  //   let value = item;
  //   fields.forEach((f) => {
  //     value = value[f];
  //   });
  //   return value;
  // };

  // const getImgSize = () => {
  //   switch (contentSize) {
  //     case ViewSize.SMALL:
  //       return "30px";
  //     case ViewSize.MEDIUM:
  //       return "50px";
  //     case ViewSize.LARGE:
  //       return "70px";
  //     default:
  //       return "50px";
  //   }
  // };

  // const getIconSize = () => {
  //   switch (contentSize) {
  //     case ViewSize.SMALL:
  //       return 20;
  //     case ViewSize.MEDIUM:
  //       return 30;
  //     case ViewSize.LARGE:
  //       return 40;
  //     default:
  //       return 30;
  //   }
  // };

  // const renderCell = (item: any, column: Field) => {
  //   switch (column.type) {
  //     case FieldType.IMAGE:
  //       return getValue(item, column.field) === null ? (
  //         <></>
  //       ) : (
  //         <img src={item[column.field]} alt={item.name} width={getImgSize()} />
  //       );
  //     case FieldType.TEXT:
  //       return getValue(item, column.field);
  //     case FieldType.NUMBER:
  //       return getValue(item, column.field);
  //     case FieldType.FLOAT:
  //       return getValue(item, column.field).toFixed(2);
  //     case FieldType.BOOLEAN:
  //       if (getValue(item, column.field) === true) {
  //         switch (column.field) {
  //           case "isPublic":
  //             return <Eye color="#7B89A1" size={getIconSize()} />;
  //           case "isDeleted":
  //             return (
  //               <>
  //                 <Trash color="#7B89A1" size={getIconSize()} />
  //                 DELETED
  //               </>
  //             );
  //           case "isOwner":
  //             return <Person color="#7B89A1" size={getIconSize()} />;
  //           default:
  //             return "True";
  //         }
  //       } else {
  //         switch (column.field) {
  //           case "isPublic":
  //             return <EyeSlash color="#7B89A1" size={getIconSize()} />;
  //           case "isDeleted":
  //             return <Activity color="#7B89A1" size={getIconSize()} />;
  //           case "isOwner":
  //             return <People color="#7B89A1" size={getIconSize()} />;
  //           default:
  //             return "False";
  //         }
  //       }
  //     case FieldType.EMPTY:
  //       return <></>;
  //     case FieldType.CHECKBOX:
  //       return selected.includes(item.id) ? (
  //         <CheckCircle color="#7B89A1" size={20} />
  //       ) : (
  //         <Circle color="#7B89A1" size={20} />
  //       );
  //     case FieldType.LINK:
  //       return (
  //         <a
  //           href={getLink(
  //             column.fieldName.link,
  //             column.fieldName.dynamicValue,
  //             item.id
  //           )}
  //         >
  //           {getValue(item, column.field)}
  //         </a>
  //       );
  //     default:
  //       return "";
  //   }
  // };

  // const getLink = (link: string, dynamicValue: string, value: string) => {
  //   return link.replace(`:${dynamicValue}`, value);
  // };

  return (
    <table className="custom-table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.field}>{column.fieldName.name}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={String(item.id)} onClick={() => onClick(item.id ?? "")}>
            {columns.map((column) => (
              <td key={column.field}>{renderCell(item, column, contentSize, selected.includes(String(item.id ?? "")), images)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableContent;
