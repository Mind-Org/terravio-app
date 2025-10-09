// useCivilDetails.js - New hook to fetch details by job_pack_id
import { useQuery } from "@tanstack/react-query";
import { getCivilDetailsByJobPackId } from "../../services/apiRequests_civil";

export function useCivilDetails(job_pack_id) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["civil", job_pack_id],
    queryFn: () => getCivilDetailsByJobPackId(job_pack_id),
    enabled: !!job_pack_id, // Only run when job_pack_id is provided
  });

  return {
    civilDetails: data,
    isLoading,
    error,
  };
}
