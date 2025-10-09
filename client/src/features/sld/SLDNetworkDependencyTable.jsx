import { feeder_cabling_status, splice_reel_end } from "../../styles/Statuses";
import Spinner from "../../ui/Spinner";
import Row from "../../ui/Row";
import DependencyCard from "./SLDDependencyCard";
import { NetworkTable } from "./SLDStyle";

function SLDNetworkDependencyTable({ dependency }) {
  const {
    selectedSplice,
    selectedCable,
    getSpliceDisplayValue,
    getFeederDisplayValue,
    loadingCables,
    loadingClosures,
  } = dependency;

  if (loadingCables || loadingClosures) return <Spinner />;

  return (
    <Row type="horizontal">
      {selectedSplice && (
        <NetworkTable
          type="child-network-dependencies"
          $dependency_status_color={splice_reel_end[selectedSplice.reel_end]}
        >
          <Row type="vertical">
            <DependencyCard title="Label" field={selectedSplice.label} />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="OLT"
              field={selectedSplice.olt_name || "undefined"}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Type"
              field={getSpliceDisplayValue("enc_type", selectedSplice.enc_type)}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Size"
              field={getSpliceDisplayValue("enc_size", selectedSplice.enc_size)}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Homes"
              field={getSpliceDisplayValue(
                "home_count",
                selectedSplice.home_count
              )}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Status"
              field={getSpliceDisplayValue("status", selectedSplice.status)}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Reel End"
              field={getSpliceDisplayValue("reel_end", selectedSplice.status)}
            />
          </Row>
        </NetworkTable>
      )}
      {selectedCable && (
        <NetworkTable
          type="child-network-dependencies"
          $dependency_status_color={
            feeder_cabling_status[selectedCable.cabling_status]
          }
        >
          <Row type="vertical">
            <DependencyCard title="Label" field={selectedCable.label} />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Status"
              field={getFeederDisplayValue("status", selectedCable.status)}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Length"
              field={getFeederDisplayValue("status", selectedCable.length)}
            />
          </Row>
          <Row type="vertical">
            <DependencyCard
              title="Cabling Status"
              field={getFeederDisplayValue(
                "cabling_status",
                selectedCable.cabling_status
              )}
            />
          </Row>
        </NetworkTable>
      )}
    </Row>
  );
}

export default SLDNetworkDependencyTable;
