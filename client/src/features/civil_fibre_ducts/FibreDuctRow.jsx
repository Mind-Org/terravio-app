import React, { useState } from "react";
import { MdOutlineEditNote } from "react-icons/md";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import Modal from "../../ui/Modal";
import {
  getCivilStatusValue,
  getFibreDuct_DistDuctsi,
  getFibreDuct_DuctProvi,
  getFibreDuct_DuctProvingStatus,
  getFibreDuct_Ductroped,
  getFibreDuct_Ductuse,
  getFibreDuct_RCType,
  getFibreDuct_Surface,
  getFibreDuctOwner,
} from "../../data/data-vm-mapping";
import Table, { Col } from "../../ui/Table";
import Empty from "../../ui/Empty";
import {
  ChildInformation,
  RFICardStack,
  CardStackContent,
} from "../civils/CivilStyles";
import AttachmentSection from "../civils/AttachmentSection";
import { StatusCol } from "../../styles/Statuses";
import CreateCivilFibreDuctForm from "./CreateCivilFibreDuctForm";
import { DataCardInfo } from "../civils/DataCardInfo";
import {
  BtnControl,
  ExpandableContent,
  SubItemArrow,
  ToggleButton,
} from "../../styles/FeatureRowStyles";
import { useFibreDuct } from "./useFibreDuct";
import FDRowData from "./FDRowData";
import RelatedCostTrackerForSurveyForm from "../cost_tracker/RelatedCostTrackerForSurveyForm";
import { useLocation } from "react-router-dom";
import { useAutoExpanderBasedOnQuery } from "../../hooks/useAutoExpanderBasedOnQuery";
import { formatGlobalIDToUpperCaseWithBrackets } from "../../utils/helpers";

function FibreDuctRow({ duct }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const { fibreDucts } = useFibreDuct();
  const {
    name,
    civils_status,
    owner,
    surface,
    rc_type,
    duct_provi,
    ductuse,
    distductsi,
    ductroped,
    duct_proving_status,
    comments,
    sub_child_features = [],
  } = duct;

  // Auto-expand logic based on query parameters
  useAutoExpanderBasedOnQuery({
    location,
    sub_child_features,
    setIsExpanded,
  });

  const getParentOLTName = Object.keys(fibreDucts)[0];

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
        <Col>
          <DataCardInfo data_field={getFibreDuctOwner(owner)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getFibreDuct_Surface(surface)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getFibreDuct_RCType(rc_type)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getFibreDuct_DuctProvi(duct_provi)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getFibreDuct_Ductuse(ductuse)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getFibreDuct_DistDuctsi(distductsi)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getFibreDuct_Ductroped(ductroped)} />
        </Col>
        <Col>
          <DataCardInfo
            data_field={getFibreDuct_DuctProvingStatus(duct_proving_status)}
          />
        </Col>
        <Col type="col-comments">
          <DataCardInfo data_field={comments} />
        </Col>
        <BtnControl type="card-stack-r-btn">
          <Modal>
            <Modal.Open opens="edit">
              <button title="Edit Duct">
                <MdOutlineEditNote />
              </button>
            </Modal.Open>
            <Modal.Window name="edit">
              <CreateCivilFibreDuctForm
                fibreDuctToEdit={duct}
                oltName={getParentOLTName}
              />
            </Modal.Window>
          </Modal>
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
      )}
    </>
  );
}

export default FibreDuctRow;
