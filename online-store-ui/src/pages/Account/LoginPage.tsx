import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import useLogin from "./hooks/useLogin";
import { LoginResponse } from "./types";
import { useToast } from "../../component/Notification/ToastContext";
import { ToastType } from "../../component/Notification/ToastType";
import { useNavigate } from "react-router-dom";
import Spinner from "react-bootstrap/Spinner";
import { useAuth } from "../../services/AuthContext";
import { CustomGraphError } from "../../services/Error/CustomGraphError";

export default function LoginPage() {
  const [email, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [validated, setValidated] = useState(false);
  // const [loginBtnState, setLoginBtnState] = useState(true);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const auth = useAuth();

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogin(e.target.value);
    validate();
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    validate();
  };

  const validate = () => {
    // if (email.length > 3 && password.length > 3) {
    //   setLoginBtnState(false);
    // } else {
    //   setLoginBtnState(true);
    // }
  };

  const [executeLogin, { loading }] = useLogin(email, password);

  const handleSubmit = async (event: any) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      setValidated(false);
      event.stopPropagation();
    } else {
      setValidated(true);

      const response = await executeLogin({
        variables: { email, password },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        const responseData = response.data.login as LoginResponse;
        
        const roles = JSON.stringify(responseData.roles)
        auth?.login({ token: responseData.tokenId, expiration: responseData.expiration, email, roles: roles});
        showToast({
          message: "You have successfully logged in!",
          header: "Login Success",
          type: ToastType.SUCCESS,
        });
        navigate("/");
      }
    }
  };

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "LOGIN_FAILED") {
      showToast({
        message: "Login or password is incorrect!",
        header: "Login Error",
        type: ToastType.WARNING,
      });
    }
    if (errors?.graphQLErrors[0]?.extensions.code === "EMAIL_NOT_CONFIRMED") {
      showToast({
        message: "Email is not confirmed! Please confirm your email first.",
        header: "Login Error",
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

  const loadingSpinner = () => {
    return (
      <>
        <Spinner
          as="span"
          animation="grow"
          size="sm"
          role="status"
          aria-hidden="true"
        />
        Loading...
      </>
    );
  };

  const getMainContent = () => {
    return getLoginForm();
  };

  function getLoginForm() {
    return (
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Form.Group as={Col} md={{ span: 4, offset: 4 }}>
            <Form.Label>Login</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="Login"
              onChange={handleLoginChange}
              disabled={loading}
            />
            <Form.Control.Feedback type="invalid">
              Username can not be empty!
            </Form.Control.Feedback>
          </Form.Group>
        </Row>
        <Row className="mb-3">
          <Form.Group as={Col} md={{ span: 4, offset: 4 }}>
            <Form.Label>Password (ASDasd!1)</Form.Label>
            <Form.Control
              required
              type="password"
              id="inputPassword"
              onChange={handlePasswordChange}
              disabled={loading}
            />
            <Form.Control.Feedback type="invalid">
              Password can not be empty! Please provide a valid password.
            </Form.Control.Feedback>
          </Form.Group>
        </Row>
        <Row>
          <Col md={{ span: 4, offset: 4 }}>
            <Button type="submit" 
            // disabled={loginBtnState}
            >
              {loading ? loadingSpinner() : "Login"}
            </Button>
          </Col>
        </Row>
      </Form>
    );
  }

  return getMainContent();
}
