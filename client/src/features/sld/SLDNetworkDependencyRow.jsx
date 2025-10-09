import React, { useMemo, useState } from "react";
import { AiOutlineBuild, AiOutlineFundView } from "react-icons/ai";
import Table, { Col } from "../../ui/Table";
import { DataCardInfo } from "../civils/DataCardInfo";
import {
  BtnControl,
  ExpandableContent,
  SubItemArrow,
  ToggleButton,
} from "../../styles/FeatureRowStyles";
import { RFIBtn } from "../../ui/RFIBtn";
import { useBuildChangeRequest, useNetworkDependencies } from "./useSLD";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useCivils } from "../civils/useCivils";
import { TfiMapAlt } from "react-icons/tfi";
import { GrUserWorker } from "react-icons/gr";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import {
  CardStackContent,
  ChildInformation,
  RFICardStack,
} from "../civils/CivilStyles";
import AttachmentSection from "../civils/AttachmentSection";
import Empty from "../../ui/Empty";
import SLDNetworkBuildChangeRequestRow from "./SLDNetworkBuildChangeRequestRow";

function SLDNetworkDependencyRow({ dependency }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { domainMap: networkDomainMap } = useNetworkDependencies();

  const { buildChangeRequestData, domainMap } = useBuildChangeRequest();
  const { civils, domainMapPolygon } = useCivils();

  const { d_name, child_uuid, job_pack_id, civils_status } =
    dependency.attributes;

  const { GlobalID, map_url } = civils[0] || {};

  const getCivilDisplayValue = createGetDisplayValue(domainMapPolygon);

  const getNetworkDisplayValue = useMemo(
    () => createGetDisplayValue(networkDomainMap),
    [networkDomainMap]
  );

  const getBuildDisplayValue = useMemo(
    () => createGetDisplayValue(domainMap),
    [domainMap]
  );

  const buildManagementData = buildChangeRequestData.map((item) => ({
    ...item.attributes,
  }));

  const matchedBuild = buildManagementData.find(
    (bm) => bm.GlobalID === child_uuid
  );

  // build_change_requests FeatureServer/1
  const {
    status: buildStatus,
    unique_id,
    attachmentInfos = [],
    sub_child_features = [],
  } = matchedBuild || {};

  const { map_id } = sub_child_features[0] || [];

  const statusValue =
    civils_status != null
      ? getCivilDisplayValue("civils_status", civils_status)
      : getBuildDisplayValue("status", buildStatus) || "N/A";

  let referenceValue = "N/A";
  let icon = null;
  let map = null;

  if (job_pack_id) {
    referenceValue = job_pack_id;
    icon = <GrUserWorker />;
    map = map_url;
  } else if (unique_id) {
    referenceValue = unique_id;
    icon = <AiOutlineBuild />;
    map = map_id;
  }

  // Handle click for View Details button (only for job_pack_id)
  const handleViewDetailsClick = () => {
    if (job_pack_id) {
      window.open(
        `/civils?global_id=${child_uuid}&job_pack_id=${job_pack_id}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <>
      <Table.Row role="row">
        <Col>{icon}</Col>
        <Col>
          <DataCardInfo data_field={getNetworkDisplayValue("d_name", d_name)} />
        </Col>
        <Col>
          <DataCardInfo data_field={statusValue} />
        </Col>
        <Col>
          <DataCardInfo data_field={referenceValue} />
        </Col>
        <BtnControl type="network-btn-group">
          {job_pack_id ? (
            <RFIBtn
              title={`View Civil Works ${referenceValue}`}
              onClick={handleViewDetailsClick}
            >
              <AiOutlineFundView />
            </RFIBtn>
          ) : sub_child_features.length > 0 ? (
            <ToggleButton onClick={() => setIsExpanded(!isExpanded)}>
              <span>({sub_child_features.length})</span>
              {isExpanded ? <IoChevronDownSharp /> : <IoChevronForward />}
            </ToggleButton>
          ) : (
            <Col></Col>
          )}
          {map && (
            <RFIBtn id={GlobalID} to={map} title="Open Map">
              <TfiMapAlt />
            </RFIBtn>
          )}
        </BtnControl>
      </Table.Row>
      {isExpanded && (
        <ExpandableContent $isExpanded={isExpanded}>
          <RFICardStack type="card-vm-expanded">
            <CardStackContent
              type={
                sub_child_features.length > 0
                  ? "card-with-attachments"
                  : "card-with-no-attachments"
              }
            >
              {sub_child_features.length > 0 ? (
                sub_child_features.map((sub_child, index) => {
                  return (
                    <React.Fragment key={index}>
                      <ChildInformation type="sub-child-content">
                        <SubItemArrow className="subitem-arrow-component" />
                        <SLDNetworkBuildChangeRequestRow
                          sub_child={sub_child}
                          index={index}
                        />
                      </ChildInformation>
                      {attachmentInfos.length > 0 ? (
                        <AttachmentSection
                          type="children"
                          attachmentInfos={attachmentInfos}
                        />
                      ) : (
                        <Empty dataName="Attachments" />
                      )}
                    </React.Fragment>
                  );
                })
              ) : (
                <Empty dataName="Fibre Duct Survey Form" />
              )}
            </CardStackContent>
          </RFICardStack>
        </ExpandableContent>
      )}
    </>
  );
}

export default SLDNetworkDependencyRow;
