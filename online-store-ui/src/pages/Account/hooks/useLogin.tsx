import { useMutation } from "@apollo/client";
import { useLoginMutation } from "./mutations/useLoginMutation";

const useLogin = (email: string, password: string) => {
  return useMutation(useLoginMutation, {
    variables: { email, password },
    onError: () => {
      // console.log(error); // the error if that is the case
    },
  });
};

export default useLogin;
