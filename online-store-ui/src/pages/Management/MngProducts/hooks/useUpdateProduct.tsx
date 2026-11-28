import { useMutation } from "@apollo/client";
import useUpdateProductMutation from "./mutations/useUpdateProductMutation";

const useUpdateProduct = (
  id: string,
  name: string,
  description: string,
  price: number,
  subCategoryId: string,
  isPublic: boolean
) => {
  return useMutation(useUpdateProductMutation, {
    variables: { id, name, description, price, subCategoryId, isPublic },
    // onCompleted: (data) => {
    //   console.log(data) // the response
    // },
    onError: () => {
      // console.log(error); // the error if that is the case
    },
  });
};

export default useUpdateProduct;
