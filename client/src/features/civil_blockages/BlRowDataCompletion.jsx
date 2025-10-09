import { Col } from "../../ui/Table";
import { formatDateVM } from "../../utils/helpers";
import { CardStackContent } from "../civils/CivilStyles";
import { DataCardInfo } from "../civils/DataCardInfo";

function BlRowDataCompletion({ sub_child, getDisplayValue }) {
  return (
    <>
      <CardStackContent type="child-survey-form-info">
        <Col>
          <strong>Date of Works:</strong>
          <DataCardInfo data_field={formatDateVM(sub_child.date_of_works)} />
        </Col>
        <Col>
          <strong>Completed by:</strong>
          <DataCardInfo data_field={sub_child.Creator} />
        </Col>
        <Col>
          <strong>Surface Type:</strong>
          <DataCardInfo
            data_field={getDisplayValue("surface_type", sub_child.surface_type)}
          />
        </Col>
        <Col>
          <strong>Location:</strong>
          <DataCardInfo
            data_field={getDisplayValue("location", sub_child.location)}
          />
        </Col>
        <Col>
          <strong>Uplift:</strong>
          <DataCardInfo
            data_field={getDisplayValue("uplift", sub_child.uplift)}
          />
        </Col>
        <Col>
          <strong>Summary Comments of works completed:</strong>
          <DataCardInfo data_field={sub_child.summary_comments} />
        </Col>
      </CardStackContent>
      <hr />

      <CardStackContent
        type="child-survey-form-info"
        $blockage_container={true}
      >
        <Col>
          <strong>Blockage SOR:</strong>
          <DataCardInfo
            data_field={getDisplayValue("blockage_sor", sub_child.blockage_sor)}
          />
        </Col>
        <Col>
          <strong>Blockage Qty:</strong>
          <DataCardInfo data_field={sub_child.blockage_quantity} />
        </Col>
        <Col>
          <strong>Measured Dig Length:</strong>
          <DataCardInfo data_field={sub_child.measured_dig_length} />
        </Col>
        <Col>
          <strong>Measured Dig Width:</strong>
          <DataCardInfo data_field={sub_child.measured_dig_width} />
        </Col>
        <Col>
          <strong>Measured Dig Depth:</strong>
          <DataCardInfo data_field={sub_child.measure_dig_depth} />
        </Col>
        <Col>
          <strong>Measured Reinstatement Length:</strong>
          <DataCardInfo data_field={sub_child.measured_reinstatement_length} />
        </Col>
        <Col>
          <strong>Measured Reinstatement Width:</strong>
          <DataCardInfo data_field={sub_child.measured_reinstatement_width} />
        </Col>
        <Col>
          <strong>Measured Reinstatement Depth:</strong>
          <DataCardInfo data_field={sub_child.measured_reinstatement_depth} />
        </Col>
      </CardStackContent>

      <hr />
      <CardStackContent
        type="child-survey-form-info"
        $field_reinstatement={true}
      >
        <Col>
          <strong>Extra over Reinstatement SOR 1:</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "reinstatement_sor_1",
              sub_child.reinstatement_sor_1
            )}
          />
        </Col>

        <Col>
          <strong>Reinstatement Length (M):</strong>
          <DataCardInfo data_field={sub_child.measured_reinstatement_length} />
        </Col>
        <Col>
          <strong>Reinstatement Width (M):</strong>
          <DataCardInfo data_field={sub_child.measured_reinstatement_width} />
        </Col>
        <Col>
          <strong>Dig length In Reinstatement Bay (M):</strong>
          <DataCardInfo data_field={sub_child.reinstatement_dig_length} />
        </Col>

        <Col>
          <strong>Dig Width In Reinstatement Bay (M):</strong>
          <DataCardInfo data_field={sub_child.reinstatement_dig_width} />
        </Col>

        <Col>
          <strong>E/O Reinstatement total (M2):</strong>
          <DataCardInfo
            data_field={sub_child.eo_reinstatement_total?.toFixed(2)}
          />
        </Col>
      </CardStackContent>
    </>
  );
}

export default BlRowDataCompletion;
