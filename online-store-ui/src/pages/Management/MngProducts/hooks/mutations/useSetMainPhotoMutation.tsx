import { gql } from '@apollo/client';

const useSetMainPhotoMutation = gql`
    mutation SetMainPhoto($photoId: UUID!, $productId: UUID!) {
        setMainPhoto(request: { photoId: $photoId, productId: $productId}) {
            result
        }
    }
`;

export default useSetMainPhotoMutation;