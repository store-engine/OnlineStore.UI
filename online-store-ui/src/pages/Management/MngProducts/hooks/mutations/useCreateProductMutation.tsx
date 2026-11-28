import { gql } from '@apollo/client';

const useCreateProductMutation = gql`
    mutation CreateProduct($shopName: String! , $name: String!, $subCategoryId: UUID!, $description: String!, $price: Decimal!) {
        createProduct(request: { shopName: $shopName, name: $name, subCategoryId: $subCategoryId, description: $description, price: $price}) {
            result
        }
    }
`;

export default useCreateProductMutation;