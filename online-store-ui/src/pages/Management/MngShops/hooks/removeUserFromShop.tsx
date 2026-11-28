
import { useMutation } from '@apollo/client';
import removeUserFromShopMutation from './mutations/removeUserFromShopMutation';

export function useRemoveUserFromShop(shopName: string, email: string) {
    return useMutation(removeUserFromShopMutation, {
        variables: { shopName, email },
        onError: () => {
        },
      });
}

export default useRemoveUserFromShop;