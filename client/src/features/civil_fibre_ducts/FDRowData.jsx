import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useDomainMapForSurveyForm } from "../../services/useDomainMap";
import { Col } from "../../ui/Table";
import { formatDateVM } from "../../utils/helpers";
import { CardStackContent } from "../civils/CivilStyles";
import { DataCardInfo } from "../civils/DataCardInfo";
import { ReinstatementSection } from "./ReinstatementSection";

function FDRowData({ sub_child, index }) {
  const { domainMap } = useDomainMapForSurveyForm("fibre_ducts");

  const getDisplayValue = createGetDisplayValue(domainMap);

  return (
    <>
      <CardStackContent type="child-survey-form-info">
        <Col>
          <strong>Date Completed:</strong>
          <DataCardInfo data_field={formatDateVM(sub_child.date_completed)} />
        </Col>
        <Col>
          <strong>Completed by:</strong>
          <DataCardInfo data_field={sub_child.Creator} />
        </Col>
        <Col>
          <strong>Trench type:</strong>
          <DataCardInfo
            data_field={getDisplayValue("trench_type", sub_child.trench_type)}
          />
        </Col>
        <Col>
          <strong>Uplift:</strong>
          <DataCardInfo
            data_field={getDisplayValue("uplift", sub_child.uplift)}
          />
        </Col>
        <Col>
          <strong>Comments:</strong>
          <DataCardInfo data_field={sub_child.comments} />
        </Col>

        <Col></Col>
      </CardStackContent>
      <hr />

      <CardStackContent type="child-survey-form-info">
        <Col>
          <strong>Core drill SOR 1:</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "core_drill_sor1",
              sub_child.core_drill_sor1
            )}
          />
        </Col>
        <Col>
          <strong>Core drill SOR Qty:</strong>
          <DataCardInfo data_field={sub_child.core_drill_sor_quantity1} />
        </Col>
        <Col>
          <strong>Core drill SOR 2:</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "core_drill_sor2",
              sub_child.core_drill_sor2
            )}
          />
        </Col>
        <Col>
          <strong>Core drill SOR Qty 2:</strong>
          <DataCardInfo data_field={sub_child.core_drill_sor_quantity2} />
        </Col>
      </CardStackContent>

      <hr />

      {sub_child.trench_type === 1 && (
        <>
          <CardStackContent
            type="child-survey-form-info"
            $field_type={sub_child.trench_type}
            $index={index}
          >
            <Col>
              <strong>Grass Verge SOR:</strong>
              <DataCardInfo
                data_field={getDisplayValue(
                  "grass_verge_sor",
                  sub_child.grass_verge_sor
                )}
              />
            </Col>
            <Col>
              <strong>Grass Verge Qty:</strong>
              <DataCardInfo data_field={sub_child.grass_verge_quantity} />
            </Col>
            <Col>
              <strong>Footway SOR:</strong>
              <DataCardInfo
                data_field={getDisplayValue(
                  "footway_sor",
                  sub_child.footway_sor
                )}
              />
            </Col>
            <Col>
              <strong>Footway Qty:</strong>
              <DataCardInfo data_field={sub_child.footway_quantity} />
            </Col>
            <Col>
              <strong>Carriageway SOR:</strong>
              <DataCardInfo
                data_field={getDisplayValue(
                  "carriageway_sor",
                  sub_child.carriageway_sor
                )}
              />
            </Col>
            <Col>
              <strong>Carriageway Qty:</strong>
              <DataCardInfo data_field={sub_child.carriageway_quantity} />
            </Col>

            <Col>
              <strong>Non Standard SOR:</strong>
              <DataCardInfo
                data_field={getDisplayValue(
                  "non_standard_sor",
                  sub_child.non_standard_sor
                )}
              />
            </Col>
            <Col>
              <strong>SOR Qty:</strong>
              <DataCardInfo data_field={sub_child.sor_quantity} />
            </Col>
            <Col>
              <strong>Measured Dig Width:</strong>
              <DataCardInfo data_field={sub_child.measured_dig_width} />
            </Col>
            <Col>
              <strong>Measured Dig Depth:</strong>
              <DataCardInfo data_field={sub_child.measure_dig_depth} />
            </Col>
          </CardStackContent>
          <hr />

          {/* Reinstatement Sections */}
          <ReinstatementSection
            sub_child={sub_child}
            index={1}
            $field_reinstatement={true}
            getDisplayValue={getDisplayValue}
          />
          <ReinstatementSection
            sub_child={sub_child}
            index={2}
            getDisplayValue={getDisplayValue}
          />
          {sub_child.reinstatement_sor_3_needed === 1 && (
            <ReinstatementSection
              sub_child={sub_child}
              index={3}
              getDisplayValue={getDisplayValue}
            />
          )}
          {sub_child.reinstatement_sor_4_needed === 1 && (
            <ReinstatementSection
              sub_child={sub_child}
              index={4}
              getDisplayValue={getDisplayValue}
            />
          )}
          {sub_child.reinstatement_sor_5_needed === 1 && (
            <ReinstatementSection
              sub_child={sub_child}
              index={5}
              getDisplayValue={getDisplayValue}
            />
          )}
        </>
      )}

      {sub_child.trench_type === 2 && (
        <CardStackContent
          type="child-survey-form-info"
          $field_type={sub_child.trench_type}
        >
          <Col>
            <strong>Narrow Trench SOR:</strong>
            <DataCardInfo
              data_field={getDisplayValue(
                "narrow_trench_sor",
                sub_child.narrow_trench_sor
              )}
            />
          </Col>
          <Col>
            <strong>Narrow Trench Qty:</strong>
            <DataCardInfo data_field={sub_child.narrow_trench_quantity} />
          </Col>
          <Col>
            <strong>Narrow Trench Reinstatement:</strong>
            <DataCardInfo
              data_field={getDisplayValue(
                "narrow_trench_reinstatement",
                sub_child.narrow_trench_reinstatement
              )}
            />
          </Col>
          <Col>
            <strong>Reinstatement Qty:</strong>
            <DataCardInfo data_field={sub_child.reinstatement_quantity} />
          </Col>
        </CardStackContent>
      )}

      {sub_child.trench_type === 3 && (
        <CardStackContent
          type="child-survey-form-info"
          $field_type={sub_child.trench_type}
        >
          <Col>
            <strong>Directional Drill SOR:</strong>
            <DataCardInfo
              data_field={getDisplayValue(
                "directional_drill_sor",
                sub_child.directional_drill_sor
              )}
            />
          </Col>
          <Col>
            <strong>Directional Dig Qty:</strong>
            <DataCardInfo data_field={sub_child.directional_dig_quantity} />
          </Col>
        </CardStackContent>
      )}
    </>
  );
}

export default FDRowData;
