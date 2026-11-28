import { gql } from "@apollo/client";

const useAddMngRoleFromUserMutation = gql`
  mutation AddManagerRoleToUser($id: String!) {
    addManagerRoleToUser(request: { id: $id }) {
      result
    }
  }
`;

export default useAddMngRoleFromUserMutation;
