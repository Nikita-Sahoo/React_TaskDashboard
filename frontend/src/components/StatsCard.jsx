import React from "react";

const StatsCard = ({ title, value, icon, color, borderColor }) => {
  return (
    <div className={`bg-white rounded-xl p-5 border ${borderColor} shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 rounded-lg ${color.split(' ')[0]} ${borderColor} border`}>
          <span className="text-xl">{icon}</span>
        </div>
        <span className="text-2xl font-bold text-slate-800">{value}</span>
      </div>
      <h3 className="text-slate-600 font-medium">{title}</h3>
      <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color.split(' ')[0].replace('bg-', 'bg-').replace('/10', '')} rounded-full`}
          style={{ width: `${Math.min(value * 4, 100)}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StatsCard;