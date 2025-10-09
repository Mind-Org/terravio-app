import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCivil } from "../../services/apiRequests_civil_https";

export function useDeleteCivil() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteFeature } = useMutation({
    mutationFn: (id) => deleteCivil(id),
    onSuccess: () => {
      toast.success("Civils successfully deleted.");

      queryClient.invalidateQueries({
        queryKey: ["civils"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteFeature };
}
