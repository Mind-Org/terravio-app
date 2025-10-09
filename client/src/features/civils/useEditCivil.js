import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateRequest } from "../../services/apiRequests_civil_https";

// updating polygon for /0/query using updateRequest
export function useEditCivil() {
  const queryClient = useQueryClient();
  const { mutate: editFeature, isLoading: isEditing } = useMutation({
    mutationFn: ({ id, updates }) => updateRequest({ id, updates }), // Pass id and updates
    onSuccess: (data) => {
      toast.success("Civil successfully updated!");
      queryClient.invalidateQueries({ queryKey: ["civils"] });
      return data; // Return data for onSuccess callback
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editFeature };
}
