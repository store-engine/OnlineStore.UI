import { gql } from "@apollo/client";

export const useCategoriesQuery = gql`
  query Categories($skip: Int, $take: Int) {
    categories(skip: $skip, take: $take) {
      __typename
        totalCount
        items {
            __typename
            id
            name
            description
            subCategories {
                __typename
                id
                name
            }
        }
    }
  }
`;
