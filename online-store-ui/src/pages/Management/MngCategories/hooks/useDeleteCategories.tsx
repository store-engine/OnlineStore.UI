import { useMutation } from '@apollo/client';
import useDeleteCategoriesMutation from './mutations/useDeleteCategoriesMutation';

const useDeleteCategories = (ids: string[]) => {
    return useMutation(useDeleteCategoriesMutation, {
        variables: { ids},
        onError: () => {
        },
      });
};

export default useDeleteCategories;