import { useEffect, useState, useRef } from "react";

import {
  civilStatusMap,
  cost_tracker_structure,
  cost_tracker_work_type,
  vmk_civils_crew,
  vmk_commercial_status,
  vmk_license_status,
  vmk_uplift,
} from "../../data/data-vm-mapping";
import { StyledLink } from "./CostTrackerStyles";
import { EditableDiv, Input, Select, Textarea } from "./EditableCellStyle";
import {
  formatGlobalIDToLowerCaseWithoutBracket,
  processSorCode,
} from "../../utils/helpers";
import { setGetDisplayValue, setGetSelectValue } from "../../utils/selectUtils";

const structureToUrlMap = {
  "Fibre Duct": "fibre_ducts",
  Blockage: "blockages",
  Chamber: "chambers",
};

function EditableCell({ getValue, row, column, table }) {
  const initialValue = getValue();
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);
  const textareaRef = useRef(null);

  const isEditableField =
    ["contractor_value", "afp_value"].includes(column.id) &&
    row.original.sor_code === "Additional Cost";

  // Column Configurations
  const COLUMN_CONFIG = {
    Job_Pack_Status: {
      component: "select",
      options: civilStatusMap,
      placeholder: "Select Civil Status",
      getDisplayValue: setGetDisplayValue("Select Civil Status"),
      getSelectValue: setGetSelectValue(),
    },
    structure: {
      component: "select",
      options: cost_tracker_structure,
      placeholder: "Select Structure",
      getDisplayValue: setGetDisplayValue("Select Structure"),
      getSelectValue: setGetSelectValue(),
    },
    uplift: {
      component: "select",
      options: vmk_uplift,
      placeholder: "Select Uplift",
      getDisplayValue: setGetDisplayValue("Select Uplift"),
      getSelectValue: setGetSelectValue(),
    },
    License_status: {
      component: "select",
      options: vmk_license_status,
      placeholder: "Select License Status",
      getDisplayValue: (value, options) => {
        const normalizedValue = value?.trim() || "";
        const initialKey =
          Object.keys(options).find((key) => options[key] === value) || "";
        const validLabels = Object.values(options);
        return validLabels.includes(normalizedValue)
          ? normalizedValue
          : initialKey && options[initialKey]
          ? options[initialKey]
          : "Select License Status";
      },
      getSelectValue: (value, options) => {
        const normalizedValue = value?.trim() || "";
        const validLabels = Object.values(options);
        return validLabels.includes(normalizedValue)
          ? normalizedValue
          : validLabels.includes(value)
          ? value
          : "";
      },
    },
    work_type: {
      component: "select",
      options: cost_tracker_work_type,
      placeholder: "Select Work Type",
      getDisplayValue: setGetDisplayValue("Select Work Type"),
      getSelectValue: setGetSelectValue(),
    },
    Civils_Crew: {
      component: "select",
      options: vmk_civils_crew,
      placeholder: "Select Crew",
      getDisplayValue: setGetDisplayValue("Select Crews"),
      getSelectValue: setGetSelectValue(),
    },
    commercial_status: {
      component: "select",
      options: vmk_commercial_status,
      placeholder: "Select status",
      transformValue: (value) => Number(value),
      getDisplayValue: (value, options) => options[value] ?? "Select status",
      getSelectValue: (value) => value ?? "",
    },
    comments: {
      component: "textarea",
      placeholder: "Enter Comments...",
      getDisplayValue: (value) => value ?? "-",
    },
    sor_code: {
      component: "input",
      transformValue: (value) => value.trim(),
      getDisplayValue: processSorCode,
      getInputValue: processSorCode,
    },
    Job_Pack_ID: {
      component: "input",
      getDisplayValue: (value) => {
        if (!value) return "-";

        const structure = row.original.structure;
        const formGlobalID = formatGlobalIDToLowerCaseWithoutBracket(
          row.original.form_globalid
        );
        const urlPath = structureToUrlMap[structure] || "civils?job_pack_id=";

        return (
          <StyledLink
            to={`/${urlPath}/${value}?globalid=${formGlobalID}&autoExpand=true`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {value}
          </StyledLink>
        );
      },
    },
    Quantity_Summary: {
      component: "input",
      inputType: "number",
      getDisplayValue: (value) => {
        const numericVal = Number(value);
        return !isNaN(numericVal) && value !== null && value !== undefined
          ? numericVal.toFixed(2)
          : "0.00";
      },
    },
    contractor_value: {
      component: "input",
      inputType: "number",
      getDisplayValue: (value) => {
        const numericVal = Number(value);
        return !isNaN(numericVal) && value !== null && value !== undefined
          ? numericVal.toFixed(2)
          : "0.00";
      },
    },
    afp_value: {
      component: "input",
      inputType: "number",
      getDisplayValue: (value) => {
        const numericVal = Number(value);
        return !isNaN(numericVal) && value !== null && value !== undefined
          ? numericVal.toFixed(2)
          : "0.00";
      },
    },
  };

  // Reusable Form Components
  const FormComponents = {
    input: ({
      value,
      onChange,
      onBlur,
      onKeyDown,
      inputType,
      getInputValue,
      autoFocus,
    }) => (
      <Input
        type={inputType || "text"}
        value={getInputValue ? getInputValue(value) : value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        autoFocus={autoFocus}
      />
    ),
    textarea: ({
      value,
      onChange,
      onBlur,
      onKeyDown,
      textareaRef,
      placeholder,
      autoFocus,
    }) => (
      <Textarea
        ref={textareaRef}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
      />
    ),
    select: ({
      value,
      onChange,
      onBlur,
      onKeyDown,
      options,
      placeholder,
      getSelectValue,
      columnId,
      autoFocus,
    }) => (
      <Select
        value={getSelectValue ? getSelectValue(value, options) : value || ""}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        autoFocus={autoFocus}
      >
        <option value="">{placeholder}</option>
        {Object.entries(options).map(([code, label]) => (
          <option
            key={code}
            value={columnId === "commercial_status" ? code : label}
          >
            {label}
          </option>
        ))}
      </Select>
    ),
  };

  const config = COLUMN_CONFIG[column.id] || {
    component: "input",
    getDisplayValue: (value) => value ?? "-",
  };

  // Sync state with external changes
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  // Adjust Textarea height
  useEffect(() => {
    if (isEditing && column.id === "comments" && textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;

      // ensure cursor stays at the end if autoFocus is true (fix for the right to left typing only in textarea)
      if (document.activeElement === textarea) {
        const length = textarea.value.length;
        textarea.setSelectionRange(length, length);
      }
    }
  }, [isEditing, value, column.id]);

  // Event Handlers
  const handleEditStart = () => {
    if (
      ["contractor_value", "afp_value"].includes(column.id) &&
      !isEditableField
    ) {
      return; // Prevent editing if not allowed
    }
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    const finalValue = column.id === "sor_code" ? value.trim() : value;
    if (finalValue !== initialValue) {
      table.options.meta?.updateData(row.id, column.id, finalValue);
    }
  };

  const handleCancel = () => {
    setValue(initialValue);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    let newValue = e.target.value;
    if (config.inputType === "number") {
      newValue = newValue === "" ? "" : Number(newValue);
      if (isNaN(newValue) && newValue !== "") return;
    } else if (config.transformValue) {
      newValue = config.transformValue(newValue);
    }
    setValue(newValue);
    if (config.component === "select") {
      setIsEditing(false);
      if (newValue !== initialValue) {
        table.options.meta?.updateData(row.id, column.id, newValue);
      }
    }
    if (column.id === "comments" && textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  // Render Logic
  if (isEditing) {
    const FormComponent = FormComponents[config.component];
    return (
      <FormComponent
        value={value}
        onChange={handleChange}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        inputType={config.inputType}
        options={config.options}
        placeholder={config.placeholder}
        textareaRef={textareaRef}
        getInputValue={config.getInputValue}
        getSelectValue={config.getSelectValue}
        columnId={column.id}
        autoFocus
      />
    );
  }

  return (
    <EditableDiv
      onClick={handleEditStart}
      style={{
        minHeight:
          column.id === "comments" && value && textareaRef.current
            ? `${textareaRef.current.scrollHeight}px`
            : "2rem",
        cursor: isEditableField ? "pointer" : "default",
      }}
    >
      {config.getDisplayValue(value, config.options)}
    </EditableDiv>
  );
}

export default EditableCell;
