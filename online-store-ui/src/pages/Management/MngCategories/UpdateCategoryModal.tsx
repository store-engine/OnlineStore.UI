import React, { useState, useEffect } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Button, Form, Modal } from "react-bootstrap";
import useUpdateCategory from "./hooks/useUpdateCategory";
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from "../MngStyle";

interface UpdateCategoryModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
  categoryId: string;
  currentName: string;
  currentDescription: string;
}

const UpdateCategoryModal: React.FC<UpdateCategoryModalProps> = ({
  show,
  setShow,
  categoryId,
  currentName,
  currentDescription,
}) => {
  const { showToast } = useToast();
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const [updateCategory] = useUpdateCategory();

  // Reset form when modal opens with current values
  useEffect(() => {
    if (show) {
      setCategoryName(currentName);
      setDescription(currentDescription);
    }
  }, [show, currentName, currentDescription]);

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "CATEGORY_EXIST") {
      showToast({
        message: `Category with name '${categoryName}' already exists.`,
        header: "Category update error",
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

  const handleClose = () => {
    setShow(false);
    // Reset form
    setCategoryName("");
    setDescription("");
  };

  const validate = () => {
    if (categoryName === "") {
      return false;
    }
    if (description === "") {
      return false;
    }
    return true;
  };

  const handleUpdate = async () => {
    if (validate()) {
      const response = await updateCategory({
        variables: { 
          request: { 
            id: categoryId, 
            name: categoryName, 
            description: description 
          } 
        },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.updateCategory.result) {
          showToast({
            message: `Category '${categoryName}' updated successfully!`,
            header: "Category update success",
            type: ToastType.SUCCESS,
          });
        }
        handleClose();
      }
    }
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton style={modalHeadStyle}>
        <Modal.Title>Update Category</Modal.Title>
      </Modal.Header>
      <Modal.Body style={modalBodyStyle}>
        <Form>
          <Form.Group className="mb-3" controlId="updateCategoryForm.ControlInput1">
            <Form.Label>Category name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Category Name"
              autoFocus
              value={categoryName}
              name="categoryName"
              onChange={(event) => {
                setCategoryName(event.target.value);
              }}
            />
          </Form.Group>
          <Form.Group
            className="mb-3"
            controlId="updateCategoryForm.ControlTextarea1"
          >
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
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
          onClick={handleUpdate}
          style={btnCreate}
        >
          Update
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UpdateCategoryModal;
