import { gql } from "@apollo/client";

const useRemoveMngRoleFromUserMutation = gql`
  mutation RemoveManagerRoleFromUser($id: String!) {
    removeManagerRoleFromUser(request: { id: $id }) {
      result
    }
  }
`;

export default useRemoveMngRoleFromUserMutation;
