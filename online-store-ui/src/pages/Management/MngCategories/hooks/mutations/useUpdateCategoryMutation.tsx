import { gql } from "@apollo/client";

const useUpdateCategoryMutation = gql`
  mutation UpdateCategory($request: UpdateCategoryRequestInput!) {
    updateCategory(request: $request) {
      result {
        id
        name
        description
      }
    }
  }
`;

export default useUpdateCategoryMutation;
