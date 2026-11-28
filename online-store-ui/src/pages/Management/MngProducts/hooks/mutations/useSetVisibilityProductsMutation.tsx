import { gql } from "@apollo/client";

const useSetVisibilityProductsMutation = gql`
  mutation SetVisibilityProducts($ids: [UUID!]!, $isPublic: Boolean!) {
    setVisibilityProducts(request: { ids: $ids, isPublic: $isPublic }) {
      result
    }
  }
`;

export default useSetVisibilityProductsMutation;
