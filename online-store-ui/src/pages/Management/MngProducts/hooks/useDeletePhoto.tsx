import { useMutation } from '@apollo/client';
import useDeletePhotoMutation from './mutations/useDeletePhotoMutation';

const useDeletePhoto = (id: string, productId: string) => {
    return useMutation(useDeletePhotoMutation, {
        variables: { id, productId},
        // onCompleted: (data) => {
        //   console.log(data) // the response
        // },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useDeletePhoto;