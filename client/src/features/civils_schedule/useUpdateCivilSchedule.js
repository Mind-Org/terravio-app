// useUpdateCivilSchedule.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateDataToHiddenFields } from "../../services/apiRequests_civil_https";

export function useUpdateCivilSchedule(jobPackId) {
  const queryClient = useQueryClient();

  const { mutate: updateTask, isLoading: isUpdating } = useMutation({
    mutationFn: ({ id, updates }) => updateDataToHiddenFields({ id, updates }),
    onSuccess: (data) => {
      toast.success("Task successfully updated!");
      queryClient.invalidateQueries({ queryKey: ["civilSchedule", jobPackId] });
      return data;
    },
    onError: (err) => {
      toast.error(`Failed to update task: ${err.message}`);
      return err;
    },
  });

  return { updateTask, isUpdating };
}
