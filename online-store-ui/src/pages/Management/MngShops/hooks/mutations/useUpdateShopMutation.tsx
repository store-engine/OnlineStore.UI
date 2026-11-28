import { gql } from '@apollo/client';

const useUpdateShopMutation = gql`
    mutation UpdateShop($shopName: String!, $description: String!) {
        updateShop(request: { name: $shopName, description: $description }) {
            result
        }
    }
`;

export default useUpdateShopMutation;