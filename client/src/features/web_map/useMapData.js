import { useQuery } from "@tanstack/react-query";
import { getWebMaps } from "../../services/apiRequests_map";

export function useMapData() {
  // Fetch all web maps
  const {
    isLoading: isLoadingWebMaps,
    data: { webMaps } = { webMaps: [] },
    error: webMapsError,
  } = useQuery({
    queryKey: ["webMaps"],
    queryFn: getWebMaps,
    retry: false,
  });

  return {
    isLoading: isLoadingWebMaps,
    webMaps,
    error: webMapsError,
  };
}
