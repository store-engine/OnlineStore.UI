
import { useMutation } from '@apollo/client';
import useAddUserToShopMutation from './mutations/useAddUserToShopMutation';

const useAddUserToShop = (shopName: string, email: string) => {
    return useMutation(useAddUserToShopMutation, {
        variables: { shopName, email },
        // onCompleted: (data) => {
        //   console.log(data) // the response
        // },
        onError: () => {
          // console.log(error); // the error if that is the case
        },
      });
};

export default useAddUserToShop;