import React, { useState } from "react";
import { FiCheck, FiEdit2, FiTrash2, FiCalendar, FiFlag, FiX } from "react-icons/fi";

const API_BASE_URL = "http://localhost:7000/api";

const TaskCard = ({ task, viewMode, onTaskUpdate, onTaskDelete, isDeleting }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState({ 
    title: task.title || "",
    description: task.description || "",
    priority: task.priority || "medium",
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : ""
  });
  const [loading, setLoading] = useState(false);

  const statusColors = {
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
    overdue: "bg-rose-100 text-rose-800 border-rose-200",
  };

  const priorityColors = {
    high: "bg-rose-500",
    medium: "bg-amber-500",
    low: "bg-sky-500",
  };

  const handleUpdateTask = async (updates) => {
    try {
      setLoading(true);
      const taskId = task.id || task._id;
      const response = await fetch(`${API_BASE_URL}/task/${taskId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) throw new Error("Failed to update task");
      
      onTaskUpdate(); // Refresh the task list
      if (isEditing) setIsEditing(false);
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Failed to update task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await handleUpdateTask(editedTask);
  };

  const handleComplete = () => {
    handleUpdateTask({ status: "completed" });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedTask({ 
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "medium",
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : ""
    });
  };

  const taskId = task.id || task._id;
  const taskStatus = task?.status || "pending";
  const taskPriority = task?.priority || "medium";
  const taskDueDate = task?.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No date";

  return (
    <div className={`bg-white rounded-lg border border-slate-200 p-4 hover:border-slate-300 hover:shadow-md transition-all duration-200 ${
      viewMode === "list" ? "flex items-center justify-between" : ""
    } ${isDeleting ? "opacity-50" : ""}`}>
      
      {isEditing ? (
        // EDIT FORM
        <form onSubmit={handleSave} className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-800">Edit Task</h3>
            <button
              type="button"
              onClick={handleCancelEdit}
              className="p-1 text-slate-400 hover:text-slate-600"
            >
              <FiX size={18} />
            </button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={editedTask.title}
              onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Task title"
              required
              disabled={loading}/>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description *
            </label>
            <textarea
              value={editedTask.description}
              onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              rows="2"
              placeholder="Task description"
              required
              disabled={loading}/>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Priority
              </label>
              <select
                value={editedTask.priority}
                onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                disabled={loading}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Due Date *
              </label>
              <input
                type="date"
                value={editedTask.dueDate}
                onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                required
                disabled={loading}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
          
          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={handleCancelEdit}
              disabled={loading}
              className="flex-1 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        // TASK DISPLAY VIEW
        <>
          <div className={viewMode === "list" ? "flex-1" : ""}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-slate-800 text-lg">{task?.title || "Untitled Task"}</h3>
              <div className="flex items-center gap-2">
                <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[taskStatus]}`}>
                  {taskStatus.charAt(0).toUpperCase() + taskStatus.slice(1)}
                </div>
                <div className={`w-2 h-2 rounded-full ${priorityColors[taskPriority]}`}></div>
              </div>
            </div>
            
            <p className="text-slate-600 text-sm mb-4">{task?.description || "No description"}</p>
            
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <FiCalendar size={14} />
                <span>{taskDueDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiFlag size={14} />
                <span className="capitalize">{taskPriority} priority</span>
              </div>
            </div>
          </div>

          <div className={`flex items-center gap-2 mt-4 ${viewMode === "list" ? "ml-4" : ""}`}>
            {taskStatus !== "completed" ? (
              <button
                onClick={handleComplete}
                disabled={loading || isDeleting}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors disabled:opacity-50"
                title="Mark as complete"
              >
                <FiCheck size={16} />
                <span className="text-sm font-medium">Complete</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                <FiCheck size={16} />
                <span className="text-sm font-medium">Completed</span>
              </div>
            )}
            
            {taskStatus !== "completed" && (
              <button
                onClick={() => setIsEditing(true)}
                disabled={loading || isDeleting}
                className="p-2 text-slate-600 hover:text-sky-500 hover:bg-sky-50 rounded-lg transition-colors disabled:opacity-50"
                title="Edit task"
              >
                <FiEdit2 size={16} />
              </button>
            )}
            
            <button
              onClick={() => onTaskDelete(taskId)}
              disabled={loading || isDeleting}
              className="p-2 text-slate-600 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50"
              title="Delete task"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard; 