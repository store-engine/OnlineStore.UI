import { gql } from "@apollo/client";

export const useProductsQuery = gql`
  query Products(
    $skip: Int
    $take: Int
    $order: [GetProductsResponseSortInput!]
    $where: GetProductsResponseFilterInput
  ) {
    products(
      skip: $skip, 
      take: $take, 
      order: $order,
      where: $where
      ) {
      totalCount
      items {
        id
        name
        description
        price
        subCategoryName
        subCategoryId
        categoryName
        categoryId
        image
        shopName
      }
    }
  }
`;
