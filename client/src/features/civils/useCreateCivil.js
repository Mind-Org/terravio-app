import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCivil } from "../../services/apiRequests_civil_https";

export function useCreateCivil() {
  const queryClient = useQueryClient();
  const { mutate: addFeature, isLoading: isCreating } = useMutation({
    mutationFn: createCivil,
    onSuccess: (data) => {
      toast.success("Civil feature successfully created!");
      queryClient.invalidateQueries({ queryKey: ["civils"] });
      return data;
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, addFeature };
}
