import React, { useEffect, useState } from "react";
import { useToast } from "../../../../component/Notification/ToastContext";
import { CustomGraphError } from "../../../../services/Error/CustomGraphError";
import { ToastType } from "../../../../component/Notification/ToastType";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import {
  btnCancel,
  btnCreate,
  cardImage,
  cardImageIsMain,
  cardImageIsNotMain,
  deleteImageStyle,
  modalBodyStyle,
  modalFooterStyle,
  modalHeadStyle,
} from "../../MngStyle";
import useFullProduct from "../hooks/useFullProduct";
import useUpdateProduct from "../hooks/useUpdateProduct";
import AddPhotoModal from "./AddPhoto";
import { Bookmark, BookmarkFill, Trash } from "react-bootstrap-icons";
import useCategories from "../../MngCategories/hooks/useCategories";
import useDeletePhoto from "../hooks/useDeletePhoto";
import useSetMainPhoto from "../hooks/useSetMainPhoto";

const EditProduct: React.FC = () => {
  const { showToast } = useToast();
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState(0.0);
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [selectedSubCategory, setSubCategory] = useState({
    id: "",
    name: "Unselected",
    // categroyId: "",
  });

  const [selectedCategory, setCategory] = useState({
    id: "",
    name: "Unselected",
  });

  const navigate = useNavigate();
  const [showAddPhoto, setShowAddPhoto] = useState(false);

  const { id } = useParams<{
    id: string;
  }>();

  const categoriesResponse = useCategories(0, 50);
  const [deletePhoto] = useDeletePhoto("", id ?? "");
  const [setMainPhoto] = useSetMainPhoto("", id ?? "");

  const { data, loading, refetch } = useFullProduct(id ?? "");
  const [updateProduct] = useUpdateProduct(
    id ?? "",
    productName,
    description,
    productPrice,
    selectedSubCategory.id,
    true
  );

  useEffect(() => {
    if (!showAddPhoto) {
      refetch();
    }
  }, [showAddPhoto]);

  useEffect(() => {
    if (data) {
      setProductName(data.fullProduct.name);
      setProductPrice(data.fullProduct.price);
      setDescription(data.fullProduct.description);
      setCategory({
        id: data.fullProduct.subCategory.categoryId,
        name: getCategoryName(data.fullProduct.subCategory.categoryId),
      });
      setSubCategory({
        id: data.fullProduct.subCategory.id,
        name: "Unselected",
      });
      setIsPublic(data.fullProduct.isPublic);
    }
  }, [data]);

  function getCategoryName(id: string) {
    const cat = categoriesResponse.data?.categories.items.find(
      (a) => a.id == id
    );
    return cat?.name || "Unselected";
  }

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
        message: `Sub Category with id = '${selectedSubCategory.id}' not found.`,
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

  const handleSwitch = (value: boolean) => {
    setIsPublic(value);
  };

  const validate = () => {
    if (
      productName === data?.fullProduct.name &&
      productPrice === data?.fullProduct.price &&
      description === data?.fullProduct.description &&
      selectedSubCategory.id === data?.fullProduct.subCategory.id &&
      isPublic === data?.fullProduct.isPublic
    ) {
      return false;
    }
    if (productName === "") {
      return false;
    }
    if (productPrice === 0) {
      return false;
    }
    if (description === "") {
      return false;
    }
    if (selectedSubCategory.id === "") {
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (validate()) {
      const response = await updateProduct({
        variables: {
          id: id,
          name: productName,
          description,
          price: productPrice,
          subCategoryId: selectedSubCategory.id,
          isPublic: isPublic,
        },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.updateProduct.result) {
          showToast({
            message: `Product '${productName}' updated successfully!`,
            header: "Product updating success",
            type: ToastType.SUCCESS,
          });
          navigate("/mng");
        }
      }
    }
  };

  const deleteImage = async (photoId: string) => {
    const response = await deletePhoto({
      variables: { id: photoId, productId: id },
    });

    if ((response).errors) {
      showErrorToast(response.errors);
    } else {
      if (response.data?.deletePhoto.result) {
        showToast({
          message: `Image deleted successfully!`,
          header: "Image deleting success",
          type: ToastType.SUCCESS,
        });
        refetch();
      }
    }
  }

  const setMainImage = async (photoId: string) => {
    const response = await setMainPhoto({
      variables: { photoId, productId: id },
    });

    if (response.errors) {
      showErrorToast(response.errors);
    } else {
      if (response.data?.setMainPhoto.result) {
        showToast({
          message: `Main image set successfully!`,
          header: "Main image setting success",
          type: ToastType.SUCCESS,
        });
        refetch();
      }
    }
  }

  const getImages = () => {
    return (
      <>
        <AddPhotoModal
          productId={id || ""}
          show={showAddPhoto}
          setShow={setShowAddPhoto}
        />
        <Row xs={1} md={3} className="g-4" style={{ width: "80%" }}>
          {loading ? (
            <p>Loading...</p>
          ) : (
            data?.fullProduct.images.map((image: any, idx: number) => (
              <Col key={idx}>
                <Card style={cardImage}>
                  <Card.Header>
                    {image.isMain ? (
                      <Button disabled style={cardImageIsMain} >
                        <BookmarkFill />
                      </Button>
                    ) : (
                      <Button style={cardImageIsNotMain} onClick={() => setMainImage(image.id)}>
                        <Bookmark />
                      </Button>
                    )}
                  </Card.Header>
                  <Card.Img variant="top" src={image.image} />
                  <Card.Body>
                    <Card.Title>{image.title}</Card.Title>
                    {/* <Card.Text>{image.isMain ? "Main image" : ""}</Card.Text> */}
                    <Button style={deleteImageStyle} onClick={() => deleteImage(image.id)}>
                      <Trash />
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      </>
    );
  };

  return (
    <>
      <br />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <Card style={{ width: "80%" }}>
            <Card.Header style={modalHeadStyle} as="h5">
              Edit product
            </Card.Header>
            <Card.Body style={modalBodyStyle}>
              <Form>
                <Row className="mb-3">
                  <Form.Group
                    as={Col}
                    md={{ span: 6, offset: 3 }}
                    controlId="exampleForm.ControlInput1"
                  >
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Product Name"
                      autoFocus
                      name="productName"
                      // defaultValue={productName}
                      value={productName}
                      // value={fullProduct.data?.fullProduct.name}
                      onChange={(event) => {
                        setProductName(event.target.value);
                      }}
                    />
                  </Form.Group>
                  <Form.Group
                    as={Col}
                    md={{ span: 6, offset: 3 }}
                    controlId="exampleForm.ControlInput1"
                  >
                    <Form.Label>Price</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Price"
                      autoFocus
                      name="price"
                      value={productPrice}
                      onChange={(event) => {
                        setProductPrice(parseFloat(event.target.value));
                      }}
                    />
                  </Form.Group>
                  <Form.Group
                    as={Col}
                    md={{ span: 6, offset: 3 }}
                    controlId="exampleForm.ControlTextarea1"
                  >
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="description"
                      value={description}
                      onChange={(event) => {
                        setDescription(event.target.value);
                      }}
                    />
                  </Form.Group>
                  <Form.Group
                    as={Col}
                    md={{ span: 6, offset: 3 }}
                    controlId="validationCustom04"
                  >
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
                      {categoriesResponse.data?.categories.items.map(
                        (category: any) => (
                          <option
                            onSelect={(eventKey: any) => handleSelect(eventKey)}
                            key={category.id}
                            value={category.id}
                          >
                            {category.name}
                          </option>
                        )
                      )}
                    </Form.Control>
                    <Form.Control.Feedback type="invalid">
                      Please provide a category.
                    </Form.Control.Feedback>
                  </Form.Group>
                  {selectedCategory.id === "" ? (
                    <></>
                  ) : (
                    <Form.Group
                      as={Col}
                      md={{ span: 6, offset: 3 }}
                      controlId="validationCustom05"
                    >
                      <Form.Label>Sub Category</Form.Label>
                      <Form.Control
                        required
                        as="select"
                        type="select"
                        name={selectedSubCategory.name}
                        onChange={(eventKey: any) =>
                          setSubCategory({
                            id: eventKey.target.value,
                            name: eventKey.target.value,
                          })
                        }
                        value={selectedSubCategory.id}
                        defaultChecked={selectedSubCategory.id === ""}
                      >
                        <option value={""} key={0}>
                          Unselected
                        </option>
                        {categoriesResponse.data?.categories.items
                          .find((a) => a.id == selectedCategory.id)
                          ?.subCategories.map((subCategory: any) => (
                            <option
                              onSelect={(eventKey: any) =>
                                setSubCategory({
                                  id: eventKey.target.value,
                                  name: eventKey.target.value,
                                })
                              }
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
                  <Form.Group
                    as={Col}
                    md={{ span: 6, offset: 3 }}
                    controlId="exampleForm.ControlTextarea1"
                  >
                    {/* <Form.Label>Visibility</Form.Label> */}
                    <Form.Check // prettier-ignore
                      type="switch"
                      id="custom-switch"
                      label="Public"
                      checked={isPublic}
                      onChange={() => handleSwitch(!isPublic)}
                    />
                  </Form.Group>
                </Row>
              </Form>
            </Card.Body>
            <Card.Footer style={modalFooterStyle}>
              <Row>
                <Col md={{ span: 4, offset: 8 }}>
                  <Button
                    variant="secondary"
                    onClick={() => navigate("/mng")}
                    style={btnCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    disabled={!validate()}
                    variant="primary"
                    type="submit"
                    onClick={handleCreate}
                    style={btnCreate}
                  >
                    Update
                  </Button>
                </Col>
              </Row>
            </Card.Footer>
          </Card>
          <br />

          {getImages()}
          <br />
        </>
      )}
    </>
  );
};

export default EditProduct;
