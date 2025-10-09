import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import {
  fetchBuildChangeRequestEP,
  fetchDataFromEndpoint,
  fetchFeatures,
  fetchNetworkDependenciesEP,
} from "../../services/apiRequests_sld_fetch";

// react-query for fetching the build_change_request
export function useBuildChangeRequest() {
  const {
    isLoading,
    data: { features = [], domainMap } = {},
    error,
  } = useQuery({
    queryKey: ["build_change_request"],
    queryFn: () => fetchBuildChangeRequestEP("build_change_request"),
    keepPreviousData: true,
  });

  return {
    buildChangeRequestData: features,
    domainMap,
    isLoading,
    error,
  };
}

// react-query for fetching the network_dependencies
export function useNetworkDependencies(oltName) {
  const {
    isLoading,
    data: { features = [], domainMap } = {},
    error,
  } = useQuery({
    queryKey: ["network_dependencies", oltName],
    queryFn: () => fetchNetworkDependenciesEP(oltName),
    retry: 1,
  });

  return {
    networkDependencies: features,
    domainMap,
    isLoading,
    error,
  };
}

// ReactQuery for Information shows whenstatus the node/edges click and redirected to the nested SLD page.
export function useSLDDetails(epType) {
  const { GlobalID } = useParams();
  const [searchParams] = useSearchParams();
  const oltName = searchParams.get("olt");

  const {
    isLoading,
    data: { features = [], domainMap } = {},
    error,
  } = useQuery({
    queryKey: ["sldDetails", epType, oltName, GlobalID],
    queryFn: () => fetchDataFromEndpoint(epType, oltName, { GlobalID }),
    enabled: !!oltName && !!GlobalID,
    retry: false,
  });

  return {
    sldData: features,
    domainMap,
    isLoading,
    error,
    hasData: features.length > 0,
  };
}

// react query for SLD page
export function useSLD(epType) {
  const [searchParams] = useSearchParams();

  const oltNameFilter = searchParams.get("olt_name") || "";

  const {
    isLoading,
    data: { sldData = [], domainMap } = {},
    error,
  } = useQuery({
    queryKey: [epType, oltNameFilter],
    queryFn: () => fetchFeatures(epType, oltNameFilter),
    keepPreviousData: true,
    enabled: !!oltNameFilter,
  });

  return {
    sldData,
    domainMap,
    isLoading,
    error,
    hasData: sldData.length > 0,
    oltName: oltNameFilter,
  };
}
