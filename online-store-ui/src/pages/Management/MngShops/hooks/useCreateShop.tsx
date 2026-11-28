import { useMutation } from '@apollo/client';
import useCreateShopMutation from './mutations/useCreateShopMutation';

const useCreateShop = (name: string, description: string) => {
    return useMutation(useCreateShopMutation, {
        variables: { name, description },
        // onCompleted: (data) => {
        //   console.log(data) // the response
        // },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useCreateShop;