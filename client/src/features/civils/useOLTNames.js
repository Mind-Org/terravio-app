import { useQuery } from "@tanstack/react-query";
import { getUniqueOLTNames } from "../../services/apiRequests_civil";

export function useOLTNames() {
  const {
    data: oltNames = {},
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["oltNames"],
    queryFn: getUniqueOLTNames,
    keepPreviousData: true,
    retry: false,
  });

  return { oltNames, isLoading, isFetching };
}
