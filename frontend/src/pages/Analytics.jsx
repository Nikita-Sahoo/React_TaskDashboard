import React from "react";
import { FiTrendingUp, FiTrendingDown, FiUsers, FiActivity } from "react-icons/fi";

const Analytics = () => {
  const analyticsData = [
    { title: "Productivity Score", value: "78%", change: "+5%", icon: <FiTrendingUp />, color: "text-emerald-500" },
    { title: "Tasks Completed", value: "124", change: "+12%", icon: <FiActivity />, color: "text-sky-500" },
    { title: "Avg. Completion Time", value: "2.4 days", change: "-0.5 days", icon: <FiTrendingDown />, color: "text-amber-500" },
    { title: "Active Projects", value: "8", change: "+2", icon: <FiUsers />, color: "text-purple-500" },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Analytics Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Track your performance and productivity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {analyticsData.map((item, index) => (
          <div key={index} className="bg-white rounded-xl p-5 border border-slate-200 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-lg ${item.color.replace('text-', 'bg-')}/10`}>
                <div className={item.color}>{item.icon}</div>
              </div>
              <span className="text-2xl font-bold text-slate-800">{item.value}</span>
            </div>
            <h3 className="text-slate-600 font-medium mb-1">{item.title}</h3>
            <div className={`text-sm ${item.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
              {item.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder for charts */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Productivity Trends</h2>
        <div className="h-64 flex items-center justify-center text-slate-400">
          Chart visualization area
        </div>
      </div>
    </div>
  );
};

export default Analytics;