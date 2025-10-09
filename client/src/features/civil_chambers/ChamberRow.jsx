import React, { useState } from "react";
import { MdOutlineEditNote } from "react-icons/md";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import Modal from "../../ui/Modal";
import {
  getChamber_CHType,
  getChamber_Owner,
  getChamber_RemedialCivils,
  getChamber_Surface,
  getCivilStatusValue,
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
import CreateCivilChamberForm from "./CreateCivilChamberForm";
import { DataCardInfo } from "../civils/DataCardInfo";
import {
  BtnControl,
  ExpandableContent,
  SubItemArrow,
  ToggleButton,
} from "../../styles/FeatureRowStyles";
import { useChambers } from "./useChambers";
import CHRowData from "./CHRowData";
import RelatedCostTrackerForSurveyForm from "../cost_tracker/RelatedCostTrackerForSurveyForm";
import { formatGlobalIDToUpperCaseWithBrackets } from "../../utils/helpers";
import { useAutoExpanderBasedOnQuery } from "../../hooks/useAutoExpanderBasedOnQuery";
import { useLocation } from "react-router-dom";

function ChamberRow({ chamber }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const { chambers } = useChambers();

  const {
    label,
    civils_status,
    owner,
    surface,
    ch_type,
    remedial_civils,
    comments,
    sub_child_features = [],
  } = chamber;

  useAutoExpanderBasedOnQuery({
    location,
    sub_child_features,
    setIsExpanded,
  });

  const getParentOLTName = Object.keys(chambers)[0];

  return (
    <>
      <Table.Row role="row">
        {sub_child_features.length > 0 ? (
          <ToggleButton onClick={() => setIsExpanded(!isExpanded)}>
            <span>({sub_child_features.length})</span>
            {isExpanded ? <IoChevronDownSharp /> : <IoChevronForward />}
          </ToggleButton>
        ) : (
          <Col>
            <span></span>
          </Col>
        )}
        <Col>
          <DataCardInfo data_field={label} />
        </Col>
        {/* <Col>{getCivilStatusValue(civils_status)}</Col> */}
        <StatusCol type="tbl-child-row" $status={civils_status}>
          <DataCardInfo data_field={getCivilStatusValue(civils_status)} />
        </StatusCol>
        <Col>
          <DataCardInfo data_field={getChamber_Owner(owner)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getChamber_Surface(surface)} />
        </Col>
        <Col>
          <DataCardInfo data_field={getChamber_CHType(ch_type)} />
        </Col>
        <Col>
          <DataCardInfo
            data_field={getChamber_RemedialCivils(remedial_civils)}
          />
        </Col>
        <Col type="col-comments">
          <DataCardInfo data_field={comments} />
        </Col>
        <BtnControl type="card-stack-r-btn">
          <Modal>
            {
              <Modal.Open opens="edit">
                <button title="Edit Chamber">
                  <MdOutlineEditNote />
                </button>
              </Modal.Open>
            }
            <Modal.Window name="edit">
              <CreateCivilChamberForm
                chamberToEdit={chamber}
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
                        <CHRowData sub_child={sub_child} index={index} />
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
                <Empty dataName="Chamber Survey Form" />
              )}
            </CardStackContent>
          </RFICardStack>
        </ExpandableContent>
      )}
    </>
  );
}

export default ChamberRow;
