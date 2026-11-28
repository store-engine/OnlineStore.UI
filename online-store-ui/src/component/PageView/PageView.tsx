import React from "react";
import { Dropdown, InputGroup } from "react-bootstrap";
import { CardList, Grid3x2GapFill } from "react-bootstrap-icons";
import {
  dropdownItem,
  dropdownMenu,
  dropdownName,
  dropdownToggle,
  viewInputActive,
  viewInputInActive,
} from "../../pages/Management/MngStyle";
import { PageViewType, ViewSize } from "../../hooks/types";

interface PageViewProps {
  view: {
    viewSize: ViewSize;
    viewType: PageViewType;
  };
  setView: (view: { viewSize: ViewSize; viewType: PageViewType }) => void;
}

const PageView: React.FC<PageViewProps> = (props) => {
  const getName = (size: ViewSize) => {
    switch (size) {
      case ViewSize.SMALL:
        return "Small";
      case ViewSize.MEDIUM:
        return "Middle";
      case ViewSize.LARGE:
        return "Big";
      default:
        return "Middle";
    }
  };

  const renderViewSize = () => {
    return (
      <Dropdown>
        <Dropdown.Toggle
          variant="dark"
          id="dropdown-view-size"
          style={dropdownToggle}
        >
          {getName(props.view.viewSize)}
        </Dropdown.Toggle>

        <Dropdown.Menu style={dropdownMenu} variant="dark">
          <Dropdown.Item
            key={"small"}
            style={dropdownItem}
            onClick={() => props.setView({ viewSize: ViewSize.SMALL, viewType: props.view.viewType } )}
          >
            {"Small"}
          </Dropdown.Item>
          <Dropdown.Item
            key={"middle"}
            style={dropdownItem}
            onClick={() => props.setView({ viewSize: ViewSize.MEDIUM, viewType: props.view.viewType } )}
          >
            {"Middle"}
          </Dropdown.Item>
          <Dropdown.Item
            key={"big"}
            style={dropdownItem}
            onClick={() => props.setView({ viewSize: ViewSize.LARGE, viewType: props.view.viewType } )}
          >
            {"Big"}
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    );
  };

  const changeView = (viewType: PageViewType) => {
    props.setView({ viewSize: props.view.viewSize, viewType: viewType });
  }

  return (
    <InputGroup className="mb-3">
      <InputGroup.Text style={dropdownName}>View</InputGroup.Text>
      {renderViewSize()}
      <InputGroup.Text style={props.view.viewType === PageViewType.TABLE ? viewInputActive : viewInputInActive} onClick={() => changeView(PageViewType.TABLE)}>
        <CardList size={20} />
      </InputGroup.Text>
      <InputGroup.Text style={props.view.viewType === PageViewType.GRID ? viewInputActive : viewInputInActive} onClick={() => changeView(PageViewType.GRID)}>
        <Grid3x2GapFill size={20} />
      </InputGroup.Text>
    </InputGroup>
  );
};

export default PageView;
