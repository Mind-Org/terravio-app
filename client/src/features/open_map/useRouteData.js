import { useQuery } from "@tanstack/react-query";
import {
  callActionDirectionForMap,
  getAllPolygonForMap,
} from "../../services/apiRequests_map";
import { useSearchParams } from "react-router-dom";

export function useRouteData({ stops }) {
  const {
    data: routeData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["routeData", stops],
    queryFn: () => {
      if (!stops || !Array.isArray(stops) || stops.length < 2) {
        throw new Error(
          "At least two valid coordinates are required for routing."
        );
      }
      return callActionDirectionForMap({ stops });
    },
    retry: false,
    enabled: !!stops && Array.isArray(stops) && stops.length >= 2,
  });

  return { routeData, isLoading, isError, error };
}

export function useCivilForMap() {
  const [searchParams] = useSearchParams();
  const jobPackIdFilter = searchParams.get("job_pack_id") || "";

  const queryKey = ["civils_map", jobPackIdFilter];

  const {
    isLoading,
    isFetching,
    data: { polygonObjects: civils } = {},
    error,
  } = useQuery({
    queryKey,
    queryFn: () =>
      getAllPolygonForMap({
        job_pack_id: jobPackIdFilter,
      }),
    keepPreviousData: true,
  });

  return {
    civils: civils || [],
    isLoading,
    isFetching,
    error,
  };
}
