import { useQuery } from "@tanstack/react-query";
import { getCostTrackerReport } from "../../services/apiRequests_cost_tracker";

export function useCostTrackerReport() {
  const {
    isLoading,
    data: { costTrackerDashboardReport = [] } = {},
    error,
  } = useQuery({
    queryKey: ["costTrackerReport"],
    queryFn: getCostTrackerReport,
  });

  return {
    costTrackerDashboardReport,
    isLoading,
    error,
  };
}
