import { Scalars } from "../../../../services/types";

export type GetAllCategoriesResponse = {
  allCategories: {
    __typename?: "AllCategoriesCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<MngCategory>;
  };
};

export type MngCategory = {
  __typename?: "GetAllCategoriesResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  description: Scalars["String"];
  isDeleted: Scalars["Bool"];
  isPublic: Scalars["Bool"];
  subCategories: Array<SubCategory>;
};

export type SubCategory = {
  __typename?: "GetSubCategoryResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  isPublic: Scalars["Bool"];
};

export type GetCategoriesResponse = {
  categories: {
    __typename?: "CategoriesCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<Category>;
  };
};

export type Category = {
  __typename?: "GetCategoriesResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  description: Scalars["String"];
  
  subCategories: Array<SubCategory>;
};