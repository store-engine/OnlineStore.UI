import React, { useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import useCreateProduct from "./hooks/useCreateProduct";
// import useAllCategories from "../MngCategories/hooks/useAllCategories";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Button, Col, Form, Modal } from "react-bootstrap";
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from "../MngStyle";
import useCategories from "../MngCategories/hooks/useCategories";

interface CreateProductModalProps {
  shopName: string;
  show: boolean;
  setShow: (show: boolean) => void;
}

const CreateProductModal: React.FC<CreateProductModalProps> = ({
  shopName,
  show,
  setShow,
}) => {
  const { showToast } = useToast();
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState(0.0);
  const [description, setDescription] = useState("");
  const [selectedCategory, setCategory] = useState({
    id: "",
    name: "Unselected",
  });
  const [selectedSubCategory, setSubCategory] = useState({
    id: "",
    name: "Unselected",
  });

  const [createProduct] = useCreateProduct(
    shopName,
    productName,
    description,
    productPrice,
    selectedSubCategory.id
  );

  const categoriesResponse = useCategories(0, 50);

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "PRODUCT_EXIST") {
      showToast({
        message: `Product with name '${name}' already exists.`,
        header: "Product creation error",
        type: ToastType.WARNING,
      });
    }
    if (errors?.graphQLErrors[0]?.extensions.code === "CATEGORY_NOT_FOUND") {
      showToast({
        message: `Category with id = '${selectedCategory.id}' not found.`,
        header: "Product creation error",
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

  const handleSelect = (eventKey: any) => {
    const id = eventKey.target.value;

    const cat = categoriesResponse.data?.categories.items.find(
      (a) => a.id == id
    );

    setCategory({ id: id, name: cat?.name || "Unselected" });
  };

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const validate = () => {
    if (productName === "") {
      return false;
    }
    if (productPrice === 0) {
      return false;
    }
    if (description === "") {
      return false;
    }
    if (selectedCategory.id === "") {
      return false;
    }
    if (selectedSubCategory.id === "") {
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (validate()) {
      const response = await createProduct({
        variables: {
          name: productName,
          description,
          price: productPrice,
          categoryId: selectedCategory.id,
        },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.createProduct.result) {
          showToast({
            message: `Product '${productName}' created successfully!`,
            header: "Product creation success",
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
        Create Product
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton style={modalHeadStyle}>
          <Modal.Title>Create Product</Modal.Title>
        </Modal.Header>
        <Modal.Body style={modalBodyStyle}>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Product Name"
                autoFocus
                name="productName"
                onChange={(event) => {
                  setProductName(event.target.value);
                }}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="text"
                placeholder="Price"
                // autoFocus
                name="price"
                onChange={(event) => {
                  setProductPrice(parseFloat(event.target.value));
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
            <Form.Group as={Col} md="3" controlId="validationCustom04">
              <Form.Label>Category</Form.Label>
              <Form.Control
                required
                as="select"
                type="select"
                name={selectedCategory.name}
                onChange={(eventKey: any) => handleSelect(eventKey)}
                value={selectedCategory.id}
                defaultChecked={selectedCategory.id === ""}
              >
                <option value={""} key={0}>
                  Unselected
                </option>

                {categoriesResponse.data?.categories === null ? <></> : (categoriesResponse.data?.categories.items?.map(
                  (category: any) => (
                    <option
                      onSelect={(eventKey: any) => handleSelect(eventKey)}
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  )
                ))}
              </Form.Control>
              <Form.Control.Feedback type="invalid">
                Please provide a category.
              </Form.Control.Feedback>
            </Form.Group>
            {selectedCategory.id === "" ? <></> : (
              <Form.Group as={Col} md="3" controlId="validationCustom05">
                <Form.Label>SubCategory</Form.Label>
                <Form.Control
                  required
                  as="select"
                  type="select"
                  name={selectedSubCategory.name}
                  onChange={(eventKey: any) => setSubCategory({ id: eventKey.target.value, name: eventKey.target.value })}
                  value={selectedSubCategory.id}
                  defaultChecked={selectedSubCategory.id === ""}
                >
                  <option value={""} key={0}>
                    Unselected
                  </option>
                  {categoriesResponse.data?.categories.items.find(
                    (a) => a.id == selectedCategory.id
                  )?.subCategories.map((subCategory: any) => (
                    <option
                      onSelect={(eventKey: any) => setSubCategory({ id: eventKey.target.value, name: eventKey.target.value })}
                      key={subCategory.id}
                      value={subCategory.id}
                    >
                      {subCategory.name}
                    </option>
                  ))}
                </Form.Control>
                <Form.Control.Feedback type="invalid">
                  Please provide a subcategory.
                </Form.Control.Feedback>
              </Form.Group>
            )}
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

export default CreateProductModal;
