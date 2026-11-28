import React from "react";
import { Dropdown, InputGroup } from "react-bootstrap";
import {
  dropdownItem,
  dropdownMenu,
  dropdownName,
  dropdownToggle,
} from "../../pages/Management/MngStyle";

interface PageSizeMenuProps {
  pageSize: number;
  pageSizes: number[];
  onChange: (pageSize: number) => void;
}

export const pageSize = {
  backgroundColor: "#7B89A1",
};

const PageSizeMenu: React.FC<PageSizeMenuProps> = ({
  pageSize,
  pageSizes,
  onChange,
}) => {
  return (
    <InputGroup className="mb-3">
      <InputGroup.Text style={dropdownName}>Page Size </InputGroup.Text>
      <Dropdown>
        <Dropdown.Toggle
          variant="dark"
          id="dropdown-basic"
          style={dropdownToggle}
        >
          {pageSize}
        </Dropdown.Toggle>

        <Dropdown.Menu style={dropdownMenu} variant="dark">
          {pageSizes.map((size) => (
            <Dropdown.Item
              key={size}
              onClick={() => onChange(size)}
              style={dropdownItem}
            >
              {size}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </InputGroup>
  );
};

export default PageSizeMenu;
