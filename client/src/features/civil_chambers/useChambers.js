import { useQuery } from "@tanstack/react-query";
import { fetchAllFeatures } from "../../services/apiRequests_features_fetch";
import { useParams } from "react-router-dom";

export function useChambers() {
  const { job_pack_id } = useParams();

  const {
    isLoading,
    data: chambers,
    error,
  } = useQuery({
    queryKey: ["chambers", job_pack_id],
    queryFn: () => fetchAllFeatures("chambers", job_pack_id),
    keepPreviousData: true,
    retry: false,
  });

  return { chambers, isLoading, error };
}

// use for data labed if there is form inside the chambers : e.g. Chambers (12) with (0) form
export function useChambersId(job_pack_id) {
  const {
    isLoading,
    data: chambers,
    error,
  } = useQuery({
    queryKey: ["chambers", job_pack_id],
    queryFn: () => fetchAllFeatures("chambers", job_pack_id),
    keepPreviousData: true,
    retry: false,
  });

  return { chambers, isLoading, error };
}
