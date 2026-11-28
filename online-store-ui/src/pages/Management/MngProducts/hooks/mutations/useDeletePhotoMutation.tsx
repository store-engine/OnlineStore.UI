import { gql } from '@apollo/client';

const useDeletePhotoMutation = gql`
    mutation DeletePhoto($id: UUID!, $productId: UUID!) {
        deletePhoto(request: { id: $id, productId: $productId}) {
            result
        }
    }
`;

export default useDeletePhotoMutation;