import { CardStackContent } from "../civils/CivilStyles";
import Row from "../../ui/Row";
import DependencyCard from "./SLDDependencyCard";

function SLDBuildChangeRequestTable({ dependency }) {
  const { unique_id, olt_name, creator, status, getBuildChangeDisplayValue } =
    dependency;
  return (
    <Row type="horizontal">
      <CardStackContent
        type="child-network-dependencies"
        $dependency_status_color={""}
      >
        <DependencyCard title="Unique ID" field={unique_id} />
        <DependencyCard title="OLT Name" field={olt_name} />
        <DependencyCard title="Creator" field={creator} />
        <DependencyCard
          title="Status"
          field={getBuildChangeDisplayValue("status", status)}
        />
      </CardStackContent>
    </Row>
  );
}

export default SLDBuildChangeRequestTable;
