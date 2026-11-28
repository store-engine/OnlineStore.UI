import { gql } from "@apollo/client";

const DeleteSubCategoriesMutation = gql`
  mutation DeleteSubCategories($ids: [UUID!]!) {
    deleteSubCategories(request: { ids: $ids }) {
      result
    }
  }
`;

export default DeleteSubCategoriesMutation;
