import { useState, useRef } from "react";

function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [saving, setSaving] = useState(false);
  const submittingRef = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (submittingRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const taskData = {
      title: formData.get("title"),
      description: formData.get("description"),
      status: formData.get("status"),
      priority: formData.get("priority"),
      dueDate: formData.get("dueDate") || null,
    };

    submittingRef.current = true;
    setSaving(true);

    try {
      const success = await onSubmit(taskData);

      if (success) {
        form.reset();
      }
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>

      <input
        name="title"
        type="text"
        placeholder="Enter task title"
        defaultValue={editingTask?.title || ""}
        required
      />

      <textarea
        name="description"
        placeholder="Enter task description"
        defaultValue={editingTask?.description || ""}
      />

      <select name="status" defaultValue={editingTask?.status || "Pending"}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <select name="priority" defaultValue={editingTask?.priority || "Medium"}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        name="dueDate"
        type="date"
        defaultValue={editingTask?.dueDate?.slice(0, 10) || ""}
      />

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : editingTask
            ? "Update Task"
            : "Add Task"}
        </button>

        {editingTask && (
          <button type="button" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;