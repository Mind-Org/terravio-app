import { useState } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

function CustomMenu({ setEditorOpen, task, setCurrentTask, updateTask }) {
  const [formData, setFormData] = useState({
    text: task.task.text,
    start: task.task.start.toISOString().split("T")[0],
    end: task.task.end.toISOString().split("T")[0],
    comments: task.task.comments || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setCurrentTask({
      id: task.id,
      task: {
        ...task.task,
        [e.target.name]:
          e.target.name === "start" || e.target.name === "end"
            ? new Date(e.target.value)
            : e.target.value,
      },
    });
  };

  return (
    <Dialog open onClose={() => setEditorOpen(false)}>
      <DialogTitle>Edit Task: {task.task.text}</DialogTitle>
      <DialogContent>
        <TextField
          label="Job Pack ID"
          name="text"
          value={formData.text}
          onChange={handleChange}
          disabled
          fullWidth
          margin="dense"
        />
        <TextField
          label="Start Date"
          name="start"
          type="date"
          value={formData.start}
          onChange={handleChange}
          fullWidth
          margin="dense"
        />
        <TextField
          label="End Date"
          name="end"
          type="date"
          value={formData.end}
          onChange={handleChange}
          fullWidth
          margin="dense"
        />
        <TextField
          label="Comments"
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          multiline
          rows={4}
          fullWidth
          margin="dense"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setEditorOpen(false)}>Cancel</Button>
        <Button onClick={updateTask} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CustomMenu;
