import { useMutation } from '@apollo/client';
import useSetVisibilitySubCategoryMutation from './mutations/useSetVisibilitySubCategoryMutation';

const useSetVisibilitySubCategory = (ids: string[], isPublic: boolean) => {
    return useMutation(useSetVisibilitySubCategoryMutation, {
        variables: { ids, isPublic},
        onError: () => {
        },
      });
};

export default useSetVisibilitySubCategory;