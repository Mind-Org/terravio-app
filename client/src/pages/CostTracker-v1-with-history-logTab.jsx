import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CostTrackerTable from "../features/cost_tracker/CostTrackerTable";
import CostTrackerTableOperations from "../features/cost_tracker/CostTrackerTableOperations";
import CostTrackerUsers from "../features/cost_tracker/CostTrackerUsers";
import { useState } from "react";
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
import CostTrackerTableHistory from "../features/cost_tracker/CostTrackerTableHistory";
//import CostTrackerBarChart from "../features/cost_tracker/CostTrackerBarChart";
// import CostTrackerTableOperationsHistory from "../features/cost_tracker/CostTrackerTableOperationsHistory";
// import CostTrackerTableHistory from "../features/cost_tracker/CostTrackerTableHistory";

function CostTrackerContent() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { totals } = useCostTrackerTotals();

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Cost Tracker</Heading>
      </Row>
      <Row type="horizontal">
        <CostTrackerUsers />
      </Row>

      <ReportsContainer>
        <TabsContainer>
          <TabButton
            $active={activeTab === "dashboard"}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </TabButton>
          <TabButton
            $active={activeTab === "reports"}
            onClick={() => setActiveTab("reports")}
          >
            Reports
          </TabButton>
          {/* <TabButton
            $active={activeTab === "history_logs"}
            onClick={() => setActiveTab("history_logs")}
          >
            History Logs
          </TabButton> */}
        </TabsContainer>
        <TabContent type="tab-content-report">
          {activeTab === "dashboard" && (
            <>
              {/* <Heading as="h3" style={{ color: "red" }}>
                Dummy Figures only!
              </Heading> */}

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
          {/* {activeTab === "history_logs" && (
            // <Row type="vertical-cost-tracker-dev">
            //   <Heading as="h3">
            //     On-going Development
            //     <br />
            //     It will be Available Soon...
            //   </Heading>
            // </Row>
            <Row type="vertical-cost-tracker">
              <CostTrackerTableOperations />
              <CostTrackerTableHistory />
            </Row>
          )} */}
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
