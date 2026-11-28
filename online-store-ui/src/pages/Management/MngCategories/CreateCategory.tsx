import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import useCreateCategory from "./hooks/useCreateCategory";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";

// can be deleted
const CreateCategory: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [validated, setValidated] = useState(false);

  const [createCategory, { loading }] = useCreateCategory(
    categoryName,
    description
  );

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCategoryName(event.target.value);
  };

  const handleDescriptionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDescription(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const form = event.currentTarget as HTMLFormElement; // Explicitly type form as HTMLFormElement
    if (form.checkValidity() === false) {
      console.log("Form is invalid");

      event.stopPropagation();
      setValidated(false);
    } else {
      setValidated(true);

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
        navigate("/mng/categories");
      }
    }
  };

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "CATEGORY_EXIST") {
      showToast({
        message: `Category with name '${categoryName}' already exists.`,
        header: "Category creation error",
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

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}>
      <Row className="mb-3">
        <Form.Group as={Col} md="6" controlId="validationCustom01">
          <Form.Label>Category name</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Category name"
            onChange={handleNameChange}
            disabled={loading}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
        </Form.Group>
      </Row>
      <Row className="mb-3">
        <Form.Group as={Col} md="6" controlId="validationCustom02">
          <Form.Label>Description</Form.Label>
          <Form.Control
            // required
            type="text"
            placeholder="Description"
            onChange={handleDescriptionChange}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
        </Form.Group>
      </Row>
      <Button type="submit">Create Category</Button>
    </Form>
  );
};

export default CreateCategory;
