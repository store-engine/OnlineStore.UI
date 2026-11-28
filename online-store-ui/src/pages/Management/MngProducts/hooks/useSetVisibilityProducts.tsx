import { useMutation } from '@apollo/client';
import useSetVisibilityProductsMutation from './mutations/useSetVisibilityProductsMutation';

const useSetVisibilityProducts = (ids: string[], isPublic: boolean) => {
    return useMutation(useSetVisibilityProductsMutation, {
        variables: { ids, isPublic},
        onError: () => {
        },
      });
};

export default useSetVisibilityProducts;