import { Col } from "../../ui/Table";
import { DataCardInfo } from "../civils/DataCardInfo";

function DependencyCard({ title, field, statusColor }) {
  return (
    <>
      <Col type="col-label">
        <strong> {title}:</strong>
      </Col>
      <Col type="col-value">
        <DataCardInfo data_field={field} style={statusColor} />
      </Col>
    </>
  );
}

export default DependencyCard;
