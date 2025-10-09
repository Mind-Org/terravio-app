import { createContext, useContext, useState } from "react";

const CostTrackerContext = createContext();

export function CostTrackerProvider({ children }) {
  const [totals, setTotals] = useState({
    grandTotalContractor: "0.00",
    grandTotalAFP: "0.00",
  });

  return (
    <CostTrackerContext.Provider value={{ totals, setTotals }}>
      {children}
    </CostTrackerContext.Provider>
  );
}

export function useCostTrackerTotals() {
  const context = useContext(CostTrackerContext);
  if (!context) {
    throw new Error(
      "useCostTrackerTotals must be used within a CostTrackerProvider"
    );
  }
  return context;
}
