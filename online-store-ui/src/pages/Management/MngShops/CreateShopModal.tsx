import React, { useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Button, Form, Modal } from "react-bootstrap";
import useCreateShop from "./hooks/useCreateShop";
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from "../MngStyle";

interface CreateShopModalModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
}

const CreateShopModal: React.FC<CreateShopModalModalProps> = ({
  show,
  setShow,
}) => {
  const { showToast } = useToast();
  const [shopName, setShopName] = useState("");
  const [description, setDescription] = useState("");

  const [createShop] = useCreateShop(shopName, description);

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "SHOP_EXIST") {
      showToast({
        message: `Shop with name '${shopName}' already exists.`,
        header: "Shop creation error",
        type: ToastType.ERROR,
      });
    }
    if (errors?.graphQLErrors[0]?.extensions.code === "AUTH_NOT_AUTHORIZED") {
      showToast({
        message:
          "You are not authorized to perform this action. Please log in.",
        header: "Auth Error",
        type: ToastType.WARNING,
      });
    }
    if (errors?.graphQLErrors[0]?.extensions.code === "HC0007") {
      showToast({
        message: "Unexpected Execution Error. Please try again later.",
        header: "Unexpected Execution Error",
        type: ToastType.ERROR,
      });
    }
    if (inputErrors.networkError) {
      showToast({
        message: "An error occurred. Please try again later.",
        header: "Error",
        type: ToastType.ERROR,
      });
    }
  }

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const validate = () => {
    if (shopName === "") {
      return false;
    }
    if (description === "") {
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (validate()) {
      const response = await createShop({
        variables: { shopName, description },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.createShop.result) {
          showToast({
            message: `Shop '${shopName}' created successfully!`,
            header: "Shop creation success",
            type: ToastType.SUCCESS,
          });
        }
        handleClose();
      }
    }
  };


  return (
    <>
      <Button variant="outline-light" onClick={handleShow}>
        Create Shop
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton style={modalHeadStyle}>
          <Modal.Title>Create shop</Modal.Title>
        </Modal.Header>
        <Modal.Body style={modalBodyStyle}>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Shop Name"
                autoFocus
                name="shopName"
                onChange={(event) => {
                  setShopName(event.target.value);
                }}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                onChange={(event) => {
                  setDescription(event.target.value);
                }}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={modalFooterStyle}>
          <Button variant="secondary" onClick={handleClose} style={btnCancel}>
            Cancel
          </Button>
          <Button
            disabled={!validate()}
            variant="primary"
            type="submit"
            onClick={handleCreate}
            style={btnCreate}
          >
            Create
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CreateShopModal;
