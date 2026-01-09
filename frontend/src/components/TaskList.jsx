import React, { useState } from "react";
import TaskCard from "./TaskCard";
import { FiGrid, FiList } from "react-icons/fi";

const API_BASE_URL = "http://localhost:7000/api";

const TaskList = ({ tasks = [], onTaskUpdate }) => {
  const [viewMode, setViewMode] = useState("grid");
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  const handleTaskDelete = async (taskId) => {
    // Ask for confirmation before deleting
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setDeletingTaskId(taskId);
    
    try {
      const response = await fetch(`${API_BASE_URL}/task/${taskId}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to delete task");
      }
      
      // Show success message
      alert("Task deleted successfully!");
      
      // Refresh the task list
      onTaskUpdate();
      
    } catch (error) {
      console.error("Error deleting task:", error);
      alert(`Failed to delete task: ${error.message}`);
    } finally {
      setDeletingTaskId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      {/* View Mode Toggle */}
      <div className="p-4 border-b border-slate-100 flex justify-between items-center">
        <div className="text-sm text-slate-500">
          Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-sky-100 text-sky-500" : "text-slate-400 hover:bg-slate-100"}`}
          >
            <FiGrid size={18} />
          </button>
          <button 
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg ${viewMode === "list" ? "bg-sky-100 text-sky-500" : "text-slate-400 hover:bg-slate-100"}`}
          >
            <FiList size={18} />
          </button>
        </div>
      </div>

      {/* Tasks Grid/List */}
      <div className={`p-4 ${viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-4"}`}>
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id || task._id}
              task={task}
              viewMode={viewMode}
              onTaskUpdate={onTaskUpdate}
              onTaskDelete={() => handleTaskDelete(task.id || task._id)}
              isDeleting={deletingTaskId === (task.id || task._id)}
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <div className="text-slate-300 text-5xl mb-4">📭</div>
            <h3 className="text-slate-500 font-medium">No tasks found</h3>
            <p className="text-slate-400 text-sm mt-1">
              {tasks.length === 0 
                ? "Create your first task to get started" 
                : "Try changing your filters"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;