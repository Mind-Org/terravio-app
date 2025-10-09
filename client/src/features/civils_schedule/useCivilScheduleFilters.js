import { useQuery } from "@tanstack/react-query";
import { getCivilScheduleFilterData } from "../../services/apiRequests_civil_schedule";

export function useCivilScheduleFilters() {
  const {
    isLoading,
    data: { crews = [], oltNumber = [], totalCountVMKData = { count: 0 } } = {},
    error,
  } = useQuery({
    queryKey: ["civilScheduleFilters"],
    queryFn: getCivilScheduleFilterData,
  });

  const crewsCounts = crews.reduce((acc, crew) => {
    acc[crew.civils_crew] = crew.total_jobs;
    return acc;
  }, {});

  const oltCounts = oltNumber.reduce((acc, olt) => {
    acc[olt] = (acc[olt] || 0) + 1;
    return acc;
  }, {});

  return {
    crews,
    crewsCounts,
    oltNumber,
    oltCounts,
    totalCountVMKData,
    isLoading,
    error,
  };
}
