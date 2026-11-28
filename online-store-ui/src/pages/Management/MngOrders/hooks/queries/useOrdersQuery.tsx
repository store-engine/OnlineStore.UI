import { gql } from "@apollo/client";

export const useOrdersQuery = gql`
  query Orders($skip: Int, $take: Int, $shops: [String!]!) {
    orders(skip: $skip, take: $take, request: { shops: $shops }) {
      totalCount
      items {
        id
        shopId
        shopName
        state
        createdAt
        productCount
      }
    }
  }
`;
