import { gql } from "@apollo/client";

export const allUsersInShopQuery = gql`
  query AllUsersInShop($shopName: String!) {
    allUsersInShop(request: { shopName: $shopName }) {
      email
    }
  }
`;
