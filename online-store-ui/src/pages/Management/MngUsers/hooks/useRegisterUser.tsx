import { useMutation } from '@apollo/client';
import useRegisterUserMutation from './mutations/useRegisterUserMutation';

const useRegisterUser = (username: string, email: string, password: string, confirmedPassword: string) => {
    return useMutation(useRegisterUserMutation, {
        variables: { username, email, password, confirmedPassword},
        onError: () => {
        },
      });
};

export default useRegisterUser;