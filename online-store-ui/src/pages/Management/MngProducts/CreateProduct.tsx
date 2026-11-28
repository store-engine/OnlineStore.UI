// import React, { useState } from "react";
// import Button from "react-bootstrap/Button";
// import Col from "react-bootstrap/Col";
// import Form from "react-bootstrap/Form";
// import Row from "react-bootstrap/Row";
// import useAllCategories from "../MngCategories/hooks/useAllCategories";
// import useCreateProduct from "./hooks/useCreateProduct";
// import { CustomGraphError } from "../../../services/Error/CustomGraphError";
// import { ToastType } from "../../../component/Notification/ToastType";
// import { useToast } from "../../../component/Notification/ToastContext";
// import { useNavigate } from "react-router-dom";

// //can be deleted
// const CreateProduct: React.FC = () => {
//   const navigate = useNavigate();
//   const [selectedCategory, setCategory] = useState({
//     id: "",
//     name: "Unselected",
//   });
//   const { showToast } = useToast();

//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [priceProduct, setPriceProduct] = useState(0.0);

//   const [createProduct, { loading }] = useCreateProduct(name, description, priceProduct, selectedCategory.id);

//   const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setName(event.target.value);
//   };

//   const handlePriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setPriceProduct(Number(event.target.value));
//   };

//   const handleDescriptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setDescription(event.target.value);
//   };

//   const categoriesResponse = useAllCategories(0, 50);

//   const [validated, setValidated] = useState(false);

//   const handleSubmit = async (event: {
//     currentTarget: any;
//     preventDefault: () => void;
//     stopPropagation: () => void;
//   }) => {
//     event.preventDefault();
//     const form = event.currentTarget;
//     if (form.checkValidity() === false || selectedCategory.id === "") {
//       event.preventDefault();
//       event.stopPropagation();
//       setValidated(false);
//     } else {

//       const response = await createProduct({
//         variables: { name, description, price: priceProduct, categoryId: selectedCategory.id },
//       });

//       if (response.errors) {
//         showErrorToast(response.errors);
//       } else {
//         if(response.data?.createProduct.result){
//           showToast({
//             message: `Product '${name}' created successfully!`,
//             header: "Product creation success",
//             type: ToastType.SUCCESS,
//           });
//         }
//         navigate("/mng/products");
//       }

//       setValidated(true);
//     }
//     setValidated(true);
//   };

//   function showErrorToast(inputErrors: any) {
//     const errors = inputErrors as CustomGraphError;

//     if (errors?.graphQLErrors[0]?.extensions.code === "PRODUCT_EXIST") {
//       showToast({
//         message: `Product with name '${name}' already exists.`,
//         header: "Product creation error",
//         type: ToastType.WARNING,
//       });
//     }
//     if (errors?.graphQLErrors[0]?.extensions.code === "CATEGORY_NOT_FOUND") {
//       showToast({
//         message: `Category with id = '${selectedCategory.id}' not found.`,
//         header: "Product creation error",
//         type: ToastType.WARNING,
//       });
//     }
//     if (errors?.graphQLErrors[0]?.extensions.code === "HC0007") {
//       showToast({
//         message: "Unexpected Execution Error. Please try again later.",
//         header: "Unexpected Execution Error",
//         type: ToastType.ERROR,
//       });
//     }
//     if (inputErrors.networkError) {
//       showToast({
//         message: "An error occurred. Please try again later.",
//         header: "Error",
//         type: ToastType.ERROR,
//       });
//     }
//   }

//   const handleSelect = (eventKey: any) => {
//     const id = eventKey.target.value;

//     const cat = categoriesResponse.data?.allCategories.items.find(
//       (a) => a.id == id
//     );

//     setCategory({ id: id, name: cat?.name || "Unselected" });

//     if (id == 0) {
//       setValidated(false);
//     }
//   };

//   return (
//     <Form noValidate validated={validated} onSubmit={handleSubmit} >
//       <Row className="mb-3">
//         <Form.Group as={Col} md="6" controlId="validationCustom01">
//           <Form.Label>Product name</Form.Label>
//           <Form.Control
//             required
//             type="text"
//             placeholder="Product name"
//             onChange={handleNameChange}
            
//             disabled={loading}
//           />
//           <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
//         </Form.Group>
//         <Form.Group as={Col} md="2" controlId="validationCustom03">
//           <Form.Label>Price</Form.Label>
//           <Form.Control type="text" placeholder="Price" required onChange={handlePriceChange} />
//           <Form.Control.Feedback type="invalid">
//             Please provide a price.
//           </Form.Control.Feedback>
//         </Form.Group>
//       </Row>
//       <Row className="mb-3">
//         <Form.Group as={Col} md="6" controlId="validationCustom02">
//           <Form.Label>Description</Form.Label>
//           <Form.Control required type="text" placeholder="Description" onChange={handleDescriptionChange} />
//           <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
//         </Form.Group>
//       </Row>
//       <Row className="mb-3">
//         <Form.Group as={Col} md="3" controlId="validationCustom04">
//           <Form.Label>Category</Form.Label>
//           <Form.Control
//             required
//             as="select"
//             type="select"
//             name={selectedCategory.name}
//             onChange={(eventKey: any) => handleSelect(eventKey)}
//             value={selectedCategory.id}
//             defaultChecked={selectedCategory.id === ""}
//           >
//             <option value={""} key={0}>
//               Unselected
//             </option>
//             {categoriesResponse.data?.allCategories.items.map(
//               (category: any) => (
//                 <option
//                   onSelect={(eventKey: any) => handleSelect(eventKey)}
//                   key={category.id}
//                   value={category.id}
//                 >
//                   {category.name}
//                 </option>
//               )
//             )} 
//           </Form.Control>
//           <Form.Control.Feedback type="invalid">
//             Please provide a category.
//           </Form.Control.Feedback>
//         </Form.Group>
//       </Row>
//       <Button type="submit">Create Product</Button>
//     </Form>
//   );
// };

// export default CreateProduct;
