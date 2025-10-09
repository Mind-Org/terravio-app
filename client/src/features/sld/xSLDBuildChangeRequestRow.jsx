import React, { useState } from "react";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import { getCivilStatusValue } from "../../data/data-vm-mapping";
import Table, { Col } from "../../ui/Table";
import Empty from "../../ui/Empty";
import {
  ChildInformation,
  RFICardStack,
  CardStackContent,
} from "../civils/CivilStyles";
import AttachmentSection from "../civils/AttachmentSection";
import { StatusCol } from "../../styles/Statuses";
import { DataCardInfo } from "../civils/DataCardInfo";
import {
  BtnControl,
  ExpandableContent,
  SubItemArrow,
  ToggleButton,
} from "../../styles/FeatureRowStyles";
import RelatedCostTrackerForSurveyForm from "../cost_tracker/RelatedCostTrackerForSurveyForm";
import { useLocation } from "react-router-dom";
import { useAutoExpanderBasedOnQuery } from "../../hooks/useAutoExpanderBasedOnQuery";
import { formatGlobalIDToUpperCaseWithBrackets } from "../../utils/helpers";
import { useBuildChangeRequest } from "./useSLD";
import SLDBuildChangeRequestRowInfo from "./xSLDBuildChangeRequestRowInfo";

function SLDBuildChangeRequestRow({ duct }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const { buildChangeRequestData } = useBuildChangeRequest();
  const { name, civils_status, sub_child_features = [] } = duct;

  console.log("buildChangeRequestData", buildChangeRequestData);

  // Auto-expand logic based on query parameters
  useAutoExpanderBasedOnQuery({
    location,
    sub_child_features,
    setIsExpanded,
  });

  return (
    <>
      <Table.Row role="row">
        {sub_child_features.length > 0 ? (
          <ToggleButton onClick={() => setIsExpanded(!isExpanded)}>
            <span>({sub_child_features.length})</span>
            {isExpanded ? <IoChevronDownSharp /> : <IoChevronForward />}
          </ToggleButton>
        ) : (
          <Col></Col>
        )}
        <Col>
          <DataCardInfo data_field={name} />
        </Col>
        <StatusCol type="tbl-child-row" $status={civils_status}>
          <DataCardInfo data_field={getCivilStatusValue(civils_status)} />
        </StatusCol>

        <BtnControl type="card-stack-r-btn"></BtnControl>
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
                  const formattedGlobalID =
                    formatGlobalIDToUpperCaseWithBrackets(
                      sub_child.GlobalID.toUpperCase()
                    );
                  return (
                    <React.Fragment key={index}>
                      <ChildInformation type="sub-child-content">
                        <SubItemArrow className="subitem-arrow-component" />
                        <SLDBuildChangeRequestRowInfo
                          sub_child={sub_child}
                          index={index}
                        />
                        <RelatedCostTrackerForSurveyForm
                          formattedGlobalID={formattedGlobalID}
                        />
                      </ChildInformation>
                      {sub_child.attachmentInfos.length > 0 ? (
                        <AttachmentSection
                          type="children"
                          attachmentInfos={sub_child.attachmentInfos}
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

export default SLDBuildChangeRequestRow;
