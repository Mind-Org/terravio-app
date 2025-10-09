import React, { useMemo, useState } from "react";
import { MdOutlineEditNote } from "react-icons/md";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import Modal from "../../ui/Modal";
import {
  getBlockage_Status,
  getCivilStatusValue,
} from "../../data/data-vm-mapping";
import Table, { Col } from "../../ui/Table";
import { StatusCol } from "../../styles/Statuses";
import { DataCardInfo } from "../civils/DataCardInfo";
import {
  BtnControl,
  ExpandableContent,
  ToggleButton,
} from "../../styles/FeatureRowStyles";
import { useBlockages } from "./useBlockages";
import CreateCivilBlockageForm from "./CreateCivilBlockageForm";
import BlockageRowRaised from "./BlockageRowRaised";
import BlockageRowCompletion from "./BlockageRowCompletion";
import { useDomainMapForSurveyForm } from "../../services/useDomainMap";
import { useLocation } from "react-router-dom";
import { useAutoExpanderBasedOnQuery } from "../../hooks/useAutoExpanderBasedOnQuery";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";

function BlockageRow({ blockage }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const { blockages } = useBlockages();
  const { domainMap: domainMapRaised, isLoading: isDomainLoadingRaised } =
    useDomainMapForSurveyForm("blockages", "raised");
  const {
    domainMap: domainMapCompletion,
    isLoading: isDomainLoadingCompletion,
  } = useDomainMapForSurveyForm("blockages", "completion");

  const getDisplayValueForRaised = useMemo(
    () =>
      createGetDisplayValue(domainMapRaised, {
        isDomainLoading: isDomainLoadingRaised,
      }),
    [domainMapRaised, isDomainLoadingRaised]
  );

  const getDisplayValueForCompletion = useMemo(
    () =>
      createGetDisplayValue(domainMapCompletion, {
        isDomainLoading: isDomainLoadingCompletion,
      }),
    [domainMapCompletion, isDomainLoadingCompletion]
  );

  const {
    status,
    civils_status,
    comments,
    sub_child_features_completion = [],
    sub_child_features_raised = [],
  } = blockage;

  // Auto-expand logic based on query parameters
  useAutoExpanderBasedOnQuery({
    location,
    sub_child_features: sub_child_features_completion,
    setIsExpanded,
  });

  const getParentOLTName = Object.keys(blockages)[0];

  return (
    <>
      <Table.Row role="row">
        {sub_child_features_raised.length > 0 ||
        sub_child_features_completion.length > 0 ? (
          <ToggleButton onClick={() => setIsExpanded(!isExpanded)}>
            <span>
              (
              {sub_child_features_raised.length +
                sub_child_features_completion.length}
              )
            </span>
            {isExpanded ? <IoChevronDownSharp /> : <IoChevronForward />}
          </ToggleButton>
        ) : (
          <Col></Col>
        )}

        <Col>
          <DataCardInfo data_field={getBlockage_Status(status)} />
        </Col>
        <StatusCol type="tbl-child-row" $status={civils_status}>
          <DataCardInfo data_field={getCivilStatusValue(civils_status)} />
        </StatusCol>

        <Col type="col-comments">
          <DataCardInfo data_field={comments} />
        </Col>
        <BtnControl>
          <Modal>
            {
              <Modal.Open opens="edit">
                <button title="Edit Blockage">
                  <MdOutlineEditNote />
                </button>
              </Modal.Open>
            }
            <Modal.Window name="edit">
              <CreateCivilBlockageForm
                blockageToEdit={blockage}
                oltName={getParentOLTName}
              />
            </Modal.Window>
          </Modal>
        </BtnControl>
      </Table.Row>
      {isExpanded && (
        <ExpandableContent $isExpanded={isExpanded}>
          <BlockageRowRaised
            data={sub_child_features_raised}
            getDisplayValue={getDisplayValueForRaised}
          />
          <BlockageRowCompletion
            data={sub_child_features_completion}
            getDisplayValue={getDisplayValueForCompletion}
          />
        </ExpandableContent>
      )}
    </>
  );
}

export default BlockageRow;
