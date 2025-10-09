// Function to calculate duration in days between two timestamps
export const calculateDuration = (start, end) => {
  if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) {
    return 1; // Return 1 for invalid dates (minimum duration)
  }

  // Normalize dates to midnight to avoid time zone issues
  const startDate = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  );
  const endDate = new Date(end.getFullYear(), end.getMonth(), end.getDate());

  const msPerDay = 24 * 60 * 60 * 1000;
  const daysDifference = Math.round((endDate - startDate) / msPerDay);

  // Add 1 to make it inclusive (same day = 1 day, next day = 2 days, etc.)
  return Math.max(1, daysDifference + 1);
};

// Helper function to normalize task dates for Gantt display
export const normalizeTaskDates = (startDate, endDate) => {
  const start = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate()
  );
  // Always set end date to the end of the day for proper bar rendering
  const end = new Date(
    endDate.getFullYear(),
    endDate.getMonth(),
    endDate.getDate(),
    23,
    59,
    59,
    999
  );

  return { start, end };
};

export function TransformGanttData(vmkDataTasks, domainMappings = {}) {
  // Early return for invalid input
  if (!vmkDataTasks || !Array.isArray(vmkDataTasks)) {
    console.warn("Invalid or empty vmkDataTasks provided");
    return { tasks: [], links: [], columns: [], scales: [], editorShape: [] };
  }

  // Access job_pack_id_status mappings
  const statusMappings = domainMappings.job_pack_id_status || {};

  // Group tasks by civils_crew
  const crewMap = vmkDataTasks.reduce((acc, task) => {
    const crew = task.civils_crew || "Unassigned";
    acc[crew] = acc[crew] || [];
    acc[crew].push(task);
    return acc;
  }, {});

  const tasks = [];
  let crewId = 1; // Start crew IDs from 1

  // Process each civils_crew as a parent task
  Object.keys(crewMap).forEach((crew) => {
    const currentCrewId = crewId++;
    const crewTasks = crewMap[crew];

    // Filter valid tasks with dates and FID
    const validCrewTasks = crewTasks.filter((task) => {
      if (!task.FID) {
        console.warn(
          `Skipping task with missing FID: ${task.job_pack_id_number}`
        );
        return false;
      }
      const start = new Date(task.scheduled_start_date);
      const end = new Date(task.scheduled_finish_date);
      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        console.warn(
          `Skipping task with invalid dates: ${task.job_pack_id_number}`
        );
        return false;
      }

      // Include tasks with job_pack_id_status of 9 (Complete), 5 (Works Scheduled), or 7 (WIP)
      if (!["9", "5", "7"].includes(task.job_pack_id_status)) {
        return false;
      }

      return true;
    });

    if (validCrewTasks.length === 0) {
      //console.warn(`No valid tasks for crew: ${crew}`);
      return;
    }

    // Calculate parent task start, end, and duration
    const crewStart = Math.min(
      ...validCrewTasks.map((task) =>
        new Date(task.scheduled_start_date).getTime()
      )
    );
    const crewEnd = Math.max(
      ...validCrewTasks.map((task) =>
        new Date(task.scheduled_finish_date).getTime()
      )
    );
    const rawStartDate = new Date(crewStart);
    const rawEndDate = new Date(crewEnd);
    const duration = calculateDuration(rawStartDate, rawEndDate);

    // Normalize parent task dates
    const { start: startDate, end: endDate } = normalizeTaskDates(
      rawStartDate,
      rawEndDate
    );

    // Create parent task (summary)
    tasks.push({
      id: currentCrewId,
      text: crew,
      type: "summary",
      open: true,
      start: startDate,
      end: endDate,
      duration: duration,
    });

    // Create child tasks
    validCrewTasks.forEach((task) => {
      const rawStartDate = new Date(task.scheduled_start_date);
      const rawEndDate = new Date(task.scheduled_finish_date);
      const duration = calculateDuration(rawStartDate, rawEndDate);

      // Normalize dates for proper Gantt display
      const { start: startDate, end: endDate } = normalizeTaskDates(
        rawStartDate,
        rawEndDate
      );

      // Map the numeric job_pack_id_status to its human-readable label
      const statusLabel = statusMappings[task.job_pack_id_status] || "Unknown";

      tasks.push({
        id: task.FID, // Use ArcGIS FID as task ID
        parent: currentCrewId,
        text: task.job_pack_id_number || "Unnamed Task",
        job_pack_id_status: statusLabel,
        type: "task",
        start: startDate,
        end: endDate,
        duration: duration,
        label: statusLabel,
        comments: task.comments || "",
      });
    });
  });

  // Define columns for the tasks tree
  const columns = [
    { id: "text", header: "Civils Crew", width: 200 },
    {
      id: "job_pack_id_status",
      header: "Civils Status",
      align: "center",
    },
    {
      id: "start",
      header: "Start Date",
      align: "center",
      width: 90,
      format: (date) =>
        date && !isNaN(date.getTime()) ? date.toLocaleDateString() : "-",
    },
    {
      id: "end",
      header: "End Date",
      align: "center",
      width: 90,
      format: (date) =>
        date && !isNaN(date.getTime()) ? date.toLocaleDateString() : "-",
    },
    {
      id: "duration",
      header: "Duration",
      align: "center",
      width: 80,
      format: (value) => (value != null ? `${value} days` : "-"),
    },
    {
      id: "action",
      header: "",
      width: 1,
      align: "center",
    },
  ];

  // Define editor shape for task editing
  const editorShape = [
    {
      key: "text",
      type: "text",
      label: "Job Pack ID",
      config: {
        placeholder: "job_pack_id_number",
        focus: true,
        disabled: true,
      },
    },
    {
      key: "job_pack_id_status",
      type: "text",
      label: "Civils Status",
      config: {
        placeholder: "job_pack_id_status",
        focus: true,
        disabled: true,
      },
    },
    {
      key: "start",
      type: "date",
      label: "Start date",
    },
    {
      key: "end",
      type: "date",
      label: "End date",
    },
    {
      key: "comments",
      type: "textarea",
      label: "Comments",
      config: {
        placeholder: "Comments",
      },
    },
  ];

  // Define time scales
  const dayStyle = {
    css: {
      backgroundColor: "#1e90ff",
      color: "#fff",
      fontSize: "1.2rem",
      fontWeight: 500,
    },
  };

  const scales = [
    { unit: "month", step: 1, format: "MMMM yyyy" },
    { unit: "day", step: 1, format: "d", css: dayStyle },
  ];

  // Links (optional)
  const links = [];

  return {
    tasks,
    links,
    columns,
    scales,
    editorShape,
  };
}
