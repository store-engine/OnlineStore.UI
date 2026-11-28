import { gql } from "@apollo/client";

export const useAllCategoriesQuery = gql`
  query AllCategories($skip: Int, $take: Int) {
    allCategories(skip: $skip, take: $take) {
      __typename
      totalCount
      items {
        id
        name
        isPublic
        isDeleted
        description
        __typename
        subCategories {
          __typename
          id
          name
          isPublic
        }
      }
    }
  }
`;
