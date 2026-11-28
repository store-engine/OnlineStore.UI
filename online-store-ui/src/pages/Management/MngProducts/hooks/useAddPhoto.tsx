import { useMutation } from "@apollo/client";
import useAddPhotoMutation from "./mutations/useAddPhotoMutation";

const useAddPhoto = (productId: string, title: string, image: string) => {
  return useMutation(useAddPhotoMutation, {
    variables: { productId, title, image },
    // onCompleted: (data) => {
    //   console.log(data) // the response
    // },
    onError: () => {
      // console.log(error); // the error if that is the case
    },
  });
};

export default useAddPhoto;
