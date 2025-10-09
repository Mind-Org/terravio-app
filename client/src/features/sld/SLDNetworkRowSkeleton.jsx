import Table, { Col } from "../../ui/Table";
import { BtnControl } from "../../styles/FeatureRowStyles";
import ShimmerLoader from "../../ui/ShimmerLoader";

function SLDNetworkRowSkeleton() {
  return (
    <Table.Row role="row">
      <Col></Col>
      {/* Network name */}
      <Col>
        <ShimmerLoader width="80px" height="20px" />
      </Col>
      {/* Status */}
      <Col>
        <ShimmerLoader width="80px" height="20px" />
      </Col>
      {/* Reference ID */}
      <Col>
        <ShimmerLoader width="80px" height="20px" />
      </Col>
      {/* Mode */}
      <BtnControl type="network-btn-group">
        <ShimmerLoader width="50px" height="20px" />
      </BtnControl>
    </Table.Row>
  );
}

export default SLDNetworkRowSkeleton;
