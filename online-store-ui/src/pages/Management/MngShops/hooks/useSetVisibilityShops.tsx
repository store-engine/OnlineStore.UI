import { useMutation } from '@apollo/client';
import useSetVisibilityShopsMutation from './mutations/useSetVisibilityShopsMutation';

const useSetVisibilityShops = (ids: string[], isPublic: boolean) => {
    return useMutation(useSetVisibilityShopsMutation, {
        variables: { ids, isPublic},
        onError: () => {
        },
      });
};

export default useSetVisibilityShops;