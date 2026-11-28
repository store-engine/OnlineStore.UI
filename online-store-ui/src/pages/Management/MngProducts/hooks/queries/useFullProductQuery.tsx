import { gql } from "@apollo/client";

export const useFullProductQuery = gql`
  query FullProduct($id: UUID!) {
    fullProduct(request: { id: $id }) {
      isDeleted
        isPublic
        count
        id
        name
        description
        price
        subCategory {
            id
            name
            categoryId
        }
        images {
            image
            id
            title
            isMain
        }
    }
  }
`;
