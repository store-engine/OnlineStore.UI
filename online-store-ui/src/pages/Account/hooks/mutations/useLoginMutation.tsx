import { gql } from "@apollo/client";

export const useLoginMutation = gql`
  mutation Login($email: String!, $password: String!) {
    login(request: { email: $email, password: $password }) {
      tokenId
      expiration
      roles
    }
  }
`;