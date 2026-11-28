import { gql } from '@apollo/client';

const useDeleteProductMutation = gql`
    mutation DeleteProduct($id: UUID!) {
        deleteProduct(request: { id: $id}) {
            result
        }
    }
`;

export default useDeleteProductMutation;