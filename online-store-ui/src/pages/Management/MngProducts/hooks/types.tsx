import { SortDirection, ViewSize, PageViewType } from "../../../../hooks/types";
import { Scalars } from "../../../../services/types";

export type GetAllProductsResponse = {
  allProducts: {
    __typename?: "AllProductsCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<MngProduct>;
  };
};

export type MngProduct = {
  __typename?: "GetAllProductsResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  description: Scalars["String"];
  price: Scalars["Float"];
  categoryName: Scalars["String"];
  categoryId: Scalars["String"];
  image: Scalars["String"];
  isDeleted: Scalars["Bool"];
  isPublic: Scalars["Bool"];
  count: Scalars["Int"];
};

// type Category = {
//   __typename?: "Category";
//   id: Scalars["String"];
//   name: Scalars["String"];
// };

type SubCategory = {
  __typename?: "Category";
  id: Scalars["String"];
  name: Scalars["String"];
  categoryId: Scalars["String"];
};

export type GetFullProductResponse = {
  fullProduct: {
    __typename?: "GetFullProductResponse";
    id: Scalars["String"];
    name: Scalars["String"];
    description: Scalars["String"];
    price: Scalars["Float"];
    subCategory: SubCategory;
    image: Scalars["String"];
    isDeleted: Scalars["Bool"];
    isPublic: Scalars["Bool"];
    count: Scalars["Int"];
    images: Array<Image>;
  };
};

type Image = {
  __typename?: "FullProductImageResponse";
  id: Scalars["String"];
  image: Scalars["String"];
  title: Scalars["String"];
  isMain: Scalars["Bool"];
};

export type GetProductsResponse = {
  products: {
    __typename?: "ProductsCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<Product>;
  };
};

export type Product = {
  __typename?: "GetProductsResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  description: Scalars["String"];
  price: Scalars["Float"];
  categoryName: Scalars["String"];
  categoryId: Scalars["String"];
  subCategoryName: Scalars["String"];
  subCategoryId: Scalars["String"];
  image: Scalars["String"];
  shopName: Scalars["String"];
};

export type ProductState = {
  page: number;
  pageSize: number;
  selectedSort: {
    field: string;
    direction: SortDirection;
  };
  view: {
    viewSize: ViewSize;
    viewType: PageViewType;
  };
};

export type CartProduct = {
  id: string;
  name: string;
  price: string;
  count: number;
};

export type GetShopsResponse = {
  shops: {
    __typename?: "ShopsCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<Shop>;
  };
};

export type Shop = {
  __typename?: "ShopResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  description: Scalars["String"];
};

export type GetPhotosResponse = {
  photos: [
    {
      __typename?: "GetPhotosResponse";
      id: Scalars["Guid"];
      image: Scalars["String"];
    }
  ];
};
