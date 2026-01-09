import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
      <div className="flex min-h-screen bg-slate-50">
        {/* Fixed Sidebar */}
        <div className="fixed left-0 top-0 h-screen z-50">
          <Sidebar 
            onCollapseChange={setSidebarCollapsed}
            collapsed={sidebarCollapsed}
          />
        </div>

        {/* Main Content Area - Dynamic width based on sidebar state */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'ml-[88px]' : 'ml-[280px]'
        }`}>
          {/* Fixed Header - Dynamic width */}
          <div className={`fixed top-0 right-0 z-40 transition-all duration-300 ${
            sidebarCollapsed ? 'left-[88px]' : 'left-[280px]'
          }`}>
            <Header />
          </div>

          {/* Scrollable Main Content - Offset for header */}
          <main className={`flex-1 overflow-y-auto transition-all duration-300 mt-16`}>
            <Routes>
              <Route path="/" element={<Dashboard sidebarCollapsed={sidebarCollapsed} />} />
              <Route path="/tasks" element={<Tasks sidebarCollapsed={sidebarCollapsed} />} />
              <Route path="/analytics" element={<Analytics sidebarCollapsed={sidebarCollapsed} />} />
              <Route path="/settings" element={<Settings sidebarCollapsed={sidebarCollapsed} />} />
            </Routes>
          </main>
        </div>
      </div>
  );
}

export default App;