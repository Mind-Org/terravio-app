import { useQuery } from "@tanstack/react-query";
import { getRateCardData } from "../../services/apiRequests_cost_tracker_rate_card";

export function useRateCard() {
  const {
    isLoading,
    data: rateCardData = [],
    error,
  } = useQuery({
    queryKey: ["rateCard"],
    queryFn: getRateCardData,
  });

  return { isLoading, rateCardData, error };
}
