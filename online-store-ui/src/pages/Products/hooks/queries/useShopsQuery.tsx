import { gql } from "@apollo/client";

export const useShopsQuery = gql`
  query Shops($skip: Int, $take: Int) {
    shops(skip: $skip, take: $take) {
      totalCount
      items {
        id
        name
        description
      }
    }
  }
`;
