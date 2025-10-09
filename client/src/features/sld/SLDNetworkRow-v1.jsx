import React, { useMemo, useState } from "react";
import { AiOutlineFundView } from "react-icons/ai";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import Modal from "../../ui/Modal";
import Table, { Col } from "../../ui/Table";
import { StatusCol } from "../../styles/Statuses";
import { DataCardInfo } from "../civils/DataCardInfo";
import {
  BtnControl,
  ExpandableContent,
  ToggleButton,
} from "../../styles/FeatureRowStyles";

import { useLocation, useNavigate } from "react-router-dom";
import { useAutoExpanderBasedOnQuery } from "../../hooks/useAutoExpanderBasedOnQuery";
import { useFibreDuct } from "../civil_fibre_ducts/useFibreDuct";
import { CardStackContent, RFICardStack } from "../civils/CivilStyles";
import { RFIBtn } from "../../ui/RFIBtn";
import { useNetworkDependencies } from "./useSLD";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";

function SLDNetworkRow({ dependency }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const {
    networkDependencies,
    domainMap: networkDomainMap,
    isLoading: loadingDependencies,
    error: dependenciesError,
  } = useNetworkDependencies();

  const navigate = useNavigate();

  //console.log("dependency", dependency);

  const { d_name, blockages_status, parent_uuid, child_uuid } =
    dependency.attributes;

  const getNetworkDisplayValue = useMemo(
    () => createGetDisplayValue(networkDomainMap, { loadingDependencies }),
    [networkDomainMap, loadingDependencies]
  );

  // Auto-expand logic based on query parameters
  // useAutoExpanderBasedOnQuery({
  //   location,
  //   setIsExpanded,
  // });

  return (
    <>
      <Table.Row role="row">
        {/* {sub_child_features.length > 0 ? (
          <ToggleButton onClick={() => setIsExpanded(!isExpanded)}>
            <span>({sub_child_features.length})</span>
            {isExpanded ? <IoChevronDownSharp /> : <IoChevronForward />}
          </ToggleButton>
        ) : (
          
        )} */}
        <Col></Col>
        <Col>
          <DataCardInfo data_field={getNetworkDisplayValue("d_name", d_name)} />
        </Col>
        <Col>
          <DataCardInfo
            data_field={getNetworkDisplayValue(
              "blockages_status",
              blockages_status
            )}
          />
        </Col>
        <Col>
          <DataCardInfo data_field={""} />
        </Col>

        <BtnControl type="card-stack-r-btn">
          <RFIBtn
            title="Fibre Ducts"
            onClick={
              () => navigate()
              // `/civils${job_pack_id ? `?job_pack_id=${job_pack_id}` : ""}`
            }
          >
            <AiOutlineFundView />
          </RFIBtn>
        </BtnControl>
      </Table.Row>
      {/* {isExpanded && (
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
                        <FDRowData sub_child={sub_child} index={index} />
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
      )} */}
    </>
  );
}

export default SLDNetworkRow;
