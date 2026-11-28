import { gql } from "@apollo/client";

const useRegisterUserMutation = gql`
  mutation RegisterUser($username: String!, $email: String!, $password: String!, $confirmedPassword: String!) {
    registerUser(request: { username: $username, email: $email, password: $password, confirmedPassword: $confirmedPassword }) {
      result
    }
  }
`;

export default useRegisterUserMutation;