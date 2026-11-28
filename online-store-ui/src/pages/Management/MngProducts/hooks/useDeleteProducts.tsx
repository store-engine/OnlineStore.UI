import { useMutation } from '@apollo/client';
import useDeleteProductsMutation from './mutations/useDeleteProductsMutation';

const useDeleteProducts = (ids: string[]) => {
    return useMutation(useDeleteProductsMutation, {
        variables: { ids },
        // onCompleted: (data) => {
        //   console.log(data) // the response
        // },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useDeleteProducts;