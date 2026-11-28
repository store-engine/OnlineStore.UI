import { gql } from "@apollo/client";

const useAddPhotoMutation = gql`
  mutation AddPhoto($productId: UUID!, $title: String!, $image: String!) {
    addPhoto(
      request: { productId: $productId, title: $title, image: $image }
    ) {
      result
    }
  }
`;

export default useAddPhotoMutation;
