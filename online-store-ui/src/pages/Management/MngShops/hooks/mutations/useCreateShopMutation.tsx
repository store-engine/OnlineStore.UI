import { gql } from '@apollo/client';

const useCreateShopMutation = gql`
    mutation CreateShop($name: String!, $description: String!) {
        createShop(request: { name: $name, description: $description }) {
            result
        }
    }
`;

export default useCreateShopMutation;