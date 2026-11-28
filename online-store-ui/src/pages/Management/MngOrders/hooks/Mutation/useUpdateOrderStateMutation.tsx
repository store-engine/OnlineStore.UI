import { gql } from "@apollo/client";

const useUpdateOrderStateMutation = gql`
  mutation UpdateOrderState($id: UUID!, $shopName: String!, $state: String!) {
    updateOrderState(request: { id: $id, shopName: $shopName, state: $state }) {
      result
    }
  }
`;

export default useUpdateOrderStateMutation;
