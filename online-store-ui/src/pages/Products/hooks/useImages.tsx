import { useQuery } from "@apollo/client";
import { GetPhotosResponse } from "../../Management/MngProducts/hooks/types";
import { useImagesQuery } from "./queries/useImagesQuery";

const useImages = (ids: string[]) => {
  return useQuery<GetPhotosResponse>(useImagesQuery, {
    variables: { ids },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useImages;
