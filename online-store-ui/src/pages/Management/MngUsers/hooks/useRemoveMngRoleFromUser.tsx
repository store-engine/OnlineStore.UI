import { useMutation } from '@apollo/client';
import useRemoveMngRoleFromUserMutation from './mutations/useRemoveMngRoleFromUserMutation';

const useRemoveMngRoleFromUser = (id: string) => {
    return useMutation(useRemoveMngRoleFromUserMutation, {
        variables: { id},
        onError: () => {
        },
      });
};

export default useRemoveMngRoleFromUser;