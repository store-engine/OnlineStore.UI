
import { useMutation } from '@apollo/client';
import useUpdateOrderStateMutation from './Mutation/useUpdateOrderStateMutation';

const useUpdateOrderState = (id: string, shopName: string, state: string) => {
    return useMutation(useUpdateOrderStateMutation, {
        variables: { id, shopName, state },
        onError: () => {
        },
      });
};

export default useUpdateOrderState