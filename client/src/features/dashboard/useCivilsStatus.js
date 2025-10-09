import { useQuery } from "@tanstack/react-query";
import { getUniqueCivilsStatus } from "../../services/apiRequests_civil";
import { civilStatusMap } from "../../data/data-vm-mapping";

export function useCivilsStatus() {
  const {
    data: rawCivilsStatus = {},
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["civilsStatus"],
    queryFn: getUniqueCivilsStatus,
    keepPreviousData: true,
    retry: false,
  });

  // Convert raw counts to a structured array
  const civilsStatus = Object.entries(civilStatusMap).map(([code, label]) => ({
    code: Number(code),
    label,
    count: rawCivilsStatus[code] || 0, // Use actual count if \available, otherwise default to 0
  }));

  return { civilsStatus, isLoading, isFetching };
}
