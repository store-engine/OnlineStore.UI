import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";

export function showErrorToast(inputErrors: unknown) {
    const errors = inputErrors as CustomGraphError;
    const { showToast } = useToast();

    if (
      errors?.graphQLErrors[0]?.extensions.code === "PRODUCT_ALREADY_DELETED"
    ) {
      showToast({
        message: "Product already deleted.",
        header: "Delete Error",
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
    if (typeof inputErrors === "object" && inputErrors !== null && "networkError" in inputErrors && inputErrors.networkError) {
      showToast({
        message: "An error occurred. Please try again later.",
        header: "Error",
        type: ToastType.ERROR,
      });
    }
  }