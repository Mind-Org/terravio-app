import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateAssignRequest } from "./apiRequests_civil_https";

export function useEditAssignFieldCivil() {
  const queryClient = useQueryClient();
  const { mutate: editAssignFeature, isLoading: isEditingAssign } = useMutation(
    {
      mutationFn: ({ id, assignValue }) =>
        updateAssignRequest({ id, assignValue }),
      onSuccess: (data) => {
        toast.success("Assignment status successfully updated!");
        queryClient.invalidateQueries({ queryKey: ["civils"] });
        return data;
      },
      onError: (err) => {
        console.error("Mutation error:", err);
        toast.error(`Failed to update assignment status: ${err.message}`);
      },
    }
  );

  return { isEditingAssign, editAssignFeature };
}
