import { gql } from "@apollo/client";

export const useImagesQuery = gql`
  query Photos($ids: [UUID!]!) {
    photos(request: { ids: $ids }) {
      id
      image
    }
  }
`;
