import { gql } from "@apollo/client";

export const useAllUsersQuery = gql`
  query Users($skip: Int, $take: Int) {
    users(skip: $skip, take: $take) {
      totalCount
      items {
        id
        userName
        email
        emailConfirmed
        role
      }
    }
  }
`;
