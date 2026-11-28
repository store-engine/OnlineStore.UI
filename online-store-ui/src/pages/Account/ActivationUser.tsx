import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useConfirmEmail from "./hooks/useConfirmEmail";
import { ToastType } from "../../component/Notification/ToastType";
import { useToast } from "../../component/Notification/ToastContext";
import { CustomGraphError } from "../../services/Error/CustomGraphError";

const ActivationUser: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { email, activcode } = useParams<{
    email: string;
    activcode: string;
  }>();

  const [confirmEmail] = useConfirmEmail(email || "", activcode || "");

  useEffect(() => {
    onLoadHandler();
  }, []);

  const onLoadHandler = async () => {
    const response = await confirmEmail({
      variables: { email, activcode },
    });
    if (response.errors) {
      showErrorToast(response.errors);
    } else if (response.data?.confirmEmail.isConfirmed) {
      showToast({
        message: `Email '${email}' activated successfully!`,
        header: "Confirmation success",
        type: ToastType.SUCCESS,
      });
    } else {
      showToast({
        message: `Email '${email}' activation failed!`,
        header: "Confirmation failed",
        type: ToastType.ERROR,
      });
    }
    navigate("/login");
  };

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;
    
    if (inputErrors[0]?.extensions.code === "EMAIL_ALREADY_CONFIRMED") {
      showToast({
        message: `Email '${email}' already activated!`,
        header: "Confirmation Error",
        type: ToastType.WARNING,
      });
      navigate("/login");
    }

    if (errors?.graphQLErrors[0]?.extensions.code === "EMAIL_NOT_CONFIRMED") {
        showToast({
          message: "Email '${email}' activation failed!",
          header: "Confirmation Error",
          type: ToastType.WARNING,
        });
      }
    if (errors?.graphQLErrors[0]?.extensions.code === "USER_NOT_EXIST") {
      showToast({
        message: "User does not exist!",
        header: "Confirmation Error",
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
    <></>
  );
};

export default ActivationUser;
