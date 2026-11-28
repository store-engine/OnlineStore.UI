import { gql } from "@apollo/client";

const useSetVisibilitySubCategoryMutation = gql`
  mutation SetVisibilitySubCategories($ids: [UUID!]!, $isPublic: Boolean!) {
    setVisibilitySubCategories(request: { ids: $ids, isPublic: $isPublic }) {
      result
    }
  }
`;

export default useSetVisibilitySubCategoryMutation;
