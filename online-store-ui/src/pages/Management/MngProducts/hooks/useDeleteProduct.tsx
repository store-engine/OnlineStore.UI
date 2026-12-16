import { useMutation } from '@apollo/client';
import useDeleteProductMutation from './mutations/useDeleteProductMutation';

const useDeleteProduct = (id: string) => {
    return useMutation(useDeleteProductMutation, {
        variables: { id },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useDeleteProduct;