import { useMutation } from '@apollo/client';
import useCreateCategoryMutation from './mutations/useCreateCategoryMutation';

const useCreateCategory = (name: string, description: string) => {
    return useMutation(useCreateCategoryMutation, {
        variables: { name, description},
        onError: () => {
        },
      });
};

export default useCreateCategory;