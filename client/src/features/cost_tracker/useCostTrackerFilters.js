import { useQuery } from "@tanstack/react-query";
import { getCostTrackerFilterData } from "../../services/apiRequests_cost_tracker";

export function useCostTrackerFilters() {
  const {
    isLoading,
    data: {
      crews = [],
      oltNames = [],
      commercialStatus = [],
      jobStatuses = [],
      totalCountVMKData = { count: 0 },
    } = {},
    error,
  } = useQuery({
    queryKey: ["costTrackerFilters"],
    queryFn: getCostTrackerFilterData,
  });

  const crewsCounts = crews.reduce((acc, crew) => {
    acc[crew] = (acc[crew] || 0) + 1;
    return acc;
  }, {});

  // Extract distinct Crews
  const distinctCrews = Object.keys(crewsCounts);

  // Process commercialStatus to get distinct values and their counts
  const commercialStatusCounts = commercialStatus.reduce((acc, status) => {
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  // Job_Pack_Status field get distinct values
  const jobStatusCounts = jobStatuses.reduce((acc, job_status) => {
    acc[job_status] = (acc[job_status] || 0) + 1;
    return acc;
  }, {});

  const distinctJobStatus = Object.keys(jobStatusCounts);

  // Extract distinct commercial statuses
  const distinctCommercialStatus = Object.keys(commercialStatusCounts).map(
    Number
  );

  return {
    crews: distinctCrews,
    crewsCounts,
    oltNames,
    commercialStatus: distinctCommercialStatus,
    commercialStatusCounts,
    jobStatuses: distinctJobStatus,
    jobStatusCounts,
    totalCountVMKData,
    isLoading,
    error,
  };
}
