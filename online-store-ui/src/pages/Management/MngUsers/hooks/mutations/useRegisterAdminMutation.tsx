import { gql } from "@apollo/client";

const useRegisterAdminMutation = gql`
  mutation RegisterAdmin($username: String!, $email: String!, $password: String!, $confirmedPassword: String!) {
    registerAdmin(request: { username: $username, email: $email, password: $password, confirmedPassword: $confirmedPassword }) {
      result
    }
  }
`;

export default useRegisterAdminMutation;