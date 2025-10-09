// CostTracker.jsx (unchanged)
import { useState } from "react";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CostTrackerTable from "../features/cost_tracker/CostTrackerTable";
import {
  ReportsContainer,
  TabButton,
  TabContent,
  TabsContainer,
} from "../features/cost_tracker/CostTrackerStyles";

import Users from "./Users";

const FEATURE_TYPE_MAP = {
  fibre_duct_cost_tracker: "fibre_ducts",
  chamber_cost_tracker: "chambers",
  blockages_cost_tracker: "blockages",
};

function CostTracker() {
  const [activeTab, setActiveTab] = useState("fibre_duct_cost_tracker");
  const [selectedJobPackId, setSelectedJobPackId] = useState("");

  const handleJobPackSelect = (jobPackId) => {
    setSelectedJobPackId(jobPackId);
  };

  return (
    <>
      <Row type="horizontal">
        <Users />
      </Row>
      <Row type="horizontal">
        <Heading as="h1">Cost Tracker</Heading>

        <input
          type="text"
          placeholder="Enter Job Pack ID"
          value={selectedJobPackId || ""}
          onChange={(e) => handleJobPackSelect(e.target.value)}
          style={{ marginLeft: "1rem", padding: "0.5rem" }}
        />
      </Row>
      <ReportsContainer>
        <TabsContainer>
          <TabButton
            $active={activeTab === "fibre_duct_cost_tracker"}
            onClick={() => setActiveTab("fibre_duct_cost_tracker")}
          >
            Fibre Duct Cost Tracker
          </TabButton>
          <TabButton
            $active={activeTab === "chamber_cost_tracker"}
            onClick={() => setActiveTab("chamber_cost_tracker")}
          >
            Chamber Cost Tracker
          </TabButton>
          <TabButton
            $active={activeTab === "blockages_cost_tracker"}
            onClick={() => setActiveTab("blockages_cost_tracker")}
          >
            Blockage Cost Tracker
          </TabButton>
        </TabsContainer>
        <TabContent>
          <Row>
            <CostTrackerTable
              featureType={FEATURE_TYPE_MAP[activeTab]}
              jobPackId={selectedJobPackId}
            />
          </Row>
        </TabContent>
      </ReportsContainer>
    </>
  );
}

export default CostTracker;
