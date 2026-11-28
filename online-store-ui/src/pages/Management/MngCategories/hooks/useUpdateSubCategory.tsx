import { useMutation } from '@apollo/client';
import useUpdateSubCategoryMutation from './mutations/useUpdateSubCategoryMutation';

const useUpdateSubCategory = () => {
    return useMutation(useUpdateSubCategoryMutation, {
        onError: () => {
        },
      });
};

export default useUpdateSubCategory;
