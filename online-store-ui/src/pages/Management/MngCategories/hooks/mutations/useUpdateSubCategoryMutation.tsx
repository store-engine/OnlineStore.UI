import { gql } from "@apollo/client";

const useUpdateSubCategoryMutation = gql`
  mutation UpdateSubCategory($request: UpdateSubCategoryRequestInput!) {
    updateSubCategory(request: $request) {
      result {
        id
        name
        description
      }
    }
  }
`;

export default useUpdateSubCategoryMutation;
