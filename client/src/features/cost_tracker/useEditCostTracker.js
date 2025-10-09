import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateCostTracker } from "../../services/apiRequests_cost_tracker";

export function useEditCostTracker() {
  const queryClient = useQueryClient();
  const { mutate: editCostTracker, isLoading: isEditing } = useMutation({
    mutationFn: ({ id, updates }) => {
      // Ensure numeric fields are converted to numbers
      const numericFields = [
        "commercial_status",
        "contractor_value",
        "afp_value",
      ];
      const processedUpdates = Object.entries(updates).reduce(
        (acc, [key, value]) => {
          acc[key] = numericFields.includes(key) ? Number(value) : value;
          return acc;
        },
        {}
      );
      return updateCostTracker({ id, updates: processedUpdates });
    },
    onSuccess: (data, variables) => {
      if (data.updateResults && data.updateResults[0]?.success) {
        toast.success("Cost Tracker successfully updated!");
        // Invalidate the costTracker query to update the table
        queryClient.invalidateQueries({ queryKey: ["costTracker"] });
        // Invalidate costTrackerFilters if commercial_status, Civils_Crew and Job_Pack_Status was updated on the /cost_tracker page
        if (
          "commercial_status" in variables.updates ||
          "Civils_Crew" in variables.updates ||
          "Job_Pack_Status" in variables.updates ||
          "Quantity_Summary" in variables.updates
        ) {
          queryClient.invalidateQueries({ queryKey: ["costTrackerFilters"] });
          queryClient.invalidateQueries({ queryKey: ["costTrackerReport"] });
        }
      } else {
        toast.error("Failed to update Cost Tracker");
      }
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update Cost Tracker");
    },
  });

  return { isEditing, editCostTracker };
}
