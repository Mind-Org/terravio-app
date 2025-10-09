import { useQuery } from "@tanstack/react-query";
import { fetchAllCivilStatus } from "../../services/apiRequests_features_fetch";

// used for SummaryChildOverview - ProgressBar
export function useBlockage_CivilStatus(jobPackId) {
  const { isLoading, data, error } = useQuery({
    queryKey: ["blockages"],
    queryFn: () => fetchAllCivilStatus("blockages"),
    keepPreviousData: true,
  });

  return {
    civilStatusCounts: data?.civilStatusCountsByJobPack?.[jobPackId] || {},
    isLoading,
    error,
  };
}
