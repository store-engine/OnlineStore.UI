import { gql } from "@apollo/client";

export const useShopsQuery = gql`
  query AllShops($skip: Int, $take: Int) {
    allShops(skip: $skip, take: $take) {
      totalCount
      items {
        id
        name
        isPublic
        isDeleted
        description
        ownerEmail
        isOwner
      }
    }
  }
`;
