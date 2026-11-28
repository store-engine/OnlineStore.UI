import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import useOrder from "./hooks/useOrder";
import updateOrderState from "./hooks/useUpdateOrderState";
import { Col, Form, Row } from "react-bootstrap";
import TableContent from "../../../component/Table/TableContent";
import { Field } from "../../../hooks/types";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";

const MngOrder: React.FC = () => {
  const { id = "", shopName = "" } = useParams<{
    id: string;
    shopName: string;
  }>();
  const { showToast } = useToast();

  const [orderState, setOrderState] = React.useState("");

  const { data } = useOrder(id, shopName);
  const [updOrderState] = updateOrderState(id, shopName, orderState);

  useEffect(() => {
    setOrderState(data?.order.state ?? "");
  }, [data]);

//   useEffect(() => { 
    

  const handleStateChange = async (eventKey: any) => {
    console.log(eventKey);
    
    setOrderState(eventKey);
    const response = await updOrderState({ variables: { id, shopName, state: eventKey } });
    console.log(response);
    if (response.data?.updateOrderState.result) {
      showToast({
        message: "Order state updated successfully",
        header: "Order updating success",
        type: ToastType.SUCCESS,
      });
    } else {
      showToast({
        message: "Order state update failed",
        header: "Order updating failed",
        type: ToastType.ERROR,
      });
    }
  };


  const columns = [
    {
      fieldName: { name: "Name", link: "", dynamicValues: [] },
      field: "name",
      type: "text",
    },
    {
      fieldName: { name: "Price", link: "", dynamicValues: [] },
      field: "price",
      type: "text",
    },
    {
      fieldName: { name: "Count", link: "", dynamicValues: [] },
      field: "count",
      type: "text",
    },
  ] as Field[];

  return (
    <Form>
      <h3>Customer</h3>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Name
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={`${data?.order.customer.firstName} ${data?.order.customer.lastName}`}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Email
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.customer.email}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Phone
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.customer.phone}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Address
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.customer.address}
          />
        </Col>
      </Form.Group>
      <hr />
      <h3>Order</h3>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Shop Name
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.shopName}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          State
        </Form.Label>
        <Col sm="2">
          {/* <Form.Control plaintext readOnly defaultValue={data?.order.state} /> */}
          {/* <Form.Control> */}
          <Form.Group
            as={Col}
            md={{ span: 8, offset: 0 }}
            controlId="validationCustom04"
          >
            <Form.Control
              required
              as="select"
              type="select"
              //   name={selectedCategory.name}
              //   onChange={(eventKey: any) => handleSelect(eventKey)}
              onChange={(eventKey: any) =>
                handleStateChange(eventKey.target.value)
              }
              value={orderState}
              //   defaultChecked={selectedCategory.id === ""}
            >
              <option
                key="New"
                value="New"
                selected={data?.order.state === "New"}
                // onSelect={(eventKey: any) => console.log(eventKey)}
              >
                New
              </option>
              <option
                key="Processing"
                value="Processing"
                // selected={data?.order.state === "Processing"}
              >
                Processing
              </option>
              <option
                key="Delivered"
                value="Delivered"
                // selected={data?.order.state === "Delivered"}
              >
                Delivered
              </option>
              <option
                key="Closed"
                value="Closed"
                // selected={data?.order.state === "Closed"}
              >
                Closed
              </option>
              <option
                key="Canceled"
                value="Canceled"
                // selected={data?.order.state === "Canceled"}
              >
                Canceled
              </option>
            </Form.Control>
            <Form.Control.Feedback type="invalid">
              Please provide a category.
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Created At
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.createdAt}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Total Price
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.totalPrice}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Payment Method
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.paymentMethod}
          />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Delivery Method
        </Form.Label>
        <Col sm="10">
          <Form.Control
            plaintext
            readOnly
            defaultValue={data?.order.deliveryMethod}
          />
        </Col>
      </Form.Group>
      <hr />
      <h3>Products</h3>
      <TableContent
        items={data?.order.products ?? []}
        columns={columns}
        //   selectItems={selectItems}
      />
      {/* {data?.order.products.map((product) => (
            <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
                <Form.Label column sm="2">
                Name
                </Form.Label>
                <Col sm="10">
                <Form.Control
                    plaintext
                    readOnly
                    defaultValue={product.name}
                />
                </Col>
            </Form.Group>
        ))} */}
    </Form>
  );
};

export default MngOrder;
