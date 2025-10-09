import { useEffect, useMemo, useRef, useState } from "react";
import { Gantt, Willow } from "wx-react-gantt";
import "wx-react-gantt/dist/gantt.css";
import { useCivilSchedule } from "./useCivilSchedule";
import { useUpdateCivilSchedule } from "./useUpdateCivilSchedule";
import { Message, ReportContainer } from "../../styles/ReportStyles";
import toast from "react-hot-toast";
import isEqual from "lodash/isEqual";
import { debounce } from "lodash";
import {
  TransformGanttData,
  calculateDuration,
  normalizeTaskDates,
} from "./transformGanttData";
import { useDomainMappings } from "../../services/useDomainMap";
import { GlobalGanttStyles } from "../../styles/GanttStyles";

function CivilScheduleGanttChart({ jobPackId }) {
  const { civilSchedule, isLoadingCivilSchedule, error } = useCivilSchedule({
    jobPackId,
  });

  const { updateTask, isUpdating } = useUpdateCivilSchedule(jobPackId);
  const [allTasks, setAllTasks] = useState([]);
  const prevTasksRef = useRef([]);
  const initialTaskRef = useRef(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const apiRef = useRef();

  const { domainMappings } = useDomainMappings(3);

  const ganttData = useMemo(() => {
    if (!civilSchedule || !Array.isArray(civilSchedule)) {
      return { tasks: [], links: [], columns: [], scales: [], editorShape: [] };
    }

    return TransformGanttData(civilSchedule, domainMappings);
  }, [civilSchedule, domainMappings]);

  const { tasks, columns, scales, links, editorShape } = ganttData;

  useEffect(() => {
    if (!isEqual(tasks, prevTasksRef.current)) {
      setAllTasks(tasks);
      prevTasksRef.current = tasks;
    }
  }, [tasks]);

  if (isLoadingCivilSchedule) {
    return <Message>Loading Gantt Chart...</Message>;
  }
  if (error) {
    return <Message error>Error loading data: {error.message}</Message>;
  }
  if (!tasks.length) {
    return <Message>No valid data available for the Gantt chart.</Message>;
  }

  const updateParentTasks = (tasks, updatedTask) => {
    const parentIds = new Set(
      tasks.filter((t) => t.id === updatedTask.id).map((t) => t.parent)
    );
    return tasks.map((task) => {
      if (!parentIds.has(task.id) || task.type !== "summary") return task;
      const childTasks = tasks.filter(
        (t) => t.parent === task.id && t.type === "task"
      );
      if (childTasks.length === 0) return task;
      const start = Math.min(...childTasks.map((t) => t.start.getTime()));
      const end = Math.max(...childTasks.map((t) => t.end.getTime()));
      const { start: normalizedStart, end: normalizedEnd } = normalizeTaskDates(
        new Date(start),
        new Date(end)
      );
      return {
        ...task,
        start: normalizedStart,
        end: normalizedEnd,
        duration: calculateDuration(normalizedStart, normalizedEnd),
      };
    });
  };

  const debouncedHandleTaskUpdate = debounce(async (updatedTask) => {
    if (!updatedTask || updatedTask.type !== "task") return;

    try {
      if (updatedTask.start > updatedTask.end) {
        toast.error("Start date must be before end date");
        return;
      }

      const startDate = new Date(
        updatedTask.start.getFullYear(),
        updatedTask.start.getMonth(),
        updatedTask.start.getDate()
      );
      const endDate = new Date(
        updatedTask.end.getFullYear(),
        updatedTask.end.getMonth(),
        updatedTask.end.getDate()
      );

      const updates = {
        scheduled_start_date: startDate.toISOString(),
        scheduled_finish_date: endDate.toISOString(),
        comments: updatedTask.comments || "",
      };

      await updateTask({
        id: updatedTask.id,
        updates,
      });

      setAllTasks((prevTasks) => {
        const updatedTasks = prevTasks.map((task) =>
          task.id === updatedTask.id ? { ...task, ...updatedTask } : task
        );
        return updateParentTasks(updatedTasks, updatedTask);
      });
    } catch (error) {
      console.error("Task update failed:", error);
      toast.error("Failed to update task");
    }
  }, 500);

  const init = (api) => {
    const observer = new MutationObserver(() => {
      const applyStatusClasses = () => {
        const statusElements = document.querySelectorAll(
          'div.wx-cell[data-col-id="job_pack_id_status"]'
        );
        const barElements = document.querySelectorAll("div.wx-bar.wx-task");

        statusElements.forEach((statusElement) => {
          const text = statusElement.innerHTML.trim();
          if (text) {
            const newClass = text.toLowerCase().replace(/[\s-]+/g, "_");
            statusElement.classList.add(newClass);

            const rowId = statusElement.getAttribute("data-row-id");
            const matchingBar = Array.from(barElements).find(
              (bar) => bar.getAttribute("data-id") === rowId
            );

            if (matchingBar) {
              matchingBar.classList.add(newClass);
            }
          }
        });
      };

      // Run initially
      applyStatusClasses();

      api.intercept("drag-task", (ev) => {
        if (typeof ev.top !== "undefined") return false;
        return true;
      });

      api.intercept("show-editor", (data) => {
        const task = api.getTask(data.id);
        if (task?.type === "summary") {
          return false;
        } else {
          initialTaskRef.current = { ...task };
          setIsEditorOpen(true);
          return true;
        }
      });

      api.on("update-task", (data) => {
        const updatedTask = api.getTask(data.id);
        if (!updatedTask) {
          console.warn(`Task with ID ${data.id} not found`);
          return;
        }

        const rawStartDate = new Date(
          updatedTask.start.getFullYear(),
          updatedTask.start.getMonth(),
          updatedTask.start.getDate()
        );
        const rawEndDate = new Date(
          updatedTask.end.getFullYear(),
          updatedTask.end.getMonth(),
          updatedTask.end.getDate()
        );

        if (rawStartDate > rawEndDate) {
          rawEndDate.setTime(rawStartDate.getTime());
        }

        const { start: normalizedStart, end: normalizedEnd } =
          normalizeTaskDates(rawStartDate, rawEndDate);
        updatedTask.start = normalizedStart;
        updatedTask.end = normalizedEnd;
        updatedTask.duration = calculateDuration(rawStartDate, rawEndDate);

        if (updatedTask.type === "task" && !isEditorOpen) {
          debouncedHandleTaskUpdate(updatedTask);
        }
      });

      api.intercept("hide-editor", () => {
        setIsEditorOpen(false);
        return true;
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  };

  return (
    <Willow>
      <GlobalGanttStyles />
      <ReportContainer type="container-gantt">
        <Gantt
          apiRef={apiRef}
          cellWidth={45}
          init={init}
          tasks={allTasks}
          links={links}
          scales={scales}
          columns={columns}
          zoom
          editorShape={editorShape}
          disabled={isUpdating}
        />
      </ReportContainer>
    </Willow>
  );
}

export default CivilScheduleGanttChart;
