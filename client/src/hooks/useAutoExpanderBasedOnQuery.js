import { useEffect } from "react";

// Auto-expand logic based on query parameters
export function useAutoExpanderBasedOnQuery({
  location,
  sub_child_features,
  setIsExpanded,
}) {
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const autoExpand = queryParams.get("autoExpand") === "true";
    const form_globalid = queryParams.get("globalid"); // from the cost_tracker
    const globalid = sub_child_features[0]?.GlobalID; // from the survey forms

    if (autoExpand && form_globalid === globalid) {
      setIsExpanded(true);
    }
  }, [location.search, sub_child_features, setIsExpanded]);
}
