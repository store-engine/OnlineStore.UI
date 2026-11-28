// import { useLazyQuery, useQuery } from "@apollo/client";
// import { useLoginQuery } from "./queries/useLoginQuery";

// // const useLogin = (username: String, password: String) => {
// //   return useLazyQuery(useLoginQuery, {
// //     variables: { username, password },
// //     fetchPolicy: "no-cache",
// //     errorPolicy: "all",
// //   });
// // };

import { useMutation } from "@apollo/client";
import { useLoginMutation } from "./mutations/useLoginMutation";

const useLogin = (email: string, password: string) => {
  return useMutation(useLoginMutation, {
    variables: { email, password },
    // onCompleted: (data) => {
    //   console.log(data) // the response
    // },
    onError: () => {
      // console.log(error); // the error if that is the case
    },
  });
};

export default useLogin;
