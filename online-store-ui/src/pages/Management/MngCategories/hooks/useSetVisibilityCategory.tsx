import { useMutation } from '@apollo/client';
import useSetVisibilityCategoryMutation from './mutations/useSetVisibilityCategoryMutation';

const useSetVisibilityCategory = (ids: string[], isPublic: boolean) => {
    return useMutation(useSetVisibilityCategoryMutation, {
        variables: { ids, isPublic},
        onError: () => {
        },
      });
};

export default useSetVisibilityCategory;