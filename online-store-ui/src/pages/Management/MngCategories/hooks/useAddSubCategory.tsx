import { useMutation } from '@apollo/client';
import useAddSubCategoryMutation from './mutations/useAddSubCategoryMutation';

const useAddSubCategory = (name: string, categoryId: string) => {
    return useMutation(useAddSubCategoryMutation, {
        variables: { name, categoryId},
        onError: () => {
        },
      });
};

export default useAddSubCategory;