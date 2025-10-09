import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CostTrackerTable from "../features/cost_tracker/CostTrackerTable";
import CostTrackerTableOperations from "../features/cost_tracker/CostTrackerTableOperations";
import CostTrackerUsers from "../features/cost_tracker/CostTrackerUsers";
import { useEffect, useState } from "react";
import {
  ReportsContainer,
  RowContainerDashboard,
  SummaryGrid,
  TabButton,
  TabContent,
  TabsContainer,
} from "../styles/ReportStyles";
import DashboardCount from "../ui/DashboardCount";
import { FaEuroSign } from "react-icons/fa";
import {
  CostTrackerProvider,
  useCostTrackerTotals,
} from "../context/CostTrackerContext";
import { formatCurrency } from "../utils/helpers";
import SpinnerMini from "../ui/SpinnerMini";
import CostTrackerReport from "../features/cost_tracker/CostTrackerReport";

function CostTrackerContent() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { totals } = useCostTrackerTotals();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "dashboard" || hash === "reports") {
      setActiveTab(hash);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "dashboard" || hash === "reports") {
        setActiveTab(hash);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    window.location.hash = tab;
  };

  return (
    <>
      <Row type="horizontal">
        <Heading as="h2">Cost Tracker</Heading>
      </Row>
      <Row type="horizontal">
        <CostTrackerUsers />
      </Row>

      <ReportsContainer>
        <TabsContainer>
          <TabButton
            $active={activeTab === "dashboard"}
            onClick={() => handleTabClick("dashboard")}
          >
            Dashboard
          </TabButton>
          <TabButton
            $active={activeTab === "reports"}
            onClick={() => handleTabClick("reports")}
          >
            Reports
          </TabButton>
        </TabsContainer>
        <TabContent type="tab-content-report">
          {activeTab === "dashboard" && (
            <>
              <SummaryGrid>
                <DashboardCount
                  title="Contractor Total"
                  icon={<FaEuroSign />}
                  value={
                    totals.isLoading ? (
                      <SpinnerMini />
                    ) : totals.error ? (
                      "Error"
                    ) : (
                      formatCurrency(totals.grandTotalContractor)
                    )
                  }
                />
                <div></div>
                <DashboardCount
                  title="AFP Total"
                  icon={<FaEuroSign />}
                  color="red"
                  value={
                    totals.isLoading ? (
                      <SpinnerMini />
                    ) : totals.error ? (
                      "Error"
                    ) : (
                      formatCurrency(totals.grandTotalAFP)
                    )
                  }
                />
              </SummaryGrid>

              <RowContainerDashboard>
                <CostTrackerReport groupBy="commercial_status" />
                <CostTrackerReport groupBy="contractor" />
              </RowContainerDashboard>
            </>
          )}
          {activeTab === "reports" && (
            <Row type="vertical-cost-tracker">
              <CostTrackerTableOperations />
              <CostTrackerTable />
            </Row>
          )}
        </TabContent>
      </ReportsContainer>
    </>
  );
}
// Context API
function CostTracker() {
  return (
    <CostTrackerProvider>
      <CostTrackerContent />
    </CostTrackerProvider>
  );
}

export default CostTracker;
