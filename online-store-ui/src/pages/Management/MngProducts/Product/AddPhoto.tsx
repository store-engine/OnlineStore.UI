import React, { useState } from "react";
import { Button, Card, Form, Modal } from "react-bootstrap";
import { useToast } from "../../../../component/Notification/ToastContext";
import {
  btnCancel,
  btnCreate,
  modalBodyStyle,
  modalFooterStyle,
  modalHeadStyle,
} from "../../MngStyle";
import { ToastType } from "../../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../../services/Error/CustomGraphError";
import useAddPhoto from "../hooks/useAddPhoto";

interface AddPhotoModalProps {
  productId: string;
  show: boolean;
  setShow: (show: boolean) => void;
}

const AddPhotoModal: React.FC<AddPhotoModalProps> = ({
  productId,
  show,
  setShow,
}) => {
  const { showToast } = useToast();
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");

  const handleClose = () => {
    setImage("");
    setShow(false);
  };
  const handleShow = () => setShow(true);

  const [AddPhoto] = useAddPhoto(productId, title, image);

  const validate = () => {
    if (image === "") {
      return false;
    }
    if (title === "") {
      return false;
    }
    return true;
  };

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "PRODUCT_NOT_FOUND") {
      showToast({
        message: `Product not found.`,
        header: "Photo creation error",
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

  const handleCreate = async () => {
    if (validate()) {
        const response = await AddPhoto({
          variables: { productId, title, image },
        });

        if (response.errors) {
          showErrorToast(response.errors);
        } else {
          if (response.data?.addPhoto.result) {
            showToast({
              message: `Photo '${title}' added successfully!`,
              header: "Photo creation success",
              type: ToastType.SUCCESS,
            });
          }
          setImage("");
          handleClose();
        }
    }
  };

  const convertBase64 = (file: Blob) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);

      fileReader.onload = () => {
        resolve(fileReader.result);
      };

      fileReader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const handleFileChange = async (event: any) => {
    const file = event.target.files[0];
    const base64 = await convertBase64(file);
    setImage(base64 as string);
    // console.log(base64);
  };

  return (
    <>
      <Button variant="outline-light" onClick={handleShow}>
        Add Photo
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton style={modalHeadStyle}>
          <Modal.Title>Add Photo</Modal.Title>
        </Modal.Header>
        <Modal.Body style={modalBodyStyle}>
          <Form>
            <Form.Group controlId="formFile" className="mb-3">
              <Form.Label>Select file</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} accept=".png,.jpg,.jpeg,.webp"/>
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              {image && (
                <Card>
                  <Card.Img variant="top" src={image} />
                </Card>
              )}
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Image title"
                autoFocus
                name="title"
                onChange={(event) => {
                  setTitle(event.target.value);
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

export default AddPhotoModal;
