import { gql } from "@apollo/client";

const useDeleteCategoriesMutation = gql`
  mutation DeleteCategories($ids: [UUID!]!) {
    deleteCategories(request: { ids: $ids }) {
      result
    }
  }
`;

export default useDeleteCategoriesMutation;
