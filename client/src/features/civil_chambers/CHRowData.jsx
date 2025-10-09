import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useDomainMapForSurveyForm } from "../../services/useDomainMap";
import { Col } from "../../ui/Table";
import { formatDateVM } from "../../utils/helpers";
import { CardStackContent } from "../civils/CivilStyles";
import { DataCardInfo } from "../civils/DataCardInfo";

function CHRowData({ sub_child, index }) {
  const { domainMap } = useDomainMapForSurveyForm("chambers");

  const getDisplayValue = createGetDisplayValue(domainMap);

  return (
    <>
      <CardStackContent type="child-survey-form-info">
        <Col>
          <strong>Date Raised:</strong>
          <DataCardInfo data_field={formatDateVM(sub_child.date_raised)} />
        </Col>
        <Col>
          <strong>Completed by:</strong>
          <DataCardInfo data_field={sub_child.Creator} />
        </Col>
        <Col>
          <strong>Work type:</strong>
          <DataCardInfo
            data_field={getDisplayValue("work_type", sub_child.work_type)}
          />
        </Col>
        <Col>
          <strong>Location:</strong>
          <DataCardInfo
            data_field={getDisplayValue("location", sub_child.location)}
          />
        </Col>

        <Col>
          <strong>Surface Type:</strong>
          <DataCardInfo
            data_field={getDisplayValue("surface_type", sub_child.surface_type)}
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
          <strong>Core drill SOR :</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "core_drill_sor",
              sub_child.core_drill_sor
            )}
          />
        </Col>
        <Col>
          <strong>Core drill SOR Qty:</strong>
          <DataCardInfo data_field={sub_child.core_drill_sor_quantity} />
        </Col>

        <Col>
          <strong>Non Standard SOR :</strong>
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
      </CardStackContent>

      {
        // 1) Remedial Civils
        sub_child.work_type === 1 && (
          <>
            <hr />
            <CardStackContent
              type="child-survey-form-info"
              $field_type={sub_child.work_type}
              $index={index}
            >
              <Col>
                <strong>Remedial Civils Type:</strong>

                <DataCardInfo
                  data_field={getDisplayValue(
                    "remedial_civils_type",
                    sub_child.remedial_civils_type
                  )}
                />
              </Col>
              {
                //work type = "Remedial Civils" and remedial civils type is either of the "demolish and replace"
                // 1: "Demolish and replace (with similar)",
                // 2: "Demolish and replace (with Different)",
                (sub_child.remedial_civils_type === 1 ||
                  sub_child.remedial_civils_type === 2) && (
                  <CardStackContent
                    type="child-survey-form-info"
                    $field_type={sub_child.remedial_civils_type}
                    $index={index}
                  >
                    <Col>
                      <strong>New Chamber size:</strong>
                      <DataCardInfo
                        data_field={getDisplayValue(
                          "new_chamber_size",
                          sub_child.new_chamber_size
                        )}
                      />
                    </Col>
                    <Col>
                      <strong>Chamber Replacement SOR:</strong>
                      <DataCardInfo
                        data_field={getDisplayValue(
                          "chamber_replacement_sor",
                          sub_child.chamber_replacement_sor
                        )}
                      />
                    </Col>
                    <Col>
                      <strong>Chamber Replacement Qty:</strong>
                      <DataCardInfo
                        data_field={sub_child.chamber_replacement_quantity}
                      />
                    </Col>
                  </CardStackContent>
                )
              }
              {
                //3: "Replace cover and frame",
                sub_child.remedial_civils_type === 3 && (
                  <CardStackContent
                    type="child-survey-form-info"
                    $field_type={sub_child.remedial_civils_type}
                    $index={index}
                  >
                    <Col>
                      <strong>Replace cover frame SOR:</strong>
                      <DataCardInfo
                        data_field={getDisplayValue(
                          "replave_cover_frame_sor",
                          sub_child.replave_cover_frame_sor
                        )}
                      />
                    </Col>
                    <Col>
                      <strong>Replace cover frame SOR Qty:</strong>
                      <DataCardInfo
                        data_field={sub_child.replace_cover_frame_sor_quantity}
                      />
                    </Col>
                  </CardStackContent>
                )
              }
              {
                //4: "Reset cover and frame",
                sub_child.remedial_civils_type === 4 && (
                  <CardStackContent
                    type="child-survey-form-info"
                    $field_type={sub_child.remedial_civils_type}
                    $index={index}
                  >
                    <Col>
                      <strong>Reset cover frame SOR:</strong>
                      <DataCardInfo
                        data_field={getDisplayValue(
                          "reset_cover_frame_sor",
                          sub_child.reset_cover_frame_sor
                        )}
                      />
                    </Col>
                    <Col>
                      <strong>Reset cover frame SOR Qty:</strong>
                      <DataCardInfo
                        data_field={sub_child.reset_cover_frame_sor_quantity}
                      />
                    </Col>
                  </CardStackContent>
                )
              }
            </CardStackContent>
          </>
        )
      }

      {
        // 2) Chamber Install
        sub_child.work_type === 2 && (
          <>
            <hr />
            <CardStackContent
              type="child-survey-form-info"
              $field_type={sub_child.work_type}
              $index={index}
            >
              <Col>
                <strong>New Chamber size:</strong>
                <DataCardInfo
                  data_field={getDisplayValue(
                    "new_chamber_size",
                    sub_child.new_chamber_size
                  )}
                />
              </Col>
              <Col>
                <strong>Chamber install SOR:</strong>
                <DataCardInfo
                  data_field={getDisplayValue(
                    "chamber_install_sor",
                    sub_child.chamber_install_sor
                  )}
                />
              </Col>
              <Col>
                <strong>Chamber Qty:</strong>
                <DataCardInfo data_field={sub_child.chamber_quantity} />
              </Col>

              <Col></Col>
            </CardStackContent>
          </>
        )
      }
      <hr />

      <CardStackContent
        type="child-survey-form-info"
        $field_reinstatement={true}
      >
        <Col>
          <strong>Reinstatement SOR:</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "reinstatement_sor",
              sub_child.reinstatement_sor
            )}
          />
        </Col>

        <Col></Col>

        <Col>
          <strong>Reinstatement Length (M):</strong>
          <DataCardInfo data_field={sub_child.eo_reinstatement_length} />
        </Col>
        <Col>
          <strong>Reinstatement Width (M):</strong>
          <DataCardInfo data_field={sub_child.eo_reinstatement_width} />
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
        <Col></Col>
      </CardStackContent>
    </>
  );
}

export default CHRowData;
