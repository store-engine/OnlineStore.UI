import React, { useEffect } from "react";
import { Field, ViewSize } from "../../hooks/types";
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
