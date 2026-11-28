import { useMutation } from "@apollo/client";
import useConfirmEmailMutation from "../../Management/MngUsers/hooks/mutations/useConfirmEmailMutation";
import { ConfirmEmailResponse } from "../types";

const useConfirmEmail = (email: string, confirmationToken: string) => {
  return useMutation<ConfirmEmailResponse>(useConfirmEmailMutation, {
    variables: { email, confirmationToken },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useConfirmEmail;
