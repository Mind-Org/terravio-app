import { createGlobalStyle } from "styled-components";

// Shared status styles for both wx-cell and wx-bar wx-task
const statusStyles = {
  work_raised: "var(--color-yellow-pure)", // Status ID 1
  pending_supervisor_review: "var(--color-orange-900)", // Status ID 2
  pending_license_approval: "var(--color-yellow-300)", // Status ID 3
  ready_to_proceed: "var(--color-blue-700)", // Status ID 4
  works_scheduled: "var(--color-terravio-900)", // Status ID 5
  on_hold: "var(--color-grey-400)", // Status ID 6
  wip: "var(--color-indigo-800)", // Status ID 7
  complete_pending_reinstatement: "var(--color-green-400)", // Status ID 8
  complete: "var(--color-green-pure)", // Status ID 9
  works_entegro_rejected: "var(--color-red-pure)", // Status ID 11
  works_entegro_approved_as_submitted: "var(--color-blue-300)", // Status ID 12
  works_entegro_approved_adjusted_measure: "var(--color-violet-pure)", // Status ID 13
  works_vm_rejected: "var(--color-red-700)", // Status ID 14
  works_vm_approved: "var(--color-pink-pure)", // Status ID 15
  commercially_approved: "var(--color-brown-pure)", // Status ID 16
  cancelled: "var(--color-grey-600)", // Status ID 17
  wayleave_required: "var(--color-grey-500)", // Status ID 18
  wayleave_secured: "var(--color-green-500)", // Status ID 19
  wayleave_rejected: "var(--color-red-pure)", // Status ID 20
};

// Generate CSS for status classes with explicit selectors
const statusClasses = Object.keys(statusStyles)
  .map(
    (status) => `
    div.wx-cell[data-col-id="job_pack_id_status"].${status},
    div.wx-bar.wx-task.${status} {
      background-color: ${statusStyles[status]};
    }
  `
  )
  .join("\n");

export const GlobalGanttStyles = createGlobalStyle`
  div.wx-cell[data-col-id='job_pack_id_status'] {
    height: 38px;
    line-height: 38px;
    border-bottom: var(--wx-table-cell-border);
    text-align: center;
    font-weight: 500;
    color: white; /* Default text color for contrast */
  }

  /* Status-specific styles for wx-cell and wx-bar wx-task */
  ${statusClasses}
`;
