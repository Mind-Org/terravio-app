import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCostTracker } from "../../services/apiRequests_cost_tracker";

export function useCreateCostTracker() {
  const queryClient = useQueryClient();
  const { mutate: addCostTracker, isLoading: isCreating } = useMutation({
    mutationFn: createCostTracker,
    onSuccess: () => {
      toast.success("New Cost Tracker successfully created!");
      queryClient.invalidateQueries({ queryKey: ["costTracker"] });
      queryClient.invalidateQueries({ queryKey: ["costTrackerFilters"] });
      queryClient.invalidateQueries({ queryKey: ["costTrackerReport"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, addCostTracker };
}
