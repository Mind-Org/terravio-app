import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCostTracker } from "../../services/apiRequests_cost_tracker";

export function useDeleteCostTracker() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteCostTrackerFn } = useMutation({
    mutationFn: (id) => deleteCostTracker(id),
    onSuccess: () => {
      toast.success("Cost Tracker successfully deleted.");
      queryClient.invalidateQueries({
        queryKey: ["costTracker"],
        refetchType: "active",
        predicate: (query) => query.queryKey[0] === "costTracker", // Invalidate all costtracker queries
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteCostTracker: deleteCostTrackerFn };
}
