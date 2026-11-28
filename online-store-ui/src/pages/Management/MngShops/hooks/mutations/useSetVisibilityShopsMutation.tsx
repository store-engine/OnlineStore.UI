import { gql } from "@apollo/client";

const useSetVisibilityShopsMutation = gql`
  mutation SetShopsVisibility($ids: [UUID!]!, $isPublic: Boolean!) {
    setShopsVisibility(request: { ids: $ids, isPublic: $isPublic }) {
      result
    }
  }
`;

export default useSetVisibilityShopsMutation;
