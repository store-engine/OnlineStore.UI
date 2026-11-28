import { gql } from "@apollo/client";

const useSetVisibilityCategoryMutation = gql`
  mutation SetVisibilityCategories($ids: [UUID!]!, $isPublic: Boolean!) {
    setVisibilityCategories(request: { ids: $ids, isPublic: $isPublic }) {
      result
    }
  }
`;

export default useSetVisibilityCategoryMutation;
