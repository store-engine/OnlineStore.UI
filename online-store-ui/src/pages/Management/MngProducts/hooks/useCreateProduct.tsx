import { useMutation } from '@apollo/client';
import useCreateProductMutation from './mutations/useCreateProductMutation';

const useCreateProduct = (shopName: string , name: string, description: string, price: number, subCategoryId: string) => {
    return useMutation(useCreateProductMutation, {
        variables: { shopName, name, description, price, subCategoryId},
        // onCompleted: (data) => {
        //   console.log(data) // the response
        // },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useCreateProduct;