import React, { useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Button, Form, Modal } from "react-bootstrap";
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from "../MngStyle";
import useAddSubCategory from "./hooks/useAddSubCategory";

interface CreateSubCategoryModalProps {
  // show: boolean;
  showState: {show: boolean, id: string, name: string}
  setShow: (showState: {show: boolean, id: string, name: string}) => void;
}

const CreateSubCategoryModal: React.FC<CreateSubCategoryModalProps> = ({
  
  showState,
  setShow,
}) => {
  const { showToast } = useToast();
  const [subCategoryName, setSubCategoryName] = useState("");
  // const [description, setDescription] = useState("");
//   const [validated, setValidated] = useState(false);

  const [addSubCategory
    // , { loading }
  ] = useAddSubCategory(
    subCategoryName,
    showState.id
  );

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "SUB_CATEGORY_EXIST") {
        showToast({
          message: `SubCategory with name '${subCategoryName}' already exists.`,
          header: "SubCategory creation error",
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

  const handleClose = () => setShow({show: false, id: "", name: ""});
  // const handleShow = () => setShow(true);

  const validate = () => {
    if (subCategoryName === "") {
      return false;
    }
    // if (description === "") {
    //   return false;
    // }
    return true;
  };

  const handleCreate = async () => {
    if (validate()) {
      const response = await addSubCategory({
        variables: { name: subCategoryName, categoryId: showState.id },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.createSubCategory.result) {
            showToast({
              message: `SubCategory '${subCategoryName}' created successfully!`,
              header: "SubCategory creation success",
              type: ToastType.SUCCESS,
            });
          }
        handleClose();
      }
    }
  };

  return (
    <>
      {/* <Button variant="outline-light" onClick={handleShow}>
        Create SubCategory
      </Button> */}
      <Modal show={showState.show} onHide={handleClose}>
        <Modal.Header closeButton style={modalHeadStyle}>
          <Modal.Title>Add SubCategory to "{showState.name}"</Modal.Title>
        </Modal.Header>
        <Modal.Body style={modalBodyStyle}>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Name"
                autoFocus
                name="categoryName"
                onChange={(event) => {
                    setSubCategoryName(event.target.value);
                }}
              />
            </Form.Group>
            {/* <Form.Group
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
            </Form.Group> */}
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

export default CreateSubCategoryModal;
