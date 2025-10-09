import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Form, { StyledColControl, StyledCols, StyledForm } from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import { StyledSelectForm } from "../../ui/Select";
import Button from "../../ui/Button";

import { useEditFeature } from "../../services/useEditFeature";
import { ModalContent } from "../../ui/Modal";
import { civilStatusMap } from "../../data/data-vm-mapping";
import Textarea from "../../ui/Textarea";

function CreateCivilBlockageForm({
  blockageToEdit = {},
  onCloseModal,
  oltName,
}) {
  const { isEditing, editFeature } = useEditFeature("blockages", oltName);

  const { OBJECTID: editId, ...editValues } = blockageToEdit;

  const isEditSession = Boolean(editId);
  //const isCreatingSession = !Boolean(editId);

  const { register, handleSubmit, reset, setValue, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;

  const isWorking = isEditing;

  function onSubmit(data) {
    if (isEditSession) {
      editFeature(
        { id: editId, updates: data },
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

    return function () {
      document.removeEventListener("keydown", callback);
    };
  }, [onCloseModal, setValue]);

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <h3>{`Blockage Form - ${editId}`}</h3>
      <ModalContent>
        <StyledForm>
          {/* -----------------------------------LEFT COLUMN----------------------------------------- */}
          <StyledCols>
            <FormRow
              label="Civil Status"
              error={errors?.civils_status?.message}
            >
              <StyledSelectForm
                id="civils_status"
                disabled={isWorking}
                {...register("civils_status")}
              >
                {Object.entries(civilStatusMap).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </StyledSelectForm>
            </FormRow>

            <FormRow label="Comments" error={errors?.comments?.message}>
              <Textarea
                type="text"
                id="comments"
                disabled={isWorking}
                {...register("comments")}
              />
            </FormRow>
          </StyledCols>
        </StyledForm>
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
            {isEditSession ? "Save Blockages" : "Add Blockages"}
          </Button>
        </FormRow>
      </StyledColControl>
    </Form>
  );
}

export default CreateCivilBlockageForm;
