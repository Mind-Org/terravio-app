import { useState, useEffect } from "react";
import { getCostTrackerData } from "../services/apiRequests_cost_tracker";
import {
  enrichCostTrackerData,
  prepareCsvData,
} from "../utils/costTrackerUtils";

export const useCostTrackerExport = ({ jobPackId, rateCardData, sorting }) => {
  const [exportData, setExportData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExportData = async () => {
      if (!rateCardData) return;

      setIsLoading(true);
      try {
        const { costTrackerObjects } = await getCostTrackerData({
          page: 1,
          limit: 1000, // Adjust limit based on API capabilities
          sortByField: sorting[0]?.id || "CreationDate",
          sortByDirection: sorting[0]?.desc ? "desc" : "asc",
          jobPackId,
        });

        const enrichedData = enrichCostTrackerData(
          costTrackerObjects,
          rateCardData
        );
        const csvData = prepareCsvData(enrichedData);
        setExportData(csvData);
      } catch (err) {
        console.error("Error fetching export data:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExportData();
  }, [rateCardData, sorting, jobPackId]);

  return { exportData, isLoading, error };
};
