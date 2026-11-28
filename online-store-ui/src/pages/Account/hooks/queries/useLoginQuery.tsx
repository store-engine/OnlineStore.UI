import { gql } from "@apollo/client";

export const useLoginQuery = gql`
  query Login($username: String!, $password: String!) {
    login(request: { username: $username, password: $password }) {
      tokenId
      expiration
    }
  }
`;