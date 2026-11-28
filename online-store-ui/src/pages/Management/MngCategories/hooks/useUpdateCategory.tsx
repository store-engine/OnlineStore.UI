import { useMutation } from '@apollo/client';
import useUpdateCategoryMutation from './mutations/useUpdateCategoryMutation';

const useUpdateCategory = () => {
    return useMutation(useUpdateCategoryMutation, {
        onError: () => {
        },
      });
};

export default useUpdateCategory;
