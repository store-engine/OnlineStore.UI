import { useMutation } from '@apollo/client';
import useAddMngRoleFromUserMutation from './mutations/useAddMngRoleFromUserMutation';

const useAddMngRoleFromUser = (id: string) => {
    return useMutation(useAddMngRoleFromUserMutation, {
        variables: { id },
        onError: () => {
        },
      });
};

export default useAddMngRoleFromUser;