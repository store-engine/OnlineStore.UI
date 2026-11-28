import { gql } from '@apollo/client';

const useAddUserToShopMutation = gql`
    mutation AddUserToShop($shopName: String!, $email: String!) {
        addUserToShop(request: { shopName: $shopName, email: $email }) {
            isSuccess
        }
    }
`;

export default useAddUserToShopMutation;