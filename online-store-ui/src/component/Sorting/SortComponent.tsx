import React from "react";
import { Dropdown, InputGroup } from "react-bootstrap";
import { SortDown, SortDownAlt } from "react-bootstrap-icons";
import { Field, SortDirection } from "../../hooks/types";
import {
  dropdownItem,
  dropdownToggle,
  dropdownMenu,
  dropdownName,
  dropdownIcon,
} from "../../pages/Management/MngStyle";

interface SortComponentProps {
  fields: Field[];
  setSelectedSort: React.Dispatch<
    React.SetStateAction<{ field: string; direction: SortDirection }>
  >;
  selectedSort: { field: string; direction: SortDirection };
}

const SortComponent: React.FC<SortComponentProps> = (props) => {
  const getKey = (name: string, direction: SortDirection) => {
    return `${name}_${direction}`;
  };

  const getSorting = () => {
    const sortArray: Array<{
      key: string;
      name: string;
      field: string;
      direction: SortDirection;
    }> = [];
    props.fields
      .filter((c) => c.sorting === true)
      .forEach((c) => {
        sortArray.push({
          key: getKey(c.fieldName.name, SortDirection.ASC),
          name: c.fieldName.name,
          field: c.field,
          direction: SortDirection.ASC,
        });
      });

    return sortArray;
  };

  const renderSortItems = () => {
    return getSorting().map((c) => (
      <Dropdown.Item
        key={c.key}
        onClick={() =>
          props.setSelectedSort({
            field: c.field,
            direction: c.direction,
          })
        }
        style={dropdownItem}
      >
        {c.name}
      </Dropdown.Item>
    ));
  };

  const setDirection = () => {
    const newDirection =
      props.selectedSort.direction === SortDirection.ASC
        ? SortDirection.DESC
        : SortDirection.ASC;
    props.setSelectedSort({
      field: props.selectedSort.field,
      direction: newDirection,
    });
  };

  const renderSorting = () => {
    return (
      <Dropdown>
        <Dropdown.Toggle
          variant="dark"
          id="dropdown-basic"
          style={dropdownToggle}
        >
          {props.fields
            .filter((c) => c.field === props.selectedSort.field)
            .map((c) => c.fieldName.name) + " "}
        </Dropdown.Toggle>

        <Dropdown.Menu style={dropdownMenu} variant="dark">
          {renderSortItems()}
        </Dropdown.Menu>
      </Dropdown>
    );
    // }
  };

  return (
    <InputGroup className="mb-3">
      <InputGroup.Text style={dropdownName}>Order by</InputGroup.Text>
      {renderSorting()}
      <InputGroup.Text style={dropdownIcon} onClick={setDirection}>
        {props.selectedSort.direction === SortDirection.ASC ? (
          <SortDownAlt size={22} />
        ) : (
          <SortDown size={22} />
        )}
      </InputGroup.Text>
    </InputGroup>
  );
};

export default SortComponent;
