import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCostTrackerData } from "../../services/apiRequests_cost_tracker";
import { PAGE_SIZE_REPORTS } from "../../utils/constants";
import { useSearchParams } from "react-router-dom";

export function useCostTracker({
  page: propPage,
  sortBy: propSortBy,
  jobPackId,
  GlobalID,
}) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  // FILTERS
  const jobPackIdFilter = jobPackId || searchParams.get("job_pack_id") || "";
  const licenseNumberFilter = searchParams.get("license_number") || "";
  const civilsCrewFilter = searchParams.get("civils_crew") || "all";
  const oltNameFilter = searchParams.get("olt_name") || "all";
  const commercialStatusFilter = searchParams.get("commercial_status") || "all";
  const jobPackStatusFilter = searchParams.get("job_status") || "all";
  const sortByRaw =
    propSortBy || searchParams.get("sortBy") || "CreationDate-desc"; // Use propSortBy if provided
  const [field, direction] = sortByRaw.split("-");

  // PAGINATION
  const page =
    propPage ||
    (!searchParams.get("page") ? 1 : Number(searchParams.get("page")));

  // QUERY KEY
  const queryKey = [
    "costTracker",
    jobPackIdFilter,
    licenseNumberFilter,
    civilsCrewFilter,
    oltNameFilter,
    commercialStatusFilter,
    jobPackStatusFilter,
    sortByRaw,
    page,
    GlobalID,
  ];

  const {
    isLoading,
    isFetching,
    data: { costTrackerObjects = [], totalCount = 0 } = {},
    error,
  } = useQuery({
    queryKey,
    queryFn: () =>
      getCostTrackerData({
        page,
        limit: PAGE_SIZE_REPORTS,
        sortByField: field,
        sortByDirection: direction,
        jobPackId: jobPackIdFilter,
        licenseNumber: licenseNumberFilter,
        civilsCrew: civilsCrewFilter === "all" ? "" : civilsCrewFilter,
        oltName: oltNameFilter === "all" ? "" : oltNameFilter,
        commercialStatus:
          commercialStatusFilter === "all" ? "" : commercialStatusFilter,
        jobPackStatus: jobPackStatusFilter === "all" ? "" : jobPackStatusFilter,
        GlobalID,
      }),
    keepPreviousData: true,
  });

  // PREFETCHING
  const pageCount = Math.ceil(totalCount / PAGE_SIZE_REPORTS);

  // Prefetch next page
  if (page < pageCount) {
    const nextPageQueryKey = [
      "costTracker",
      jobPackIdFilter,
      licenseNumberFilter,
      civilsCrewFilter,
      oltNameFilter,
      commercialStatusFilter,
      jobPackStatusFilter,
      sortByRaw,
      page + 1,
    ];
    queryClient.prefetchQuery({
      queryKey: nextPageQueryKey,
      queryFn: () =>
        getCostTrackerData({
          page: page + 1,
          limit: PAGE_SIZE_REPORTS,
          sortByField: field,
          sortByDirection: direction,
          jobPackId: jobPackIdFilter,
          licenseNumber: licenseNumberFilter,
          civilsCrew: civilsCrewFilter === "all" ? "" : civilsCrewFilter,
          oltName: oltNameFilter === "all" ? "" : oltNameFilter,
          commercialStatus:
            commercialStatusFilter === "all" ? "" : commercialStatusFilter,
          jobPackStatus:
            jobPackStatusFilter === "all" ? "" : jobPackStatusFilter,
          GlobalID,
        }),
    });
  }

  // Prefetch previous page
  if (page > 1) {
    const prevPageQueryKey = [
      "costTracker",
      jobPackIdFilter,
      licenseNumberFilter,
      civilsCrewFilter,
      oltNameFilter,
      commercialStatusFilter,
      jobPackStatusFilter,
      sortByRaw,
      page - 1,
    ];
    queryClient.prefetchQuery({
      queryKey: prevPageQueryKey,
      queryFn: () =>
        getCostTrackerData({
          page: page - 1,
          limit: PAGE_SIZE_REPORTS,
          sortByField: field,
          sortByDirection: direction,
          jobPackId: jobPackIdFilter,
          licenseNumber: licenseNumberFilter,
          civilsCrew: civilsCrewFilter === "all" ? "" : civilsCrewFilter,
          oltName: oltNameFilter === "all" ? "" : oltNameFilter,
          commercialStatus:
            commercialStatusFilter === "all" ? "" : commercialStatusFilter,
          jobPackStatus:
            jobPackStatusFilter === "all" ? "" : jobPackStatusFilter,
          GlobalID,
        }),
    });
  }

  //console.log("Cost Tracker Data:", costTrackerObjects);

  return {
    costtracker: costTrackerObjects,
    isLoading,
    isFetching,
    totalCount,
    error,
    invalidate: () => queryClient.invalidateQueries(queryKey), // Add invalidate function
  };
}
