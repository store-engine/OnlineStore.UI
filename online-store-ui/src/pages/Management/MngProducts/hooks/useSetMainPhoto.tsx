import { useMutation } from '@apollo/client';
import useSetMainPhotoMutation from './mutations/useSetMainPhotoMutation';

const useSetMainPhoto = (photoId: string, productId: string) => {
    return useMutation(useSetMainPhotoMutation, {
        variables: { photoId, productId},
        // onCompleted: (data) => {
        //   console.log(data) // the response
        // },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useSetMainPhoto;