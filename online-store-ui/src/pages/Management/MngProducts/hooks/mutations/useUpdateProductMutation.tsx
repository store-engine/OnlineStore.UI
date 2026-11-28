import { gql } from "@apollo/client";

const useUpdateProductMutation = gql`
  mutation UpdateProduct(
    $id: UUID!
    $name: String!
    $description: String!
    $price: Decimal!
    $subCategoryId: UUID!
    $isPublic: Boolean!
  ) {
    updateProduct(
      request: {
        id: $id
        name: $name
        description: $description
        price: $price
        subCategoryId: $subCategoryId
        isPublic: $isPublic
      }
    ) {
      result {
        id
      }
    }
  }
`;

export default useUpdateProductMutation;
