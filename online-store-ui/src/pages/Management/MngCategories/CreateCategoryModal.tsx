import React, { useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Button, Form, Modal } from "react-bootstrap";
import useCreateCategory from "./hooks/useCreateCategory";
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from "../MngStyle";

interface CreateCategoryModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
}

const CreateCategoryModal: React.FC<CreateCategoryModalProps> = ({
  show,
  setShow,
}) => {
  const { showToast } = useToast();
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
//   const [validated, setValidated] = useState(false);

  const [createCategory] = useCreateCategory(
    categoryName,
    description
  );

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "CATEGORY_EXIST") {
        showToast({
          message: `Category with name '${categoryName}' already exists.`,
          header: "Category creation error",
          type: ToastType.WARNING,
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
    if (categoryName === "") {
      return false;
    }
    if (description === "") {
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (validate()) {
      const response = await createCategory({
        variables: { categoryName, description },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.createCategory.result) {
            showToast({
              message: `Category '${categoryName}' created successfully!`,
              header: "Category creation success",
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
        Create Category
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton style={modalHeadStyle}>
          <Modal.Title>Create Category</Modal.Title>
        </Modal.Header>
        <Modal.Body style={modalBodyStyle}>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Category name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Category Name"
                autoFocus
                name="categoryName"
                onChange={(event) => {
                    setCategoryName(event.target.value);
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

export default CreateCategoryModal;
