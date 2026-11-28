import React from "react";
import { ButtonGroup, Button } from "react-bootstrap";
import { People, Eye, EyeSlash, Trash, Pen, PersonPlusFill, PersonDashFill } from "react-bootstrap-icons";
import { btnMenu } from "../../pages/Management/MngStyle";

interface TableMenuProps {
  onDelete?: () => void;
  onHide?: () => void;
  onPublic?: () => void;
  onShare?: () => void;
  onEdit?: () => void;
  onAddMngRole?: () => void;
  onRemoveMngRole?: () => void;
}

const TableMenu: React.FC<TableMenuProps> = (props) => {
  const handleAddMngRole = () => {
    if (props.onAddMngRole) {
      props.onAddMngRole();
    }
  };
  const handleRemoveMngRole = () => {
    if (props.onRemoveMngRole) {
      props.onRemoveMngRole();
    }
  };
  const handleDelete = () => {
    if (props.onDelete) {
      props.onDelete();
    }
  };

  const handleHide = () => {
    if (props.onHide) {
      props.onHide();
    }
  };

  const handlePublic = () => {
    if (props.onPublic) {
      props.onPublic();
    }
  };

  const handleShare = () => {
    if (props.onShare) {
      props.onShare();
    }
  };

  const handleEdit = () => {
    if (props.onEdit) {
      props.onEdit();
    }
  };

  return (
    <ButtonGroup>
      {props.onEdit ? (
        <Button style={btnMenu} onClick={handleEdit}>
          <Pen color="#DDE1E7" size={30} />
        </Button>
      ) : (
        <></>
      )}
      {props.onAddMngRole ? (
        <Button style={btnMenu} onClick={handleAddMngRole}>
          <PersonPlusFill color="#DDE1E7" size={30} />
        </Button>
      ) : (
        <></>
      )}
      {props.onRemoveMngRole ? (
        <Button style={btnMenu} onClick={handleRemoveMngRole}>
          <PersonDashFill color="#DDE1E7" size={30} />
        </Button>
      ) : (
        <></>
      )}
      {props.onShare ? (
        <Button style={btnMenu} onClick={handleShare}>
          <People color="#DDE1E7" size={30} />
        </Button>
      ) : (
        <></>
      )}
      {props.onPublic ? (
        <Button style={btnMenu} onClick={handlePublic}>
          <Eye color="#DDE1E7" size={30} />
        </Button>
      ) : (
        <></>
      )}

      {props.onHide ? (
        <Button style={btnMenu} onClick={handleHide}>
          <EyeSlash color="#DDE1E7" size={30} />
        </Button>
      ) : (
        <></>
      )}

      {props.onDelete ? (
        <Button style={btnMenu} onClick={handleDelete}>
          <Trash
            color="#DDE1E7"
            size={30}
            // onClick={() => {
            //   console.log("DeleteER");
            // }}
          />
        </Button>
      ) : (
        <></>
      )}
    </ButtonGroup>
  );
};

export default TableMenu;
