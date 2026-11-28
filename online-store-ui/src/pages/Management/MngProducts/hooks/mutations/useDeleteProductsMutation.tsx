import { gql } from '@apollo/client';

const useDeleteProductsMutation = gql`
    mutation DeleteProducts($ids: [UUID!]!) {
        deleteProducts(request: { ids: $ids}) {
            result
        }
    }
`;

export default useDeleteProductsMutation;