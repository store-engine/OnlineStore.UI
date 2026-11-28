import React, { useEffect, useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import useAddUserToShop from "./hooks/useAddUserToShop";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Modal, Button, Form, Table } from "react-bootstrap";
import {
  modalHeadStyle,
  modalBodyStyle,
  modalFooterStyle,
  btnCancel,
  btnCreate,
} from "../MngStyle";
import allUsersInShop from "./hooks/allUsersInShop";
import { Trash } from "react-bootstrap-icons";
import removeUserFromShop from "./hooks/removeUserFromShop";

interface ShopUsersModalProps {
  shopName: string;
  show: boolean;
  setShow: (show: boolean) => void;
}

const ShopUsersModal: React.FC<ShopUsersModalProps> = (props) => {
  const { showToast } = useToast();
  const [userEmail, setUserEmail] = useState("");
  const [deleteUser, setDeleteUser] = useState(false);

  const [addUserToShop] = useAddUserToShop(props.shopName, userEmail);
  const [removeUser] = removeUserFromShop(props.shopName, userEmail);

  const { data, refetch } = allUsersInShop(props.shopName);
  // console.log(props.shopName);

  useEffect(() => {
    // console.log(data);
    // if (data) {
    //   if (data?.allShops === null) {
    //     showToast({
    //       message: "You do not have permission to view this page.",
    //       header: "Permission Denied",
    //       type: ToastType.ERROR,
    //     });
    //   }
    // }
  }, [data]);

  useEffect(() => {
    if (!props.show) {
      refetch();
    }
  }, [props.show]);

  useEffect(() => {
    if(deleteUser && userEmail !== "") {
      handleDelete(userEmail);
      setDeleteUser(false);
      refetch();
    }
  }, [deleteUser]);

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "USER_IS_OWNER") {
      showToast({
        message: `Email '${userEmail}' belongs to the shop owner.`,
        header: "Shop sharing error",
        type: ToastType.WARNING,
      });
    }

    if (errors?.graphQLErrors[0]?.extensions.code === "USER_ALREADY_ADDED") {
      showToast({
        message: `Email '${userEmail}' already added.`,
        header: "Shop sharing error",
        type: ToastType.WARNING,
      });
    }

    if (errors?.graphQLErrors[0]?.extensions.code === "USER_NOT_FOUND") {
      showToast({
        message: `Email '${userEmail}' not found.`,
        header: "Shop sharing error",
        type: ToastType.WARNING,
      });
    }

    if (errors?.graphQLErrors[0]?.extensions.code === "SHOP_NOT_FOUND") {
      showToast({
        message: `Shop with name '${props.shopName}' not found.`,
        header: "Shop sharing error",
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

  const handleClose = () => props.setShow(false);

  const validate = () => {
    if (userEmail === "") {
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (validate()) {
      const response = await addUserToShop({
        variables: { shopName: props.shopName, userEmail },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.addUserToShop.isSuccess) {
          showToast({
            message: `Email '${userEmail}' added successfully!`,
            header: "Shop sharing success",
            type: ToastType.SUCCESS,
          });
        }
        props.setShow(false);
        // handleClose();
      }
    }
  };

  const handleDelete = async (email: string) => {
    // console.log(email);
    const response = await removeUser({
      variables: { shopName: props.shopName, userEmail: email },
    });
    if (response.errors) {
      showErrorToast(response.errors);
    }
    else {
      if (response.data?.removeUserFromShop.isSuccess) {
        showToast({
          message: `Email '${email}' removed successfully!`,
          header: "Shop sharing success",
          type: ToastType.SUCCESS,
        });
      }
    }
    refetch();
  }

  return (
    <Modal show={props.show} onHide={handleClose}>
      <Modal.Header closeButton style={modalHeadStyle}>
        <Modal.Title>Add user to shop</Modal.Title>
      </Modal.Header>
      <Modal.Body style={modalBodyStyle}>
        <Form>
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="text"
              placeholder="Email"
              autoFocus
              name="email"
              onChange={(event) => {
                setUserEmail(event.target.value);
              }}
            />
          </Form.Group>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data?.allUsersInShop.map((user: any) => (
                <tr key={user.email}>
                  <td>{user.email}</td>
                  <td>
                    <Trash
                      // color="#DDE1E7"
                      size={30}
                      onClick={() => {
                        setUserEmail(user.email);
                        setDeleteUser(true);
                        // handleDelete(user.email);
                        // console.log("Delete");
                      }}
                    />
                    {/* <Button variant="danger">Remove</Button> */}
                  </td>
                </tr>
              ))}
              {/* Render table rows here */}
            </tbody>
          </Table>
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
          Add
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ShopUsersModal;
