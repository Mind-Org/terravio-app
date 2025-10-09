import React, { useState, useRef } from "react";
import { getQCWorkStatusValue } from "../../data/data-vm-mapping";
import {
  MdOutlineEditNote,
  MdOutlineBlock,
  MdDeleteOutline,
} from "react-icons/md";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import { HiOutlineChevronDoubleDown } from "react-icons/hi";
import { AiOutlineInbox } from "react-icons/ai";
import { BsHddNetwork } from "react-icons/bs";
import { RiToggleLine, RiToggleFill } from "react-icons/ri";
import toast from "react-hot-toast";

import Modal from "../../ui/Modal";
import CreateCivilForm from "./CreateCivilForm";
import {
  RFICard,
  RFICardStack,
  CardStackContent,
  RFIHeading,
  RFICardStackRight,
  ChildInformation,
  ToggleSwitchElement,
  ActiveLabel,
} from "./CivilStyles";
import Heading from "../../ui/Heading";
import { formatDateVM, showValidationError } from "../../utils/helpers";
import {
  ExpandableSection,
  ExpandChildInner,
  ExpandContent,
} from "./ExpandedContent";
import AttachmentSection from "./AttachmentSection";
import Empty from "../../ui/Empty";
import { useNavigate } from "react-router-dom";
import { TfiMapAlt } from "react-icons/tfi";
import { DataStatus } from "../../styles/Statuses";
import SummaryChildOverview from "./SummaryChildOverview";
import { DataCardInfo } from "./DataCardInfo";
import { useEditAssignFieldCivil } from "../../services/useEditAssignFieldCivil";
import ConfirmNotify from "../../ui/ConfirmNotify";
import { RFIBtn } from "../../ui/RFIBtn";
import { useCreateCivil } from "./useCreateCivil";
import { IoDuplicateOutline } from "react-icons/io5";
import { useDeleteCivil } from "./useDeleteCivil";
import ConfirmDelete from "../../ui/ConfirmDelete";
import config from "../../config";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";

function CivilRow({ civil, domainMap }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [validationErrorType, setValidationErrorType] = useState(null);
  const modalOpenRef = useRef(null);

  const { isDeleting, deleteFeature } = useDeleteCivil();
  const { isCreating, addFeature } = useCreateCivil();

  const { domainMapPolygon, domainMappings: domainMapHidden } = domainMap || {};

  const {
    id: GlobalID,
    OBJECTID,
    civils_status,
    olt_name,
    job_pack_id,
    mrl_license_no,
    pon_name,
    attachmentInfos = [],
    sign_off = [],
    quality_check = [],
    assign,
    map_url,
    vmk_web_app_hid_layer = [],
  } = civil;

  function handleDuplicate() {
    addFeature({
      job_pack_id: `Copy of ${job_pack_id}`,
      civils_status,
      olt_name,
      mrl_license_no,
      pon_name,
      map_url,
    });
  }

  const [expandedSections, setExpandedSections] = useState({
    quality_check: false,
    sign_off: false,
  });

  const { isEditingAssign, editAssignFeature } = useEditAssignFieldCivil();

  // Toggle the expanded sections for quality check and sign off
  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const [assignCivil, setAssignCivil] = useState(
    assign === 3 ? "jobPackSent" : assign === 2 ? "assigned" : "notAssigned"
  ); // Convert to boolean (2 = Assigned, 1 = Not Assigned)

  const handleToggle = () => {
    // Define next state mapping
    const nextState = {
      notAssigned: "assigned",
      assigned: "jobPackSent",
      jobPackSent: "notAssigned",
    };

    const newAssignState = nextState[assignCivil];
    const previousAssignState = assignCivil;

    // Map state to database value
    const newAssignValue =
      newAssignState === "jobPackSent"
        ? 3
        : newAssignState === "assigned"
        ? 2
        : 1;

    const crewError =
      "Assignment for Civils Crew and Supervisor is required to proceed!";
    const worksParticularsError = "Works Particular dates are unset!";
    const wayleaveError = "Please Check Wayleave Status!";

    const layer = vmk_web_app_hid_layer[0];
    const civils_crew = layer?.civils_crew ?? null;
    const supervisor = layer?.supervisor ?? null;
    const wayleave_required = layer?.wayleave_required ?? 0;
    const wayleave_status = layer?.wayleave_status ?? "";
    const woks_particulars_start = layer?.woks_particulars_start ?? null;
    const work_particulars_finish = layer?.work_particulars_finish ?? null;

    const errors = [];

    // validation when assigning (newAssignValue === 2)
    if (newAssignValue === 2) {
      // 1) check works particulars
      if (!woks_particulars_start || !work_particulars_finish) {
        errors.push(worksParticularsError);
      }

      // 2) check wayleave only if required
      if (
        wayleave_required === 1 &&
        wayleave_status !== 3 &&
        wayleave_status !== 5
      ) {
        errors.push(wayleaveError);
      }
    }

    if (newAssignValue === 2 || newAssignValue === 3) {
      // Check if vmk_web_app_hid_layer is empty
      if (vmk_web_app_hid_layer.length === 0 || !civils_crew || !supervisor) {
        errors.push(crewError);
      }
    }

    if (errors.length > 0) {
      showValidationError({
        message: (
          <ul style={{ paddingLeft: "1.2rem" }}>
            {errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        ),
        setValidationErrorType,
        setShowValidationModal,
        modalOpenRef,
      });
      return;
    }

    // Update local state
    setAssignCivil(newAssignState);

    const featureId = OBJECTID || GlobalID;
    if (!featureId) {
      toast.error("Cannot update: Missing feature ID");
      return;
    }

    editAssignFeature(
      { id: featureId, assignValue: newAssignValue },
      {
        onSuccess: () => {
          if (newAssignValue === 2 || newAssignValue === 3) {
            sendEmailToAssignee();
          }
        },
        onError: (error) => {
          setAssignCivil(previousAssignState);
        },
      }
    );
  };

  const sendEmailToAssignee = () => {
    toast.success(`Email sent to the assigned civil engineer.`);
  };

  const navigate = useNavigate();

  const getDisplayPolygonValue = createGetDisplayValue(domainMapPolygon); // domain mapping for FeatureServer Id 0 = VMK_Civils_Status_Boundary
  const getDisplayValue = createGetDisplayValue(domainMapHidden); // domain mapping for FeatureServer Id 3 = vmk_web_app_hid_layer

  const ENV_MODE = {
    mode: config.mode,
    isDevelopment: config.isDevelopment,
  };
  ENV_MODE.isDevelopment && console.log("Environment Mode:", ENV_MODE);

  return (
    <>
      <RFICard $status={civils_status} role="data-card">
        <RFICardStack type="card-container-left">
          <CardStackContent>
            {civils_status && (
              <DataStatus $status={civils_status}>
                {getDisplayPolygonValue("civils_status", civils_status)}
              </DataStatus>
            )}
            {olt_name && <RFIHeading as="h2">{olt_name}</RFIHeading>}
            <hr />
          </CardStackContent>

          <CardStackContent>
            {mrl_license_no && (
              <RFIHeading as="h3">Licensed No: {mrl_license_no}</RFIHeading>
            )}
            {pon_name && (
              <RFIHeading as="h3">
                <div>{pon_name}</div>
              </RFIHeading>
            )}
          </CardStackContent>
          <CardStackContent type="card-stack-full">
            {(() => {
              const layer =
                vmk_web_app_hid_layer.length > 0
                  ? vmk_web_app_hid_layer[0]
                  : {};
              return (
                <div>
                  <DataCardInfo
                    label="Civils crew"
                    data_field={layer.civils_crew}
                  />
                  <DataCardInfo
                    label="Start date"
                    data_field={formatDateVM(layer.scheduled_start_date)}
                  />
                  <DataCardInfo
                    label="End date"
                    data_field={formatDateVM(layer.scheduled_finish_date)}
                  />
                  <DataCardInfo
                    label="License Exp date"
                    data_field={formatDateVM(layer.license_validate_to)}
                  />
                  <DataCardInfo
                    label="Specific TMP Required"
                    data_field={getDisplayValue(
                      "tm_assist_required",
                      layer.tm_assist_required
                    )}
                  />
                  <DataCardInfo
                    label="Wayleave Required"
                    data_field={getDisplayValue(
                      "wayleave_required",
                      layer.wayleave_required
                    )}
                  />
                  <DataCardInfo
                    label="TLSO Required"
                    data_field={getDisplayValue(
                      "tlso_required",
                      layer.tlso_required
                    )}
                  />
                  <DataCardInfo
                    label="ESB Supervision Required"
                    data_field={getDisplayValue(
                      "esb_sup_required",
                      layer.esb_sup_required
                    )}
                  />
                  <DataCardInfo
                    label="GNI Supervision Required"
                    data_field={getDisplayValue(
                      "gni_sup_required",
                      layer.gni_sup_required
                    )}
                  />
                </div>
              );
            })()}
          </CardStackContent>
        </RFICardStack>

        <RFICardStack type="card-container-right">
          <RFICardStackRight type="card-stack-r-lbl">
            <RFIHeading as="h2">ID: {job_pack_id}</RFIHeading>
          </RFICardStackRight>

          <RFICardStackRight type="card-stack-r-btn">
            <ToggleSwitchElement role="toggle-area">
              <Modal>
                {/* Toggle button */}
                <RFIBtn onClick={handleToggle} disabled={isEditingAssign}>
                  {assignCivil === "jobPackSent" ? (
                    <>
                      <ActiveLabel>Assigned - Job Pack Sent</ActiveLabel>
                      <RiToggleFill
                        size={20}
                        style={{
                          color: "var(--color-vm-color)",
                          fontWeight: "strong",
                        }}
                      />
                    </>
                  ) : assignCivil === "assigned" ? (
                    <>
                      <ActiveLabel>Assigned</ActiveLabel>
                      <RiToggleFill
                        size={20}
                        style={{
                          color: "var(--color-vm-color)",
                          fontWeight: "strong",
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <span>Not-Assigned</span>
                      <RiToggleLine
                        size={20}
                        style={{ color: "var(--color-vm-color)" }}
                      />
                    </>
                  )}
                </RFIBtn>

                {/* Hidden Modal.Open to programmatically trigger the modal */}
                <Modal.Open opens="validation-error">
                  <button
                    ref={modalOpenRef}
                    style={{ display: "none" }}
                    aria-hidden="true"
                  />
                </Modal.Open>

                {
                  /* Modal window */
                  showValidationModal && (
                    <Modal.Window name="validation-error">
                      <ConfirmNotify
                        fieldName={"Assign Civil"}
                        onCloseModal={() => {
                          setShowValidationModal(false);
                        }}
                        showMsg={validationErrorType}
                      />
                    </Modal.Window>
                  )
                }
              </Modal>
            </ToggleSwitchElement>
            <div>
              <Modal>
                <Modal.Open opens="edit">
                  <RFIBtn title="Edit Civil">
                    <MdOutlineEditNote />
                  </RFIBtn>
                </Modal.Open>
                <Modal.Window name="edit">
                  <CreateCivilForm civilToEdit={civil} domainMap={domainMap} />
                </Modal.Window>
              </Modal>
              {map_url && (
                <RFIBtn id={GlobalID} to={map_url} title="Open Map">
                  <TfiMapAlt />
                </RFIBtn>
              )}
            </div>
            <div>
              <RFIBtn
                title="Fibre Ducts"
                onClick={() => navigate(`/fibre_ducts/${job_pack_id}`)}
              >
                <BsHddNetwork />
              </RFIBtn>
              <RFIBtn
                title="Chambers"
                onClick={() => navigate(`/chambers/${job_pack_id}`)}
              >
                <AiOutlineInbox />
              </RFIBtn>
              <RFIBtn
                title="Blockages"
                onClick={() => navigate(`/blockages/${job_pack_id}`)}
              >
                <MdOutlineBlock />
              </RFIBtn>
            </div>
            {ENV_MODE.isDevelopment && (
              <div>
                {/* // BEGIN DUPLICATE & DELETE BUTTON DONT DELETE for DEV */}
                <button
                  disabled={isCreating}
                  onClick={handleDuplicate}
                  title={`Duplicate Civil ID: ${job_pack_id}`}
                >
                  <IoDuplicateOutline />
                </button>
                <Modal>
                  <Modal.Open opens="delete">
                    <button title={`Delete Civil ID: ${job_pack_id}`}>
                      <MdDeleteOutline />
                    </button>
                  </Modal.Open>
                  <Modal.Window name="delete">
                    <ConfirmDelete
                      fieldName={`ID ${job_pack_id}`}
                      disabled={isDeleting}
                      onConfirm={() => deleteFeature(OBJECTID)}
                    />
                  </Modal.Window>
                  {/* END DUPLICATE & DELETE BUTTON DONT DELETE for DEV*/}
                </Modal>
              </div>
            )}
          </RFICardStackRight>
        </RFICardStack>

        <AttachmentSection type="polygon" attachmentInfos={attachmentInfos} />

        <SummaryChildOverview job_pack_id={job_pack_id} />

        <CardStackContent type="card-stack-expander">
          {quality_check.length > 0 || sign_off.length > 0 ? (
            <RFIBtn
              $variation="medium"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <p>
                <strong>Polygon Tables & Attachments</strong>
                {isExpanded ? <FaAngleUp /> : <HiOutlineChevronDoubleDown />}
              </p>
            </RFIBtn>
          ) : (
            <p>
              <strong>No Quality Check and Sign-off recorded</strong>
            </p>
          )}
        </CardStackContent>

        <ExpandableSection
          $isExpanded={isExpanded}
          className="expandable-section"
        >
          <ExpandContent>
            <ExpandChildInner>
              <RFICardStack type="card-vm-expanded">
                <Heading
                  type="vm-header-accord"
                  onClick={() => toggleSection("quality_check")}
                >
                  Quality check{" "}
                  <RFIBtn $variation="medium">
                    {expandedSections.quality_check ? (
                      <FaAngleUp />
                    ) : (
                      <FaAngleDown />
                    )}
                  </RFIBtn>
                </Heading>
                {expandedSections.quality_check && (
                  <CardStackContent
                    type={
                      quality_check.length > 0
                        ? "card-with-attachments"
                        : "card-with-no-attachments"
                    }
                  >
                    {quality_check.length > 0 ? (
                      quality_check.map((qc, index) => (
                        <React.Fragment key={index}>
                          <ChildInformation type="child-content">
                            <div>
                              <strong>Contractor:</strong>
                            </div>
                            <div>{qc.contractor || "N/A"}</div>
                            <div>
                              <strong>Crew Lead:</strong>
                            </div>
                            <div>{qc.crew_lead || "N/A"}</div>
                            <div>
                              <strong>Entegro Supervisor Name:</strong>
                            </div>
                            <div>{qc.ent_supervisor_name || "N/A"}</div>
                            <div>
                              <strong>QC Auditor Name:</strong>
                            </div>
                            <div>{qc.qc_auditor_name || "N/A"}</div>
                            <div>
                              <strong>Date of QC Review:</strong>
                            </div>
                            <div>
                              {formatDateVM(qc.date_qc_review) || "N/A"}
                            </div>
                            <div>
                              <strong>Work Status:</strong>
                            </div>
                            <div>{qc.work_status ? "Yes" : "No"}</div>
                            <div>
                              <strong>Work Type:</strong>
                            </div>
                            <div>
                              {getQCWorkStatusValue(qc.work_type) || "N/A"}
                            </div>
                          </ChildInformation>
                          {qc.qc_attachments?.length > 0 ? (
                            <AttachmentSection
                              type="children"
                              attachmentInfos={qc.qc_attachments}
                            />
                          ) : (
                            <Empty dataName="Attachments" />
                          )}
                        </React.Fragment>
                      ))
                    ) : (
                      <Empty dataName="Quality Check" />
                    )}
                  </CardStackContent>
                )}
              </RFICardStack>

              <RFICardStack type="card-vm-expanded">
                <Heading
                  type="vm-header-accord"
                  onClick={() => toggleSection("sign_off")}
                >
                  Work Supervisor Sign-off{" "}
                  {expandedSections.sign_off ? <FaAngleUp /> : <FaAngleDown />}
                </Heading>
                {expandedSections.sign_off && (
                  <CardStackContent
                    type={
                      sign_off.length > 0
                        ? "card-with-attachments"
                        : "card-with-no-attachments"
                    }
                  >
                    {sign_off.length > 0 ? (
                      sign_off.map((signOff, index) => (
                        <React.Fragment key={index}>
                          <ChildInformation type="child-content">
                            <div>
                              <strong>Completed By:</strong>
                            </div>
                            <div>{signOff.Creator}</div>
                            <div>
                              <strong>Date of Works:</strong>
                            </div>
                            <div>{formatDateVM(signOff.date_of_works)}</div>
                            <div>
                              <strong>Comments:</strong>
                            </div>
                            <div>{signOff.comments || "No comments"}</div>
                          </ChildInformation>
                          {signOff.sign_off_attachments?.length > 0 ? (
                            <AttachmentSection
                              type="children"
                              attachmentInfos={signOff.sign_off_attachments}
                            />
                          ) : (
                            <Empty dataName="Attachments" />
                          )}
                        </React.Fragment>
                      ))
                    ) : (
                      <Empty dataName="Sign-off" />
                    )}
                  </CardStackContent>
                )}
              </RFICardStack>
            </ExpandChildInner>
          </ExpandContent>
        </ExpandableSection>
      </RFICard>
    </>
  );
}

export default CivilRow;
