import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getCivilScheduleData } from "../../services/apiRequests_civil_schedule";

export function useCivilSchedule({ jobPackId }) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  // Extract filter parameters
  const jobPackIdFilter =
    jobPackId || searchParams.get("job_pack_id_number") || "";
  const civilsCrewFilter = searchParams.get("civils_crew") || "";
  const oltNumberFilter = searchParams.get("olt_number") || "";

  const queryKey = [
    "civilSchedule",
    jobPackIdFilter,
    civilsCrewFilter,
    oltNumberFilter,
  ];

  const {
    isLoading: isLoadingCivilSchedule,
    data: { civilSchedule = [], totalCount = 0 } = {},
    error,
  } = useQuery({
    queryKey,
    queryFn: async () => {
      const result = await getCivilScheduleData({
        jobPackId: jobPackIdFilter,
        civilsCrew: civilsCrewFilter,
        oltNumber: oltNumberFilter,
      });

      return {
        civilSchedule: result.vmkDataObj || [],
        totalCount: result.totalCount || 0,
      };
    },
    keepPreviousData: true,
  });

  return {
    civilSchedule,
    isLoadingCivilSchedule,
    totalCount,
    error,
    invalidate: () => queryClient.invalidateQueries(queryKey),
  };
}
