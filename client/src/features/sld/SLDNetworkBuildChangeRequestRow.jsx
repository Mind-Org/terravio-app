import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useDomainMappings } from "../../services/useDomainMap";
import Row from "../../ui/Row";
import ShimmerLoader from "../../ui/ShimmerLoader";
import { Col } from "../../ui/Table";
import { BUILD_CHANGE_REQUEST } from "../../utils/constants";
import { formatDateVM } from "../../utils/helpers";
import { DataCardInfo } from "../civils/DataCardInfo";
import { NetworkTable } from "./SLDStyle";

function SLDNetworkBuildChangeRequestRow({ sub_child }) {
  const {
    domainMappings: domainMapBuildChangeRequest,
    isLoading: isDomainLoadingForBuildChangeChild,
  } = useDomainMappings(1, BUILD_CHANGE_REQUEST);

  const getDisplayValue = createGetDisplayValue(domainMapBuildChangeRequest);

  return (
    <>
      <NetworkTable type="child-build-change-request">
        {isDomainLoadingForBuildChangeChild ? (
          Array.from({ length: 10 }).map((_, index) => (
            <Row type="vertical" key={index}>
              <Col type="col-label">
                <ShimmerLoader />
              </Col>
              <Col type="col-value">
                <ShimmerLoader />
              </Col>
            </Row>
          ))
        ) : (
          <>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Creator:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo data_field={sub_child.Creator} />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Edit Date:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo data_field={formatDateVM(sub_child.EditDate)} />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Priority:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo
                  data_field={getDisplayValue("priority", sub_child.priority)}
                />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Build Type:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo
                  data_field={getDisplayValue(
                    "build_type",
                    sub_child.build_type
                  )}
                />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Designer:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo data_field={sub_child.designer} />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Build Approved By:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo
                  data_field={getDisplayValue("bldappby", sub_child.bldappby)}
                />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Build Manager Notes:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo data_field={sub_child.bld_notes} />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Designer Notes:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo data_field={sub_child.des_notes} />
              </Col>
            </Row>
            <Row type="vertical">
              <Col type="col-label">
                <strong>Description:</strong>
              </Col>
              <Col type="col-value">
                <DataCardInfo data_field={sub_child.description} />
              </Col>
            </Row>
          </>
        )}
      </NetworkTable>
    </>
  );
}

export default SLDNetworkBuildChangeRequestRow;
