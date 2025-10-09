import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPolygonReqData } from "../../services/apiRequests_civil";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";
import { useDomainMappings } from "../../services/useDomainMap"; // Import the new hook

export function useCivils() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  // domain map for the vmk_web_app 3
  const {
    domainMappings,
    isLoading: isDomainLoading,
    error: domainError,
  } = useDomainMappings(3);

  // mapping for the VMK_Civils_Status_Boundary 0
  const {
    domainMappings: domainMapPolygon,
    isLoading: isDomainPolygonLoading,
    error: domainPolygonError,
  } = useDomainMappings();

  // FILTER
  const civilsStatusFilter = searchParams.get("civils_status") || "all";
  const jobPackIdFilter = searchParams.get("job_pack_id") || "";
  const sortByRaw = searchParams.get("sortBy") || "CreationDate-desc";
  const [field, direction] = sortByRaw.split("-");
  const oltNameFilter = searchParams.get("olt_name") || "all";
  const supervisorFilter = searchParams.get("supervisor") || "all";
  const civils_crewFilter = searchParams.get("civils_crew") || "all";
  const globalIDFilter = searchParams.get("global_id")?.split(",") || null;

  // PAGINATION
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  // query key that includes all filter parameters
  const queryKey = [
    "civils",
    jobPackIdFilter,
    civilsStatusFilter,
    oltNameFilter,
    supervisorFilter,
    civils_crewFilter,
    globalIDFilter,
    sortByRaw,
    page,
  ];

  const {
    isLoading,
    isFetching,
    data: { polygonObjects: civils, totalPolygonCount } = {},
    error,
  } = useQuery({
    queryKey,
    queryFn: () =>
      getPolygonReqData({
        civilsStatusFilter,
        job_pack_id: jobPackIdFilter,
        sortByField: field,
        sortByDirection: direction,
        oltNameFilter,
        supervisorFilter,
        civils_crewFilter,
        globalIDFilter,
        page,
        limit: PAGE_SIZE,
      }),
    keepPreviousData: true,
  });

  // PREFETCHING
  const pageCount = Math.ceil((totalPolygonCount || 0) / PAGE_SIZE);

  // Prefetch next page if available
  if (page < pageCount) {
    const nextPageQueryKey = [
      "civils",
      jobPackIdFilter,
      civilsStatusFilter,
      oltNameFilter,
      supervisorFilter,
      civils_crewFilter,
      globalIDFilter,
      sortByRaw,
      page + 1,
    ];

    queryClient.prefetchQuery({
      queryKey: nextPageQueryKey,
      queryFn: () =>
        getPolygonReqData({
          civilsStatusFilter,
          job_pack_id: jobPackIdFilter,
          sortByField: field,
          sortByDirection: direction,
          oltNameFilter,
          supervisorFilter,
          civils_crewFilter,
          globalIDFilter,
          page: page + 1,
          limit: PAGE_SIZE,
        }),
    });
  }

  // Prefetch previous page if available
  if (page > 1) {
    const prevPageQueryKey = [
      "civils",
      jobPackIdFilter,
      civilsStatusFilter,
      oltNameFilter,
      supervisorFilter,
      civils_crewFilter,
      globalIDFilter,
      sortByRaw,
      page - 1,
    ];

    queryClient.prefetchQuery({
      queryKey: prevPageQueryKey,
      queryFn: () =>
        getPolygonReqData({
          civilsStatusFilter,
          job_pack_id: jobPackIdFilter,
          sortByField: field,
          sortByDirection: direction,
          oltNameFilter,
          supervisorFilter,
          civils_crewFilter,
          globalIDFilter,
          page: page - 1,
          limit: PAGE_SIZE,
        }),
    });
  }

  return {
    isLoading,
    isFetching,
    error,
    civils: civils || [],
    totalPolygonCount: totalPolygonCount || 0,
    domainMappings,
    isDomainLoading: isDomainLoading || isDomainPolygonLoading,
    domainError: domainError || domainPolygonError,
    domainMapPolygon,
  };
}
