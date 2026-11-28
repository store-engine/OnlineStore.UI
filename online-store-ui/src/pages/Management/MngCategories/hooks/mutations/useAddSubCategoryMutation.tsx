import { gql } from "@apollo/client";

const useAddSubCategoryMutation = gql`
  mutation CreateSubCategory($name: String!, $categoryId: UUID!) {
    createSubCategory(request: { name: $name, categoryId: $categoryId }) {
      result
    }
  }
`;

export default useAddSubCategoryMutation;
