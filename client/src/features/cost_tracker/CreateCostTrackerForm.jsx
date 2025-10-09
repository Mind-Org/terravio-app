import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Input from "../../ui/Input";
import Form, { StyledColControl, StyledCols, StyledForm } from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import { StyledSelectForm } from "../../ui/Select";
import Button from "../../ui/Button";
import { useCreateCostTracker } from "./useCreateCostTracker";
import { useEditCostTracker } from "./useEditCostTracker";
import { ModalContent } from "../../ui/Modal";
import {
  civilStatusMap,
  cost_tracker_structure,
  cost_tracker_work_type,
  vmk_civils_crew,
  vmk_license_status,
} from "../../data/data-vm-mapping";
import { fetchUserInfo } from "../../services/arcgisAuth";
import Textarea from "../../ui/Textarea";
import Heading from "../../ui/Heading";

function CreateCostTrackerForm({ costTrackerToEdit = {}, onCloseModal }) {
  const { isCreating, addCostTracker } = useCreateCostTracker();
  const { isEditing, editCostTracker } = useEditCostTracker();

  const [userInfo, setUserInfo] = useState(null);

  const [selectedWorkType, setSelectedWorkType] = useState(
    costTrackerToEdit.work_type || ""
  );

  const { id: editId, ...editValues } = costTrackerToEdit;
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState, setValue } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;

  const isWorking = isCreating || isEditing;

  function onSubmit(data) {
    if (isEditSession) {
      editCostTracker(
        { id: editId, updates: data },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        }
      );
    } else {
      addCostTracker(data, {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      });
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
  }, [onCloseModal]);

  // set value for hidden data
  useEffect(() => {
    // fetch user info once when the component mounts
    fetchUserInfo(setUserInfo);
  }, []);

  useEffect(() => {
    if (userInfo) {
      const creatorValue = userInfo?.username || "Unknown User";
      setValue("Recorded_By", creatorValue);
    }
  }, [setValue, userInfo]);

  // handle work type change
  const handleWorkTypeChange = (e) => {
    const newWorkType = e.target.value;
    console.log("Selected Work Type:", newWorkType);
    setSelectedWorkType(newWorkType);
    setValue("work_type", newWorkType);

    if (newWorkType !== "Traffic Management" && newWorkType !== "adHOC") {
      setValue("afp_value", "");
      setValue("contractor_value", "");
      setValue("sor_description", "");
    }
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <Heading as="h3">Cost Tracker Form</Heading>
      <ModalContent>
        <StyledForm type="costtracker-form">
          {/* Left Column */}
          <StyledCols>
            <FormRow label="Job Pack ID:" error={errors?.Job_Pack_ID?.message}>
              <Input
                type="text"
                id="Job_Pack_ID"
                disabled={isWorking}
                {...register("Job_Pack_ID", {
                  required: !isWorking && "Job Pack ID is required!",
                })}
              />
            </FormRow>

            <FormRow label="OLT Name:" error={errors?.OLT_Name?.message}>
              <Input
                type="text"
                id="OLT_Name"
                disabled={isWorking}
                maxLength={6}
                {...register("OLT_Name", {
                  required: !isWorking && "OLT Name is required!",
                  maxLength: {
                    value: 6,
                    message: "OLT Name must be 6 characters long!",
                  },
                })}
              />
            </FormRow>

            <FormRow
              label="License Number:"
              error={errors?.License_Number?.message}
            >
              <Input
                type="text"
                id="License_Number"
                disabled={isWorking}
                {...register("License_Number")}
              />
            </FormRow>

            <FormRow label="Uplift:" error={errors?.uplift?.message}>
              <Input
                type="text"
                id="uplift"
                disabled={isWorking}
                {...register("uplift")}
              />
            </FormRow>

            <FormRow label="SOR Code:" error={errors?.sor_code?.message}>
              <Input
                type="text"
                id="sor_code"
                disabled={isWorking}
                {...register("sor_code")}
              />
            </FormRow>
          </StyledCols>

          {/* Right Column */}
          <StyledCols>
            <FormRow label="Structure:" error={errors?.structure?.message}>
              <StyledSelectForm
                id="structure"
                disabled={isWorking}
                {...register("structure")}
              >
                <option value="">Select Structure...</option>
                {Object.entries(cost_tracker_structure).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>
            <FormRow
              label="Civil Status:"
              error={errors?.Job_Pack_Status?.message}
            >
              <StyledSelectForm
                id="Job_Pack_Status"
                disabled={isWorking}
                {...register("Job_Pack_Status")}
              >
                <option value="">Select Civil Status...</option>
                {Object.entries(civilStatusMap).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow
              label="License Status:"
              error={errors?.License_status?.message}
            >
              <StyledSelectForm
                id="License_status"
                disabled={isWorking}
                {...register("License_status")}
              >
                <option value="">Select License Status...</option>
                {Object.entries(vmk_license_status).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow label="Civils Crew:" error={errors?.Civils_Crew?.message}>
              <StyledSelectForm
                id="Civils_Crew"
                disabled={isWorking}
                {...register("Civils_Crew")}
              >
                <option value="">Select Civils Crew...</option>

                {Object.entries(vmk_civils_crew).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow label="Work Type:" error={errors?.work_type?.message}>
              <StyledSelectForm
                id="work_type"
                disabled={isWorking}
                {...register("work_type")}
                onChange={handleWorkTypeChange}
                value={selectedWorkType}
              >
                <option value="">Select Work Type...</option>

                {Object.entries(cost_tracker_work_type).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            {(selectedWorkType === "Traffic Management" ||
              selectedWorkType === "adHOC") && (
              <>
                <FormRow label="AFP Value:" error={errors?.afp_value?.message}>
                  <Input
                    type="text"
                    id="afp_value"
                    disabled={isWorking}
                    {...register("afp_value", {
                      required:
                        (selectedWorkType === "Traffic Management" ||
                          selectedWorkType === "adHOC") &&
                        !isWorking &&
                        "AFP Value is required for this Work Type!",
                    })}
                  />
                </FormRow>

                <FormRow
                  label="Contractor Value:"
                  error={errors?.contractor_value?.message}
                >
                  <Input
                    type="text"
                    id="contractor_value"
                    disabled={isWorking}
                    {...register("contractor_value", {
                      required:
                        (selectedWorkType === "Traffic Management" ||
                          selectedWorkType === "adHOC") &&
                        !isWorking &&
                        "Contractor Value is required for this Work Type!",
                    })}
                  />
                </FormRow>

                <FormRow
                  label="Work Description"
                  error={errors?.sor_description?.message}
                >
                  <Textarea
                    type="text"
                    id="sor_description"
                    disabled={isWorking}
                    {...register("sor_description")}
                  />
                </FormRow>
              </>
            )}
          </StyledCols>
        </StyledForm>
        <div>
          {/***************************************HIDDEN FIELDS*******************************************/}
          <Input
            type="hidden"
            id="Recorded_By"
            {...register("Recorded_By", {
              setValueAs: (value) => (value === "" ? null : value),
            })}
          />
          <Input
            type="hidden"
            id="Recorded_Date"
            value={new Date().toISOString()}
            {...register("Recorded_Date", {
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
            {isEditSession ? "Save Cost Tracker" : "Add Cost Tracker"}
          </Button>
        </FormRow>
      </StyledColControl>
    </Form>
  );
}

export default CreateCostTrackerForm;
