import { useQuery } from "@tanstack/react-query";
import { fetchAllCivilStatus } from "../../services/apiRequests_features_fetch";

// used for SummaryChildOverview - ProgressBar
export function useFibreDuct_CivilStatus(jobPackId) {
  const { isLoading, data, error } = useQuery({
    queryKey: ["fibre_ducts"],
    queryFn: () => fetchAllCivilStatus("fibre_ducts"),
    keepPreviousData: true,
  });

  return {
    civilStatusCounts: data?.civilStatusCountsByJobPack?.[jobPackId] || {},
    isLoading,
    error,
  };
}
