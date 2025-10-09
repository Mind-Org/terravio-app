import { useQuery } from "@tanstack/react-query";
import { getUniqueCrews } from "../../services/apiRequests_civil";

export function useCivilsCrew() {
  const {
    data: civils_crews = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["civils_crews"],
    queryFn: getUniqueCrews,
  });

  return { civils_crews, isLoading, error };
}
