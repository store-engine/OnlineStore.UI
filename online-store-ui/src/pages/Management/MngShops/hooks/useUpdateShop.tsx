
import { useMutation } from '@apollo/client';
import useUpdateShopMutation from './mutations/useUpdateShopMutation';

const useUpdateShop = (shopName: string, description: string) => {
    return useMutation(useUpdateShopMutation, {
        variables: { shopName, description },
        onError: () => {
        },
      });
};

export default useUpdateShop;