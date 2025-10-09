// LicenseReports.jsx
import { useState } from "react";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import LicenseReportsTable from "../features/license_reports/LicenseReportsTable";

import LicenseSchedule from "../features/license_reports/LicenseSchedule";
import {
  ReportsContainer,
  TabButton,
  TabContent,
  TabsContainer,
} from "../styles/ReportStyles";

function LicenseReports() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <>
      <Row type="horizontal">
        <Heading as="h2">License Reports</Heading>
      </Row>
      <ReportsContainer>
        <TabsContainer type="tab-container-license-report">
          <TabButton
            $active={activeTab === "dashboard"}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </TabButton>
          <TabButton
            $active={activeTab === "expiration"}
            onClick={() => setActiveTab("expiration")}
          >
            Expiration Reports
          </TabButton>
        </TabsContainer>
        <TabContent type="tab-content-report">
          {activeTab === "expiration" && (
            <Row>
              <Heading as="h4">
                License Expiring within <b>10 working days</b> excluding{" "}
                <u>Saturday and Sunday.</u>
              </Heading>
              <LicenseReportsTable />
            </Row>
          )}
          {activeTab === "dashboard" && (
            <Row>
              <LicenseSchedule />
            </Row>
          )}
        </TabContent>
      </ReportsContainer>
    </>
  );
}

export default LicenseReports;
