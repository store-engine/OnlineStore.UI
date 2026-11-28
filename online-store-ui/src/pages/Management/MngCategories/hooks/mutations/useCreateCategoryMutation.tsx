import { gql } from "@apollo/client";

const useCreateCategoryMutation = gql`
  mutation CreateCategory($name: String!, $description: String!) {
    createCategory(request: { name: $name, description: $description }) {
      result
    }
  }
`;

export default useCreateCategoryMutation;
