import { useQuery } from "@tanstack/react-query";
import { getUniqueSupervisors } from "../../services/apiRequests_civil";

export function useSupervisors() {
  const {
    data: supervisors = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["supervisors"],
    queryFn: getUniqueSupervisors,
  });

  return { supervisors, isLoading, error };
}
