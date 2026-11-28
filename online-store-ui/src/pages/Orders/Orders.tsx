import { Button, Col, Form, Row } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import { CartProduct } from "../Management/MngProducts/hooks/types";
import { Field, FieldType, ViewSize } from "../../hooks/types";
import { renderCell } from "../../component/Table/CellContent";
import { CaretDownSquare, CaretUpSquare, Trash } from "react-bootstrap-icons";
import { useEffect, useState } from "react";
import { btnCreate } from "../Management/MngStyle";
import {
  DeliveryMethod,
  GroupProductsResponse,
  OrderRequest,
  PaymentMethod,
} from "./types";
import useCreateOrder from "./hooks/useCreateOrder";
import useGroupProducts from "./hooks/useGroupProducts";
import { useToast } from "../../component/Notification/ToastContext";
import { ToastType } from "../../component/Notification/ToastType";
import { useNavigate } from "react-router-dom";

// type OrderModel = {
//   firstName: string;
//   lastName: string;
//   email: string;
//   phoneNumber: string;
//   address: string;
//   comment: string;
//   paymentMethod: string;
//   deliveryMethod: string;
// };

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const selectedroducts: CartProduct[] = localStorage.getItem("cartList")
    ? JSON.parse(localStorage.getItem("cartList") ?? "")
    : [];

  const [cartList, setCartList] = useState<CartProduct[]>(selectedroducts);
  const [cartCount, setCartCount] = useState<number>(
    cartList.reduce((acc, product) => acc + product.count, 0)
  );

  const [orderModel, setOrderModel] = useState<OrderRequest>({
    products: cartList.map((product) => {
      return {
        id: product.id,
        quantity: product.count,
      };
    }),
    customer: {
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      email: "",
    },
    paymentMethod: PaymentMethod.CASH,
    deliveryMethod: DeliveryMethod.DELIVERY,
    totalPrice: cartList.reduce(
      (acc, product) => acc + Number(product.count) * Number(product.price),
      0
    ),
    comment: "",
  });

  const [groupedProduct, setGroupedProduct] = useState<GroupProductsResponse>({
    groupProducts: {
      shops: [],
      totalPrice: 0,
    },
  });

  // const [orderModel, setOrderModel] = useState<OrderModel>({
  //   firstName: "",
  //   lastName: "",
  //   email: "",
  //   phoneNumber: "",
  //   address: "",
  //   comment: "",
  //   paymentMethod: "Cash",
  //   deliveryMethod: "Delivery",
  // });

  useEffect(() => {
    if (cartList.length === 0) {
      navigate("/products");
    }

    localStorage.setItem("cartList", JSON.stringify(cartList));
  }, [cartList, cartCount]);

  const changeCount = (id: string, count: number) => {
    // console.log(id, count);

    if (count < 1) {
      return;
    }
    const newCartList = selectedroducts.map((item) => {
      if (item.id === id) {
        return { ...item, count };
      }
      return item;
    });
    localStorage.setItem("cartList", JSON.stringify(newCartList));
    setCartList(newCartList);
    setCartCount(newCartList.reduce((acc, product) => acc + product.count, 0));

    const newGroupedProduct: GroupProductsResponse | undefined = {
      groupProducts: {
        shops: groupedProduct?.groupProducts.shops.map((shop) => {
          return {
            ...shop,
            products: shop.products.map((product) => {
              if (product.id === id) {
                return { ...product, count };
              }
              return product;
            }),
            totalPrice: shop.products.reduce(
              (acc, product) =>
                acc + Number(product.count) * Number(product.price),
              0
            ),
          };
        }),
        totalPrice: getTotalPrice(),
      },
    };
    setGroupedProduct(newGroupedProduct);

    setOrderModel((prevFormData) => ({
      ...prevFormData,
      products: newCartList.map((product) => {
        return {
          id: product.id,
          quantity: product.count,
        };
      }),
      totalPrice: newCartList.reduce(
        (acc, product) => acc + Number(product.count) * Number(product.price),
        0
      ),
    }));
  };

  const [createOrder] = useCreateOrder(orderModel);
  const [groupProduct] = useGroupProducts(orderModel);

  useEffect(() => {
    if (cartList.length > 0) {
      groupProduct().then((response) => {
        if (response.data) {
          setGroupedProduct(response.data);
        }
      });
    }
  }, []);

  const renderCountChange = (item: CartProduct) => {
    return (
      <>
        <Row key={"up_" + item.id}>
          <CaretUpSquare
            color="#7B89A1"
            size={20}
            onClick={() => {
              changeCount(item.id, item.count + 1);
            }}
          />
        </Row>
        <Row key={"down_" + item.id}>
          <CaretDownSquare
            color="#7B89A1"
            size={20}
            onClick={() => {
              changeCount(item.id, item.count - 1);
            }}
          />
        </Row>
      </>
    );
  };

  const renderSumm = (item: CartProduct) => {
    return Number(item.count) * Number(item.price);
  };

  const deleteProduct = (id: string) => {
    const newCartList = selectedroducts.filter((item) => item.id !== id);
    localStorage.setItem("cartList", JSON.stringify(newCartList));
    setCartList(newCartList);
    setCartCount(newCartList.reduce((acc, product) => acc + product.count, 0));

    const newGroupedProduct: GroupProductsResponse | undefined = {
      groupProducts: {
        shops: groupedProduct?.groupProducts.shops.map((shop) => {
          return {
            ...shop,
            products: shop.products.filter((product) => product.id !== id),
            totalPrice: shop.products.reduce(
              (acc, product) =>
                acc + Number(product.count) * Number(product.price),
              0
            ),
          };
        }),
        totalPrice: getTotalPrice(),
      },
    };
    setGroupedProduct(newGroupedProduct);

    setOrderModel((prevFormData) => ({
      ...prevFormData,
      products: newCartList.map((product) => {
        return {
          id: product.id,
          quantity: product.count,
        };
      }),
      totalPrice: newCartList.reduce(
        (acc, product) => acc + Number(product.count) * Number(product.price),
        0
      ),
    }));
  };

  const renderDelete = (item: CartProduct) => {
    return (
      <>
        <Row key={"delete_" + item.id}>
          <Trash
            color="#7B89A1"
            size={20}
            onClick={() => {
              deleteProduct(item.id);
            }}
          />
        </Row>
      </>
    );
  };

  const fields = [
    {
      fieldName: {
        name: "Name",
      },
      field: "name",
      type: FieldType.TEXT,
      sorting: true,
      keyPrefix: "name",
    },
    {
      fieldName: { name: "Price" },
      field: "price",
      type: FieldType.FLOAT,
      sorting: true,
      keyPrefix: "price",
    },
    {
      fieldName: { name: "Count" },
      field: "count",
      type: FieldType.NUMBER,
      sorting: true,
      keyPrefix: "count",
    },
    {
      fieldName: { name: "" },
      field: "",
      type: FieldType.COMPONENT,
      sorting: false,
      component: renderCountChange,
      keyPrefix: "countBtn",
    },
    {
      fieldName: { name: "Summ" },
      field: "",
      type: FieldType.COMPONENT,
      sorting: false,
      component: renderSumm,
      keyPrefix: "summ",
    },
    {
      fieldName: { name: "" },
      field: "",
      type: FieldType.COMPONENT,
      sorting: false,
      component: renderDelete,
      keyPrefix: "delete",
    },
  ] as Field[];

  const getKeyPrefix = (field: Field) => {
    return field.keyPrefix ? field.keyPrefix : "";
  };

  const renderGroupedProducts = () => {
    return (
      <>
        {groupedProduct?.groupProducts.shops.map((shop) => (
          <div key={shop.id}>
            <h4>{shop.name}</h4>
            <table className="custom-table">
              <thead>
                <tr>
                  {fields.map((column) => (
                    <th key={getKeyPrefix(column) + column.field}>
                      {column.fieldName.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shop.products.map((product) => (
                  <tr key={product.id}>
                    {fields.map((column) => (
                      <td key={getKeyPrefix(column) + column.field}>
                        {renderCell(product, column, ViewSize.MEDIUM, false, [])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <h4>
              Total:{" "}
              {shop.products.reduce(
                (acc, product) =>
                  acc + Number(product.count) * Number(product.price),
                0
              )}
            </h4>
            {/* <h4>Total: {shop.totalPrice}</h4> */}
            <br />
          </div>
        ))}
      </>
    );
  };

  // const renderProducts = () => {
  //   return (
  //     <table className="custom-table">
  //       <thead>
  //         <tr>
  //           {fields.map((column) => (
  //             <th key={getKeyPrefix(column) + column.field}>
  //               {column.fieldName.name}
  //             </th>
  //           ))}
  //         </tr>
  //       </thead>
  //       <tbody>
  //         {cartList.map((item: any) => (
  //           <tr key={item.id}>
  //             {fields.map((column) => (
  //               <td key={getKeyPrefix(column) + column.field}>
  //                 {renderCell(item, column, ViewSize.MEDIUM)}
  //               </td>
  //             ))}
  //           </tr>
  //         ))}
  //       </tbody>
  //     </table>
  //   );
  // };

  const getTotalPrice = () => {
    return cartList.reduce(
      (acc, product) => acc + Number(product.count) * Number(product.price),
      0
    );
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    // console.log(name, value);

    setOrderModel((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleCustomerChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setOrderModel((prevFormData) => ({
      ...prevFormData,
      customer: {
        ...prevFormData.customer,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // console.log(orderModel);
    const response = await createOrder({
      variables: {
        orderModel: orderModel,
      },
    });

    // if (response.data) {
    //   console.log(response.data);
    //   localStorage.removeItem("cartList");
    //   setCartList([]);
    //   setCartCount(0);
    // }

    if (response.data?.createOrder.result) {
      localStorage.removeItem("cartList");
      setCartList([]);
      setCartCount(0);
      showToast({
        message: "Order created successfully",
        header: "Success",
        type: ToastType.SUCCESS,
      });
      navigate("/products");
    }
    if (response.errors) {
      showToast({
        message: response.errors[0].message,
        header: "Auth Error",
        type: ToastType.WARNING,
      });
    }
  };

  return (
    <Container>
      <h1>Order</h1>
      <Row>
        <Col md={{ span: 6, offset: 0 }}>
          {groupedProduct && renderGroupedProducts()}
          <br />
          {/* {renderProducts()} */}
          <Row>
            <Col md={{ span: 4, offset: 8 }}>
              <h3>Total: {getTotalPrice()}</h3>
            </Col>
          </Row>
        </Col>
        <Col md={{ span: 6, offset: 0 }}>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="firstName">
              <Form.Label>First name</Form.Label>
              <Form.Control
                type="text"
                placeholder="First name"
                name="firstName"
                value={orderModel.customer.firstName}
                onChange={handleCustomerChange}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="lastName">
              <Form.Label>Last name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Last name"
                name="lastName"
                value={orderModel.customer.lastName}
                onChange={handleCustomerChange}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Email address"
                name="email"
                value={orderModel.customer.email}
                onChange={handleCustomerChange}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="phone">
              <Form.Label>Phone number</Form.Label>
              <Form.Control
                type="text"
                placeholder="Phone number"
                name="phone"
                value={orderModel.customer.phone}
                onChange={handleCustomerChange}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="address">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Address"
                name="address"
                value={orderModel.customer.address}
                onChange={handleCustomerChange}
              />
            </Form.Group>
            {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput5">
            <Form.Label>Delivery date</Form.Label>
            <Form.Control type="date" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput6">
            <Form.Label>Delivery time</Form.Label>
            <Form.Control type="time" />
          </Form.Group> */}
            <Form.Group className="mb-3" controlId="comment">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Comment"
                name="comment"
                value={orderModel.comment}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="paymentMethod">
              <Form.Label>Payment method</Form.Label>
              <Form.Control
                as="select"
                name="paymentMethod"
                value={orderModel.paymentMethod}
                onChange={handleInputChange}
              >
                <option value={PaymentMethod.CASH}>Cash</option>
                <option value={PaymentMethod.CARD}>Card</option>
              </Form.Control>
            </Form.Group>
            <Form.Group className="mb-3" controlId="deliveryMethod">
              <Form.Label>Delivery method</Form.Label>
              <Form.Control
                as="select"
                name="deliveryMethod"
                value={orderModel.deliveryMethod}
                onChange={handleInputChange}
              >
                <option value={DeliveryMethod.DELIVERY}>Delivery</option>
                <option value={DeliveryMethod.TAKEAWAY}>Takeaway</option>
              </Form.Control>
            </Form.Group>
            {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput9">
            <Form.Label>Delivery cost</Form.Label>
            <Form.Control type="text" placeholder="Delivery cost" />
          </Form.Group> */}
            {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput10">
            <Form.Label>Discount</Form.Label>
            <Form.Control type="text" placeholder="Discount" />
          </Form.Group> */}
            <Row>
              <Col md={{ span: 2, offset: 9 }}>
                <Button
                  // disabled={!validate()}
                  // variant="primary"
                  type="submit"
                  style={btnCreate}
                >
                  Confirm
                </Button>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Orders;
