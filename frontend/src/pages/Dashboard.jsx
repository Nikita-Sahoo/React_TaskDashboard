import React, { useState, useEffect } from "react";
import StatsCard from "../components/StatsCard";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import { FiPlus, FiFilter, FiRefreshCw } from "react-icons/fi";

const API_BASE_URL = "http://localhost:7000/api";

const Dashboard = () => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [refreshing, setRefreshing] = useState(false);
  
  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/tasks`);
      if (!response.ok) throw new Error("Failed to fetch tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setTasks([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchTasks();
  };

  // const handleTaskSubmit = async (taskData) => {
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/tasks`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(taskData),
  //     });
      
  //     if (!response.ok) throw new Error("Failed to create task");
      
  //     // Fetch updated tasks list
  //     await fetchTasks();
  //     setShowTaskForm(false);
  //   } catch (error) {
  //     console.error("Error creating task:", error);
  //     alert("Failed to create task. Please try again.");
  //   }
  // };

  // Calculate stats from tasks
  const calculateStats = () => {
    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter(task => task.status === "pending").length;
    const completedTasks = tasks.filter(task => task.status === "completed").length;
    const overdueTasks = tasks.filter(task => task.status === "overdue").length;

    return [
      {
        title: "Total Tasks",
        value: totalTasks,
        icon: "📋",
        color: "bg-blue-500/10 text-blue-400",
        borderColor: "border-blue-500/30",
      },
      {
        title: "Pending Tasks",
        value: pendingTasks,
        icon: "⏳",
        color: "bg-amber-500/10 text-amber-400",
        borderColor: "border-amber-500/30",
      },
      {
        title: "Completed Tasks",
        value: completedTasks,
        icon: "✅",
        color: "bg-emerald-500/10 text-emerald-400",
        borderColor: "border-emerald-500/30",
      },
      {
        title: "Overdue Tasks",
        value: overdueTasks,
        icon: "⚠️",
        color: "bg-rose-500/10 text-rose-400",
        borderColor: "border-rose-500/30",
      },
    ];
  };

  // Filter tasks based on selected status
  const filteredTasks = tasks.filter(task => {
    if (filterStatus === "all") return true;
    return task.status === filterStatus;
  });

  const stats = calculateStats();

  return (
    <div className="bg-slate-50 min-h-screen md:min-h-[85vh] mx-4 sm:mx-6 px-4 sm:px-6 py-6 sm:py-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row 
                    justify-between items-start sm:items-center 
                    mb-10 gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Track and manage your tasks efficiently
          </p>
        </div>

        {/* <div className="flex gap-3">
          
          
          <button
            onClick={() => setShowTaskForm(true)}
            className="flex items-center gap-2 
                     px-5 py-3 
                     bg-sky-500 text-white 
                     rounded-xl 
                     hover:bg-sky-600 
                     transition-all duration-200 
                     font-medium 
                     shadow-lg shadow-sky-500/20 
                     hover:shadow-sky-500/30"
          >
            <FiPlus size={18} />
            Add New Task
          </button>
        </div> */}
      </div>

      {/* Stats Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse">
              <div className="flex justify-between items-start mb-4">
                <div className="h-6 bg-slate-200 rounded w-24"></div>
                <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
              </div>
              <div className="h-8 bg-slate-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 
                      gap-6 lg:gap-8 
                      mb-12">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>
      )}

      {/* Task Filter and Title */}
      <div className="flex flex-col sm:flex-row 
                    justify-between items-start sm:items-center 
                    mb-8 gap-5">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">
            Recent Tasks
          </h2>
          {!loading && (
            <p className="text-slate-500 text-sm mt-1">
              Showing {filteredTasks.length} of {tasks.length} tasks
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-slate-500">
            <FiFilter size={16} />
            <span className="text-sm font-medium">Filter by:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {["all", "pending", "completed", "overdue"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
                  filterStatus === status
                    ? "bg-sky-500 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="mt-6">
        {loading ? (
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
            <p className="text-slate-500 mt-4">Loading tasks...</p>
          </div>
        ) : (
          <TaskList 
            tasks={filteredTasks}
            onTaskUpdate={fetchTasks}
          />
        )}
      </div>

      {/* Add/Edit Task Modal */}
      {showTaskForm && (
        <TaskForm
          onClose={() => setShowTaskForm(false)}
          onSubmit={handleTaskSubmit}
        />
      )}
    </div>
  );
};

export default Dashboard;