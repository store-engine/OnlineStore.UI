import { gql } from "@apollo/client";

const useDeleteShopsMutation = gql`
  mutation DeleteShops($ids: [UUID!]!) {
    deleteShops(request: { ids: $ids }) {
      result
    }
  }
`;

export default useDeleteShopsMutation;
