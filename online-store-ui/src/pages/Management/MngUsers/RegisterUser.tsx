import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { useToast } from "../../../component/Notification/ToastContext";
import useRegisterUser from "./hooks/useRegisterUser";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";

const RegisterUser: React.FC = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmedPassword, setConfirmedPassword] = useState("");
    const [validated, setValidated] = useState(false);

    const [regUser, { loading }] = useRegisterUser(
        username,
        email,
        password,
        confirmedPassword
    );

    const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(event.target.value);
    };

    const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    };

    const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value);
    };

    const handleConfirmedPasswordChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setConfirmedPassword(event.target.value);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const form = event.currentTarget as HTMLFormElement;
        if (form.checkValidity() === false) {
            // console.log("Form is invalid");

            event.stopPropagation();
            setValidated(false);
        } else {
            setValidated(true);

            const response = await regUser({
                variables: { username, email, password, confirmedPassword },
            });

            if (response.errors) {
                showErrorToast(response.errors);
            } else {
                if (response.data?.registerUser.result) {
                    showToast({
                        message: `User '${username}' registered successfully!`,
                        header: "User registration success",
                        type: ToastType.SUCCESS,
                    });
                }
                // navigate("/mng/users");
                navigate("/");
            }
        }
    };

    function showErrorToast(inputErrors: any) {
        const errors = inputErrors as CustomGraphError;

        if (errors?.graphQLErrors[0]?.extensions.code === "USER_EXIST") {
            showToast({
                message:
                    "User with this email is already registered!",
                header: "Registration Error",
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
        <>
        <h1>Register User</h1>
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group controlId="username">
                <Form.Label>Username</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={handleUsernameChange}
                    required
                />
                <Form.Control.Feedback type="invalid">
                    Please provide a username.
                </Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={handleEmailChange}
                    required
                />
                <Form.Control.Feedback type="invalid">
                    Please provide an email.
                </Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={handlePasswordChange}
                    required
                />
                <Form.Control.Feedback type="invalid">
                    Please provide a password.
                </Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="confirmedPassword">
                <Form.Label>Confirmed Password</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Confirmed Password"
                    value={confirmedPassword}
                    onChange={handleConfirmedPasswordChange}
                    required
                />
                <Form.Control.Feedback type="invalid">
                    Please provide a confirmed password.
                </Form.Control.Feedback>
            </Form.Group>

            <button type="submit" className="btn btn-primary" disabled={loading}>
                Register
            </button>
        </Form>
        </>
    );
};

export default RegisterUser;
