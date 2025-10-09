import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { upsertDataToHiddenField } from "../../services/apiRequests_civil_https";
import { getVMKWebAppData } from "../../services/apiRequests_civil";

export function useVMKWebAppData() {
  const {
    isLoading,
    data: vmkWebAppData = [],
    error,
  } = useQuery({
    queryKey: ["vmkWebData"],
    queryFn: getVMKWebAppData,
  });

  return { isLoading, vmkWebAppData, error };
}

// Hook for upserting a child feature (create or update)
// Handles creating or updating records in the child layer /3/query for hidden table vmk_web_app
export function useUpsertChildFeature() {
  const queryClient = useQueryClient();
  const { mutate: upsertChildFeature, isLoading: isUpserting } = useMutation({
    mutationFn: ({ parentGlobalId, attributes }) =>
      upsertDataToHiddenField({ parentGlobalId, attributes }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["childFeatures"] });
      queryClient.invalidateQueries({ queryKey: ["civils"] });
      queryClient.invalidateQueries({ queryKey: ["civilSchedule"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isUpserting, upsertChildFeature };
}

// // Hook for updating a child feature
// export function useUpdateChildFeature() {
//   const queryClient = useQueryClient();
//   const { mutate: updateChildFeature, isLoading: isUpdating } = useMutation({
//     mutationFn: ({ id, updates }) => updateDataToHiddenFields({ id, updates }),
//     onSuccess: () => {
//       toast.success("Feature successfully updated!");
//       queryClient.invalidateQueries({ queryKey: ["childFeatures"] });
//     },
//     onError: (err) => toast.error(err.message),
//   });

//   return { isUpdating, updateChildFeature };
// }

// // Hook for creating a child feature
// export function useCreateChildFeature() {
//   const queryClient = useQueryClient();
//   const { mutate: addChildFeature, isLoading: isCreating } = useMutation({
//     mutationFn: createDataToHiddenFields,
//     onSuccess: () => {
//       toast.success("Feature successfully created!");
//       queryClient.invalidateQueries({ queryKey: ["childFeatures"] });
//     },
//     onError: (err) => toast.error(err.message),
//   });

//   return { isCreating, addChildFeature };
// }
