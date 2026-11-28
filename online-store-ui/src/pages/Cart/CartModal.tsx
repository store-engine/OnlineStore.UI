import React from "react";
import { Badge, Button, ListGroup, Modal } from "react-bootstrap";
import {
  btnCancel,
  btnCreate,
  modalBodyStyle,
  modalFooterStyle,
  modalHeadStyle,
} from "../Management/MngStyle";
import { CartProduct } from "../Management/MngProducts/hooks/types";
import { useNavigate } from "react-router-dom";

interface CartModalProps {
  onClose: () => void;
  show: boolean;
  setShow: (show: boolean) => void;
}

const CartModal: React.FC<CartModalProps> = ({ show, setShow }) => {
  const navigate = useNavigate();
  const handleClose = () => setShow(false);

  const selectedroducts: CartProduct[] = localStorage.getItem("cartList")
    ? JSON.parse(localStorage.getItem("cartList") ?? "")
    : [];

  const btnOrderHandler = () => {
    navigate("/orders")
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton style={modalHeadStyle}>
        <Modal.Title>Selected products</Modal.Title>
      </Modal.Header>
      <Modal.Body style={modalBodyStyle}>
        <ListGroup variant="flush">
          {selectedroducts.map((item, index) => (
            <ListGroup.Item
              key={index}
              as="li"
              className="d-flex justify-content-between align-items-start"
            >
              <div className="ms-2 me-auto">
                <div className="fw-bold">{item.name}</div>
                {item.price}
              </div>
              <Badge bg="secondary" pill>
                Count - {item.count}
              </Badge>
              {/* <Trash
                // color="#DDE1E7"
                size={20}
                onClick={() => {
                  console.log("Delete");
                }}
              /> */}
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Modal.Body>
      <Modal.Footer style={modalFooterStyle}>
        <Button variant="secondary" onClick={handleClose} style={btnCancel}>
          Cancel
        </Button>
        <Button
          disabled={!(selectedroducts.length > 0)}
          variant="primary"
          type="submit"
          onClick={btnOrderHandler}
          style={btnCreate}
        >
          Order
        </Button>
      </Modal.Footer>
    </Modal>

    // <div className="cart-modal">
    //     <h2>Cart</h2>
    //     <ul>
    //         {cartItems.map((item, index) => (
    //             <li key={index}>{item}</li>
    //         ))}
    //     </ul>
    //     <button onClick={onClose}>Close</button>
    // </div>
  );
};

export default CartModal;
