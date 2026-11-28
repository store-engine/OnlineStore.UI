import React, { useState, useEffect } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Button, Form, Modal } from "react-bootstrap";
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from "../MngStyle";
import useUpdateSubCategory from "./hooks/useUpdateSubCategory";

interface UpdateSubCategoryModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
  subCategoryId: string;
  currentName: string;
  currentDescription: string;
  categoryName: string;
}

const UpdateSubCategoryModal: React.FC<UpdateSubCategoryModalProps> = ({
  show,
  setShow,
  subCategoryId,
  currentName,
  currentDescription,
  categoryName,
}) => {
  const { showToast } = useToast();
  const [subCategoryName, setSubCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const [updateSubCategory] = useUpdateSubCategory();

  // Reset form when modal opens with current values
  useEffect(() => {
    if (show) {
      setSubCategoryName(currentName);
      setDescription(currentDescription);
    }
  }, [show, currentName, currentDescription]);

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "SUB_CATEGORY_EXIST") {
      showToast({
        message: `SubCategory with name '${subCategoryName}' already exists.`,
        header: "SubCategory update error",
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
    setSubCategoryName("");
    setDescription("");
  };

  const validate = () => {
    if (subCategoryName === "") {
      return false;
    }
    return true;
  };

  const handleUpdate = async () => {
    if (validate()) {
      const response = await updateSubCategory({
        variables: { 
          request: { 
            id: subCategoryId, 
            name: subCategoryName, 
            description: description 
          } 
        },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.updateSubCategory.result) {
          showToast({
            message: `SubCategory '${subCategoryName}' updated successfully!`,
            header: "SubCategory update success",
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
        <Modal.Title>Update SubCategory in "{categoryName}"</Modal.Title>
      </Modal.Header>
      <Modal.Body style={modalBodyStyle}>
        <Form>
          <Form.Group className="mb-3" controlId="updateSubCategoryForm.ControlInput1">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="SubCategory Name"
              autoFocus
              value={subCategoryName}
              name="subCategoryName"
              onChange={(event) => {
                setSubCategoryName(event.target.value);
              }}
            />
          </Form.Group>
          <Form.Group
            className="mb-3"
            controlId="updateSubCategoryForm.ControlTextarea1"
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

export default UpdateSubCategoryModal;
