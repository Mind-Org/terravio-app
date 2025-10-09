import { useQuery } from "@tanstack/react-query";
import { fetchAllFeatures } from "../../services/apiRequests_features_fetch";
import { useParams } from "react-router-dom";

export function useBlockages() {
  const { job_pack_id } = useParams();

  const {
    isLoading,
    data: blockages,
    error,
  } = useQuery({
    queryKey: ["blockages", job_pack_id],
    queryFn: () => fetchAllFeatures("blockages", job_pack_id),
    keepPreviousData: true,
    retry: false,
  });

  return { blockages, isLoading, error };
}

// use for data labed if there is form inside the blockages : e.g. Blockages (12) with (0) form
export function useBlockagesId(job_pack_id) {
  const {
    isLoading,
    data: blockages,
    error,
  } = useQuery({
    queryKey: ["blockages", job_pack_id],
    queryFn: () => fetchAllFeatures("blockages", job_pack_id),
    keepPreviousData: true,
    retry: false,
  });

  return { blockages, isLoading, error };
}
