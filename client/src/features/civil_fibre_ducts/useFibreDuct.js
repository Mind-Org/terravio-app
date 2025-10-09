import { useQuery } from "@tanstack/react-query";
import { fetchAllFeatures } from "../../services/apiRequests_features_fetch";
import { useParams } from "react-router-dom";

export function useFibreDuct() {
  const { job_pack_id } = useParams();

  const {
    isLoading,
    data: fibreDucts,
    error,
  } = useQuery({
    queryKey: ["fibre_ducts", job_pack_id],
    queryFn: () => fetchAllFeatures("fibre_ducts", job_pack_id),
    keepPreviousData: true,
    retry: false,
  });

  return { fibreDucts, isLoading, error };
}

// use for data labed if there is form inside the fibre_ducts : e.g. Fibre Ducts (12) with (0) form
export function useFibreDuctId(job_pack_id) {
  const {
    isLoading,
    data: fibreDucts,
    error,
  } = useQuery({
    queryKey: ["fibre_ducts", job_pack_id],
    queryFn: () => fetchAllFeatures("fibre_ducts", job_pack_id),
    keepPreviousData: true,
    retry: false,
  });

  return { fibreDucts, isLoading, error };
}
