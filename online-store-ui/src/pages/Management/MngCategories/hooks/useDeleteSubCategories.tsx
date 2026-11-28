import { useMutation } from '@apollo/client';
import DeleteSubCategoriesMutation from './mutations/useDeleteSubCategoriesMutation';

const useDeleteSubCategories = (ids: string[]) => {
    return useMutation(DeleteSubCategoriesMutation, {
        variables: { ids},
        onError: () => {
        },
      });
};

export default useDeleteSubCategories;