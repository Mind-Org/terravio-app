import { Col } from "../../ui/Table";
import { CardStackContent } from "../civils/CivilStyles";
import { DataCardInfo } from "../civils/DataCardInfo";

// handle reinstatement sections
export function ReinstatementSection({ sub_child, index, getDisplayValue }) {
  // Determine field suffixes and labels based on index
  const suffix = index === 1 ? "" : index;
  const reinstatementSorField = `reinstatement_sor_${index}`;
  const reinstatementLengthField = `eo_reinstatement${suffix}_length`;
  const reinstatementWidthField = `eo_reinstatement${suffix}_width`;
  const digLengthField = `reinstatement${index}_dig_length`;
  const digWidthField = `reinstatement${index}_dig_width`;
  const reinstatementTotal = `eo_reinstatement${suffix}_total`;

  return (
    <>
      <CardStackContent
        type="child-survey-form-info"
        $field_reinstatement={true}
      >
        <Col>
          <strong>Extra over Reinstatement {index}:</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              reinstatementSorField,
              sub_child[reinstatementSorField]
            )}
          />
        </Col>
        <Col>
          <strong>Reinstatement{index} Length (M):</strong>
          <DataCardInfo data_field={sub_child[reinstatementLengthField]} />
        </Col>
        <Col>
          <strong>Reinstatement{index} Width (M):</strong>
          <DataCardInfo data_field={sub_child[reinstatementWidthField]} />
        </Col>
        <Col>
          <strong>Dig length In Reinstatement{index} Bay (M):</strong>
          <DataCardInfo data_field={sub_child[digLengthField]} />
        </Col>
        <Col>
          <strong>Dig Width In Reinstatement{index} Bay (M):</strong>
          <DataCardInfo data_field={sub_child[digWidthField]} />
        </Col>
        <Col>
          <strong>E/O Reinstatement{index} total (M2):</strong>
          <DataCardInfo
            data_field={sub_child[reinstatementTotal]?.toFixed(2)}
          />
        </Col>
      </CardStackContent>
    </>
  );
}
