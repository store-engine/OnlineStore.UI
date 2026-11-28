import { useMutation } from '@apollo/client';
import useRegisterAdminMutation from './mutations/useRegisterAdminMutation';

const useRegisterAdmin = (username: string, email: string, password: string, confirmedPassword: string) => {
    return useMutation(useRegisterAdminMutation, {
        variables: { username, email, password, confirmedPassword},
        onError: () => {
        },
      });
};

export default useRegisterAdmin;