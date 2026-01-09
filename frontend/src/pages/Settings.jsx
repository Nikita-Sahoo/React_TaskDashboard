import React from "react";
import { FiMoon, FiBell, FiUser, FiShield } from "react-icons/fi";

const Settings = () => {
  const settingsSections = [
    {
      title: "Profile Settings",
      icon: <FiUser />,
      items: ["Personal Information", "Change Password", "Email Preferences"]
    },
    {
      title: "Notifications",
      icon: <FiBell />,
      items: ["Push Notifications", "Email Notifications", "Desktop Alerts"]
    },
    {
      title: "Appearance",
      icon: <FiMoon />,
      items: ["Theme (Light/Dark)", "Font Size", "Compact View"]
    },
    {
      title: "Privacy & Security",
      icon: <FiShield />,
      items: ["Two-Factor Authentication", "Data Privacy", "Session Management"]
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Customize your experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settingsSections.map((section, index) => (
          <div key={index} className="bg-white rounded-xl p-5 border border-slate-200 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-sky-100 text-sky-500 rounded-lg">
                {section.icon}
              </div>
              <h2 className="text-lg font-semibold text-slate-800">{section.title}</h2>
            </div>
            <div className="space-y-3">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg">
                  <span className="text-slate-600">{item}</span>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" id={`toggle-${index}-${itemIndex}`} />
                      <label 
                        htmlFor={`toggle-${index}-${itemIndex}`}
                        className="block w-10 h-6 bg-slate-200 rounded-full cursor-pointer"
                      >
                        <span className="block w-4 h-4 mt-1 ml-1 bg-white rounded-full transition-transform"></span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl p-5 border border-slate-200 shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-slate-800">Dark Mode</h3>
            <p className="text-slate-500 text-sm mt-1">Switch between light and dark themes</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-slate-200 peer-focus:ring-4 peer-focus:ring-sky-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Settings;