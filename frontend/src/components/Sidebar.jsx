import { NavLink } from "react-router-dom";
import { FiGrid, FiCheckSquare, FiBarChart2, FiSettings, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useState } from "react";

const Sidebar = ({ onCollapseChange, collapsed: propCollapsed }) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  
  // Use prop if provided, otherwise use internal state
  const collapsed = propCollapsed !== undefined ? propCollapsed : internalCollapsed;
  
  const handleCollapse = () => {
    const newCollapsedState = !collapsed;
    if (propCollapsed === undefined) {
      setInternalCollapsed(newCollapsedState);
    }
    if (onCollapseChange) {
      onCollapseChange(newCollapsedState);
    }
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-4 px-5 py-3.5 rounded-lg text-[15px] font-medium transition-all duration-200
     ${isActive
       ? "bg-sky-500/20 text-sky-400 border-l-4 border-sky-400 shadow-lg shadow-sky-500/10"
       : "text-slate-300 hover:bg-slate-800/70 hover:text-white hover:translate-x-1"
     }`;

  return (
    <aside
      className={`h-screen bg-slate-900 border-r border-slate-800 flex flex-col
      ${collapsed ? "w-[88px]" : "w-[280px]"} transition-all duration-300`}>
      
      {/* Header with better spacing */}
      <div className="flex items-center justify-between px-5 py-6 border-b border-slate-800/50">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-[22px] font-bold text-sky-400 tracking-tight">Task Dashboard</h1>
              <p className="text-xs text-slate-400 mt-0.5">Manage your tasks efficiently</p>
            </div>
          </div>
        )}
        
        {collapsed && (
          <div className="mx-auto">
            <div className="h-10 w-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20">
              <span className="text-white font-bold text-lg">T</span>
            </div>
          </div>
        )}
        
        <button
          onClick={handleCollapse}
          className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-200 hover:scale-105 ml-2"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation with proper gaps */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="flex flex-col gap-5">
          <NavLink to="/" end className={linkClasses}>
            <div className="flex items-center justify-center h-6 w-6">
              <FiGrid size={20} />
            </div>
            {!collapsed && <span className="font-medium">Dashboard</span>}
          </NavLink>

          <NavLink to="/tasks" className={linkClasses}>
            <div className="flex items-center justify-center h-6 w-6">
              <FiCheckSquare size={20} />
            </div>
            {!collapsed && <span className="font-medium">Tasks</span>}
          </NavLink>

          <NavLink to="/analytics" className={linkClasses}>
            <div className="flex items-center justify-center h-6 w-6">
              <FiBarChart2 size={20} />
            </div>
            {!collapsed && <span className="font-medium">Analytics</span>}
          </NavLink>

          <NavLink to="/settings" className={linkClasses}>
            <div className="flex items-center justify-center h-6 w-6">
              <FiSettings size={20} />
            </div>
            {!collapsed && <span className="font-medium">Settings</span>}
          </NavLink>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;