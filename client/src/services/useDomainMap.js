import { useQuery } from "@tanstack/react-query";
import { getLayerDomainMappings } from "./apiDomainMapMetaData";
import { fetchLayerMetadataSurveyForm } from "./apiRequests_features_fetch";
import { MAIN_POLYGON_BOUNDARY } from "../utils/constants";

// for the endpointType, for fibre_ducts and chambers will be default. but for the blockages - (complete and raised will be the values)
export function useDomainMapForSurveyForm(
  featureType,
  endpointType = "default"
) {
  const { data, isLoading, error } = useQuery({
    queryKey: [`${featureType}_domains`, endpointType],
    queryFn: () => fetchLayerMetadataSurveyForm(featureType, endpointType),
    //staleTime: Infinity, // Cache indefinitely
  });

  return { domainMap: data || new Map(), isLoading, error };
}

// for the endpointType of mapping layerId /0 default endpoint.
export function useDomainMappings(
  layerId = 0,
  layerName = MAIN_POLYGON_BOUNDARY // default value, use other layer here, assigned from constant
) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["domainMappings", layerId],
    queryFn: () => getLayerDomainMappings(layerId, layerName),
    //staleTime: Infinity, // Cache indefinitely since domains rarely change
  });

  return { domainMappings: data || {}, isLoading, error };
}
