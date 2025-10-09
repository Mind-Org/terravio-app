import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Input from "../../ui/Input";
import Form, { StyledColControl, StyledCols, StyledForm } from "../../ui/Form";
import Button from "../../ui/Button";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import { StyledSelectForm } from "../../ui/Select";
import { ModalContent } from "../../ui/Modal";
import { useEditCivil } from "./useEditCivil";
import { useUpsertChildFeature } from "./useVmkWebApp";
import {
  civilStatusMap,
  vmk_bool,
  vmk_license_category,
  vmk_license_impact,
  vmk_bool3,
  vmk_wayleave_status,
  vmk_license_status,
  vmk_submitted_by,
  vmk_supervisor,
  vmk_civils_crew,
  vmk_commercial_status,
  vmk_tmp_contractor,
  vmk_spec_license_stip,
} from "../../data/data-vm-mapping";
import { childDataObj, getChildDefaultValues } from "./formsData";
import { dateValidations } from "../../utils/helpers";

function CreateCivilForm({ civilToEdit = {}, onCloseModal }) {
  const { isEditing, editFeature } = useEditCivil();
  const { isUpserting, upsertChildFeature } = useUpsertChildFeature();

  const {
    OBJECTID: editId,
    GlobalID,
    vmk_web_app_hid_layer,
    ...editValues
  } = civilToEdit;
  const isEditSession = Boolean(editId);

  console.log("CreateCivilForm - civilToEdit", civilToEdit);

  // Extract child data from vmk_web_app_hid_layer if it exists
  const childData = vmk_web_app_hid_layer?.length
    ? vmk_web_app_hid_layer[0]
    : {};

  const combinedDefaultValues = {
    ...editValues,
    // Add child fields here to edit on this form
    ...getChildDefaultValues(childData),
  };

  //console.log("CreateCivilForm - childData", childData);

  const { register, handleSubmit, reset, setValue, formState, watch } = useForm(
    {
      defaultValues: isEditSession ? combinedDefaultValues : {},
    }
  );
  const { errors } = formState;

  const isWorking = isEditing || isUpserting;

  function onSubmit(data) {
    // Extract the data specific to the parent layer (/0/query endpoint)
    const parentData = {
      job_pack_id: data.job_pack_id,
      olt_name: data.olt_name,
      mrl_license_no: data.mrl_license_no,
      civils_status: data.civils_status,
      comments: data.comments,
    };

    // Extract data specific to the child layer (/3/query endpoint)
    const childData = childDataObj(data);

    if (isEditSession) {
      // Update the parent layer using your existing updateRequest function
      editFeature(
        { id: editId, updates: parentData },
        {
          onSuccess: () => {
            if (GlobalID) {
              upsertChildFeature(
                { parentGlobalId: GlobalID, attributes: childData },
                {
                  onSuccess: () => {
                    reset();
                    onCloseModal?.();
                  },
                }
              );
            } else {
              reset();
              onCloseModal?.();
            }
          },
        }
      );
    } else {
      // function invoking for handling the update/insert of data inside the /3/query
      upsertChildFeature(
        { parentGlobalId: null, attributes: { ...parentData, ...childData } },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        }
      );
    }
  }

  useEffect(() => {
    function callback(e) {
      if (e.code === "Escape") {
        onCloseModal?.();
      }
    }
    document.addEventListener("keydown", callback);
    return () => document.removeEventListener("keydown", callback);
  }, [onCloseModal, setValue]);

  // set value for hidden data
  const commentsValue = watch("comments");
  const job_pack_id = watch("job_pack_id");
  const civils_status = watch("civils_status");
  const olt_number = civilToEdit?.olt_name?.match(/\d+/)[0];
  const license_no = watch("mrl_license_no");

  useEffect(() => {
    setValue("comments_child", commentsValue);
    setValue("job_pack_id_number", job_pack_id);
    setValue("job_pack_id_status", civils_status);
    setValue("olt_number", olt_number);
    setValue("license_no", license_no);
  }, [
    commentsValue,
    job_pack_id,
    civils_status,
    olt_number,
    license_no,
    setValue,
  ]);

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <h3>{`Civil Form`}</h3>
      <ModalContent>
        <StyledForm type="civil-form">
          {/* -----------------------------------LEFT COLUMN----------------------------------------- */}
          {/* -----------------This fields below will update the PARENT_LAYER: `${AGOL_BASE_URL}/0/query` endpoint---------- */}
          <StyledCols>
            <FormRow label="Job Pack ID:" error={errors?.job_pack_id?.message}>
              <Input
                type="text"
                id="job_pack_id"
                disabled={isEditSession || isWorking}
                {...register("job_pack_id")}
              />
            </FormRow>
            <FormRow label="OLT Name:" error={errors?.olt_name?.message}>
              <Input
                type="text"
                id="olt_name"
                disabled={isEditSession || isWorking}
                {...register("olt_name", {
                  required: "This field is required",
                  minLength: {
                    value: 1,
                    message: "olt_name should be at least 1",
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="Mrl License No.:"
              error={errors?.mrl_license_no?.message}
            >
              <Input
                type="text"
                id="mrl_license_no"
                disabled={isWorking}
                {...register("mrl_license_no")}
              />
            </FormRow>

            <FormRow
              label="Civil Status:"
              error={errors?.civils_status?.message}
            >
              <StyledSelectForm
                id="civils_status"
                disabled={isWorking}
                {...register("civils_status")}
              >
                <option value="">Select Civil Status...</option>
                {Object.entries(civilStatusMap).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>
          </StyledCols>
          <StyledCols>
            <FormRow label="Comments:" error={errors?.comments?.message}>
              <Textarea
                type="text"
                id="comments"
                placeholder="Not set"
                disabled={isWorking}
                {...register("comments")}
              />
            </FormRow>
          </StyledCols>
        </StyledForm>
        <hr />
        <StyledForm type="civil-form-vmk_web_app">
          {/* -----------------This fields below will update the CHILD_HIDDEN_LAYER_3: `${AGOL_BASE_URL}/3/query` endpoint---------- */}
          <StyledCols>
            <FormRow
              label="Civils Month:"
              error={errors?.planned_release_month?.message}
            >
              <Input
                type="text"
                id="planned_release_month"
                disabled={true} // Always disabled
                value={watch("planned_release_month") || ""}
                {...register("planned_release_month", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            <FormRow label="LA Area:" error={errors?.la_area?.message}>
              <Input
                type="text"
                id="la_area"
                disabled={isWorking}
                {...register("la_area")}
              />
            </FormRow>

            <FormRow label="Address:" error={errors?.address?.message}>
              <Input
                type="text"
                id="address"
                disabled={isWorking}
                {...register("address")}
              />
            </FormRow>

            <FormRow label="Coordinates:" error={errors?.coordinates?.message}>
              <Input
                disabled={true} // Always disabled
                type="text"
                id="coordinates"
                {...register("coordinates")}
              />
            </FormRow>

            <FormRow label="HP impacted:" error={errors?.hp_impacted?.message}>
              <Input
                type="number"
                id="hp_impacted"
                disabled={isWorking}
                {...register("hp_impacted")}
              />
            </FormRow>

            <FormRow
              label="License Status:"
              error={errors?.license_status?.message}
              fieldColor="warmCol"
            >
              <StyledSelectForm
                id="license_status"
                disabled={isWorking}
                {...register("license_status")}
              >
                <option value="">Select License Status...</option>
                {Object.entries(vmk_license_status).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="License Submission date:"
              error={errors?.license_submission_date?.message}
              fieldColor="warmCol"
            >
              <Input
                type="date"
                id="license_submission_date"
                disabled={isWorking}
                value={watch("license_submission_date") || ""}
                {...register("license_submission_date", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            <FormRow
              label="License Category:"
              error={errors?.license_category?.message}
              fieldColor="warmCol"
            >
              <StyledSelectForm
                id="license_category"
                disabled={isWorking}
                {...register("license_category")}
              >
                <option value="">Select License Category...</option>
                {Object.entries(vmk_license_category).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="License Impact:"
              error={errors?.license_impact?.message}
              fieldColor="warmCol"
            >
              <StyledSelectForm
                id="license_impact"
                disabled={isWorking}
                {...register("license_impact")}
              >
                <option value="">Select License Impact...</option>
                {Object.entries(vmk_license_impact).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="License Valid From:"
              error={errors?.license_validate_from?.message}
              fieldColor="warmCol"
            >
              <Input
                type="date"
                id="license_validate_from"
                disabled={isWorking}
                value={watch("license_validate_from") || ""}
                {...register("license_validate_from", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notAfterEndDate: dateValidations.notAfterEndDate(
                      "license_validate_from",
                      "license_validate_to"
                    ),
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="License Valid To:"
              error={errors?.license_validate_to?.message}
              fieldColor="warmCol"
            >
              <Input
                type="date"
                id="license_validate_to"
                disabled={isWorking}
                value={watch("license_validate_to") || ""}
                {...register("license_validate_to", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notBeforeStartDate: dateValidations.notBeforeStartDate(
                      "license_validate_from",
                      "license_validate_to"
                    ),
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="License Notes:"
              error={errors?.license_notes?.message}
              fieldColor="warmCol"
            >
              <Textarea
                type="text"
                id="license_notes"
                placeholder="Not set"
                disabled={isWorking}
                {...register("license_notes")}
              />
            </FormRow>

            <FormRow
              label="Submitted by:"
              error={errors?.submitted_by?.message}
            >
              <StyledSelectForm
                id="submitted_by"
                disabled={isWorking}
                {...register("submitted_by")}
              >
                <option value="">Select Submitted by...</option>
                {Object.entries(vmk_submitted_by).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="Special License Stipulations:"
              error={errors?.spec_license_stip?.message}
            >
              <StyledSelectForm
                id="spec_license_stip"
                disabled={isWorking}
                {...register("spec_license_stip")}
              >
                <option value="">Select License Stipulations...</option>
                {Object.entries(vmk_spec_license_stip).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="T5 submission date:"
              error={errors?.t5_submission_date?.message}
            >
              <Input
                type="date"
                id="t5_submission_date"
                disabled={isWorking}
                value={watch("t5_submission_date") || ""}
                {...register("t5_submission_date", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            <FormRow label="Supervisor:" error={errors?.supervisor?.message}>
              <StyledSelectForm
                id="supervisor"
                disabled={isWorking}
                {...register("supervisor")}
              >
                <option value="">Select Supervisor...</option>
                {Object.entries(vmk_supervisor).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow label="Civils crew:" error={errors?.civils_crew?.message}>
              <StyledSelectForm
                id="civils_crew"
                disabled={isWorking}
                {...register("civils_crew")}
              >
                <option value="">Select Civils crew...</option>
                {Object.entries(vmk_civils_crew).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="Estimated Days:"
              error={errors?.estimated_days?.message}
            >
              <Input
                type="text"
                id="estimated_days"
                disabled={isWorking}
                {...register("estimated_days")}
              />
            </FormRow>

            <FormRow
              label="Scheduled start date:"
              error={errors?.scheduled_start_date?.message}
            >
              <Input
                type="date"
                id="scheduled_start_date"
                disabled={isWorking}
                value={watch("scheduled_start_date") || ""}
                {...register("scheduled_start_date", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notAfterEndDate: dateValidations.notAfterEndDate(
                      "scheduled_start_date",
                      "scheduled_finish_date"
                    ),
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="Scheduled finish date:"
              error={errors?.scheduled_finish_date?.message}
            >
              <Input
                type="date"
                id="scheduled_finish_date"
                disabled={isWorking}
                value={watch("scheduled_finish_date") || ""}
                {...register("scheduled_finish_date", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notBeforeStartDate: dateValidations.notBeforeStartDate(
                      "scheduled_start_date",
                      "scheduled_finish_date"
                    ),
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="Pre-Site Survey Completed:"
              error={errors?.pre_site_survey_compleed?.message}
            >
              <StyledSelectForm
                id="pre_site_survey_compleed"
                disabled={isWorking}
                {...register("pre_site_survey_compleed")}
              >
                <option value="">Select...</option>
                {Object.entries(vmk_bool3).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="Commercial Status:"
              error={errors?.commercial_status?.message}
            >
              <StyledSelectForm
                id="commercial_status"
                disabled={isWorking}
                {...register("commercial_status")}
              >
                <option value="">Select Commercial Status...</option>
                {Object.entries(vmk_commercial_status).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>
          </StyledCols>
          <StyledCols>
            <FormRow
              label="ESB Supervision Required:"
              error={errors?.esb_sup_required?.message}
            >
              <StyledSelectForm
                id="esb_sup_required"
                disabled={isWorking}
                {...register("esb_sup_required")}
              >
                <option value="">Select...</option>
                {Object.entries(vmk_bool).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="ESB confirmed supervision date:"
              error={errors?.esb_sup_requested?.message}
            >
              <Input
                type="date"
                id="esb_sup_requested"
                disabled={isWorking}
                value={watch("esb_sup_requested") || ""}
                {...register("esb_sup_requested", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            {/*********************************************************** */}
            <FormRow
              label="GNI Supervision Required:"
              error={errors?.gni_sup_required?.message}
            >
              <StyledSelectForm
                id="gni_sup_required"
                disabled={isWorking}
                {...register("gni_sup_required")}
              >
                <option value="">Select...</option>
                {Object.entries(vmk_bool).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="GNI confirmed supervision date:"
              error={errors?.gni_sup_requested?.message}
            >
              <Input
                type="date"
                id="gni_sup_requested"
                disabled={isWorking}
                value={watch("gni_sup_requested") || ""}
                {...register("gni_sup_requested", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            {/*********************************************************** */}

            <FormRow
              label="EIR Whereabouts From:"
              error={errors?.eir_whereabouts_from?.message}
            >
              <Input
                type="date"
                id="eir_whereabouts_from"
                disabled={isWorking}
                value={watch("eir_whereabouts_from") || ""}
                {...register("eir_whereabouts_from", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notAfterEndDate: dateValidations.notAfterEndDate(
                      "eir_whereabouts_from",
                      "eir_whereabouts_to"
                    ),
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="EIR Whereabouts To:"
              error={errors?.eir_whereabouts_to?.message}
            >
              <Input
                type="date"
                id="eir_whereabouts_to"
                disabled={isWorking}
                value={watch("eir_whereabouts_to") || ""}
                {...register("eir_whereabouts_to", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notBeforeStartDate: dateValidations.notBeforeStartDate(
                      "eir_whereabouts_from",
                      "eir_whereabouts_to"
                    ),
                  },
                })}
              />
            </FormRow>

            {/*********************************************************** */}
            <FormRow
              label="TMP contractor:"
              error={errors?.tmp_contractor?.message}
            >
              <StyledSelectForm
                id="tmp_contractor"
                disabled={isWorking}
                {...register("tmp_contractor")}
              >
                <option value="">Select...</option>
                {Object.entries(vmk_tmp_contractor).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            {/*********************************************************** */}

            <FormRow
              label="Specific TMP Required:"
              error={errors?.tm_assist_required?.message}
            >
              <StyledSelectForm
                id="tm_assist_required"
                disabled={isWorking}
                {...register("tm_assist_required")}
              >
                <option value="">Select...</option>
                {Object.entries(vmk_bool3).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="Specific TMP Requested:"
              error={errors?.tm_assist_requested?.message}
            >
              <Input
                type="date"
                id="tm_assist_requested"
                disabled={isWorking}
                value={watch("tm_assist_requested") || ""}
                {...register("tm_assist_requested", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            <FormRow
              label="Specific TMP Received:"
              error={errors?.tm_assist_received?.message}
            >
              <Input
                type="date"
                id="tm_assist_received"
                disabled={isWorking}
                value={watch("tm_assist_received") || ""}
                {...register("tm_assist_received", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            {/*********************************************************** */}

            <FormRow
              label="TLSO Required:"
              error={errors?.tlso_required?.message}
            >
              <StyledSelectForm
                id="tlso_required"
                disabled={isWorking}
                {...register("tlso_required")}
              >
                <option value="">Select...</option>
                {Object.entries(vmk_bool).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="TLSO requested:"
              error={errors?.tlso_requested?.message}
            >
              <Input
                type="date"
                id="tlso_requested"
                disabled={isWorking}
                value={watch("tlso_requested") || ""}
                {...register("tlso_requested", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            <FormRow label="TLSO date:" error={errors?.tlso_date?.message}>
              <Input
                type="date"
                id="tlso_date"
                disabled={isWorking}
                value={watch("tlso_date") || ""}
                {...register("tlso_date", {
                  setValueAs: (value) => (value === "" ? null : value),
                })}
              />
            </FormRow>

            {/********************************************************** */}
            <FormRow
              label="Work particulars start:"
              error={errors?.woks_particulars_start?.message}
            >
              <Input
                type="date"
                id="woks_particulars_start"
                disabled={isWorking}
                value={watch("woks_particulars_start") || ""}
                {...register("woks_particulars_start", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notAfterEndDate: dateValidations.notAfterEndDate(
                      "woks_particulars_start",
                      "work_particulars_finish"
                    ),
                    inLicenseRange: dateValidations.inLicenseRange(
                      childData.license_validate_from,
                      childData.license_validate_to,
                      "Work particulars start"
                    ),
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="Work particulars finish:"
              error={errors?.work_particulars_finish?.message}
            >
              <Input
                type="date"
                id="work_particulars_finish"
                disabled={isWorking}
                value={watch("work_particulars_finish") || ""}
                {...register("work_particulars_finish", {
                  setValueAs: (value) => (value === "" ? null : value),
                  validate: {
                    notBeforeStartDate: dateValidations.notBeforeStartDate(
                      "woks_particulars_start",
                      "works_particulars_finish"
                    ),
                    inLicenseRange: dateValidations.inLicenseRange(
                      childData.license_validate_from,
                      childData.license_validate_to,
                      "Work particulars finish"
                    ),
                  },
                })}
              />
            </FormRow>

            {/********************************************************** */}
            <FormRow
              label="Wayleave Required:"
              error={errors?.wayleave_required?.message}
            >
              <StyledSelectForm
                id="wayleave_required"
                disabled={isWorking}
                {...register("wayleave_required")}
              >
                <option value="">Select Wayleave Required...</option>
                {Object.entries(vmk_bool).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="Wayleave Status:"
              error={errors?.wayleave_status?.message}
            >
              <StyledSelectForm
                id="wayleave_status"
                disabled={isWorking}
                {...register("wayleave_status")}
              >
                <option value="">Select Wayleave Status...</option>
                {Object.entries(vmk_wayleave_status).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="Civils Summary:"
              error={errors?.civils_notes?.message}
            >
              <Textarea
                type="text"
                id="civils_notes"
                placeholder="Not set"
                disabled={isWorking}
                {...register("civils_notes")}
              />
            </FormRow>

            <FormRow
              label="Commercial Notes:"
              error={errors?.com_notes?.message}
            >
              <Textarea
                type="text"
                id="com_notes"
                placeholder="Not set"
                disabled={isWorking}
                {...register("com_notes")}
              />
            </FormRow>
          </StyledCols>
        </StyledForm>
        <div>
          {/***************************************HIDDEN FIELDS*******************************************/}
          <Input
            type="hidden"
            id="comments_child"
            {...register("comments_child", {
              setValueAs: (value) => (value === "" ? null : value),
            })}
          />
          <Input
            type="hidden"
            id="job_pack_id_number"
            {...register("job_pack_id_number", {
              setValueAs: (value) => (value === "" ? null : value),
            })}
          />
          <Input
            type="hidden"
            id="job_pack_id_status"
            {...register("job_pack_id_status", {
              setValueAs: (value) => (value === "" ? null : value),
            })}
          />
          <Input
            type="hidden"
            id="olt_number"
            {...register("olt_number", {
              setValueAs: (value) => (value === "" ? null : value),
            })}
          />
          <Input
            type="hidden"
            id="license_no"
            {...register("license_no", {
              setValueAs: (value) => (value === "" ? null : value),
            })}
          />
        </div>
      </ModalContent>
      <StyledColControl>
        <FormRow>
          <Button
            $variation="secondary"
            type="reset"
            onClick={() => onCloseModal?.()}
          >
            Cancel
          </Button>
          <Button disabled={isWorking}>
            {isEditSession ? "Save Civil" : "Add Civil"}
          </Button>
        </FormRow>
      </StyledColControl>
    </Form>
  );
}

export default CreateCivilForm;
