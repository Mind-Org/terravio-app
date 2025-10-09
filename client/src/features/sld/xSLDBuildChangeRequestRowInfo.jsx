import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useDomainMapForSurveyForm } from "../../services/useDomainMap";
import { Col } from "../../ui/Table";
//import { formatDateVM } from "../../utils/helpers";
import { CardStackContent } from "../civils/CivilStyles";
import { DataCardInfo } from "../civils/DataCardInfo";

function SLDBuildChangeRequestRowInfo({ sub_child, index }) {
  const { domainMap } = useDomainMapForSurveyForm("fibre_ducts");

  const getDisplayValue = createGetDisplayValue(domainMap);

  return (
    <>
      <CardStackContent type="child-survey-form-info">
        <Col>
          <strong>Uplift:</strong>
          <DataCardInfo
            data_field={getDisplayValue("uplift", sub_child.uplift)}
          />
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
          </CardStackContent>
          <hr />
        </>
      )}
    </>
  );
}

export default SLDBuildChangeRequestRowInfo;
