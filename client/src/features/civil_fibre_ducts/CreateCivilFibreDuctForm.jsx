import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Form, { StyledColControl, StyledCols, StyledForm } from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import { StyledSelectForm } from "../../ui/Select";
import Button from "../../ui/Button";

import { useCreateWayleave } from "./useCreateWayleave";
import { useEditFeature } from "../../services/useEditFeature";
import { ModalContent } from "../../ui/Modal";
import { civilStatusMap } from "../../data/data-vm-mapping";
import Textarea from "../../ui/Textarea";

function CreateCivilFibreDuctForm({
  fibreDuctToEdit = {},
  onCloseModal,
  oltName,
}) {
  const { isCreating, addWayleave } = useCreateWayleave();
  const { isEditing, editFeature } = useEditFeature("fibre_ducts", oltName);

  const { OBJECTID: editId, ...editValues } = fibreDuctToEdit;

  const isEditSession = Boolean(editId);
  //const isCreatingSession = !Boolean(editId);

  const { register, handleSubmit, reset, setValue, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;

  const isWorking = isCreating || isEditing;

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
    } else {
      addWayleave(data, {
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

    return function () {
      document.removeEventListener("keydown", callback);
    };
  }, [onCloseModal, setValue]);

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <h3>{`Fibre Duct Form - ${editId}`}</h3>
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
            {isEditSession ? "Save Fibre Duct" : "Add Fibre Duct"}
          </Button>
        </FormRow>
      </StyledColControl>
    </Form>
  );
}

export default CreateCivilFibreDuctForm;
