import { gql } from '@apollo/client';

const removeUserFromShopMutation = gql`
    mutation RemoveUserFromShop($shopName: String!, $email: String!) {
        removeUserFromShop(request: { shopName: $shopName, email: $email }) {
            result
        }
    }
`;

export default removeUserFromShopMutation;