import { useMutation } from '@apollo/client';
import useDeleteShopsMutation from './mutations/useDeleteShopsMutations';

const useDeleteShops = (ids: string[]) => {
    return useMutation(useDeleteShopsMutation, {
        variables: { ids},
        onError: () => {
        },
      });
};

export default useDeleteShops;