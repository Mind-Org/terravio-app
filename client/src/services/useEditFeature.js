import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFeatureRequest } from "./apiRequests_features_https";
import toast from "react-hot-toast";

// react query for updating features (fibre_ducts, chambers and blockages)
export function useEditFeature(featureType, oltName) {
  const queryClient = useQueryClient();
  const { mutate: editFeature, isLoading: isEditing } = useMutation({
    mutationFn: ({ id, updates }) =>
      updateFeatureRequest({ id, updates, featureType, oltName }),
    onSuccess: () => {
      toast.success(`${featureType} successfully updated!`);
      queryClient.invalidateQueries({ queryKey: [featureType] });
    },
    onError: (err) => toast.error(err.message || "Failed to update feature"),
  });

  return { isEditing, editFeature };
}
