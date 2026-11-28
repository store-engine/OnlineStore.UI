import { gql } from "@apollo/client";

export const useAllProductsQuery = gql`
  query AllProducts($skip: Int, $take: Int, $shopName: String!, $order: [GetAllProductsResponseSortInput!]) {
    allProducts(skip: $skip, take: $take, request: { shopName: $shopName }, order: $order) {
      totalCount
      items {
        isDeleted
        isPublic
        count
        id
        name
        description
        price
        categoryName
        categoryId
        image
      }
    }
  }
`;
