import { FiBell, FiSearch, FiMenu } from "react-icons/fi";
import avatar from "../assets/avatar.jpg";

const Header = () => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm h-16">
      <div className="flex items-center justify-between h-full px-4 md:px-6">
        {/* Left: Mobile Menu Button (if needed) */}
        <button className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
          <FiMenu size={20} />
        </button>

        {/* Center: Search (hidden on small screens) */}
        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-4 py-2.5 rounded-lg w-1/3 max-w-md">
          <FiSearch className="text-slate-500" size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            className="bg-transparent outline-none text-sm text-slate-700 w-full"
          />
        </div>

        {/* Right: Icons + User */}
        <div className="flex items-center gap-4 md:gap-6 ml-auto">
          {/* Mobile Search */}
          <button className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg">
            <FiSearch size={20} />
          </button>

          {/* Notification */}
          <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
            <FiBell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-800">
                Hello, Intern
              </p>
              <p className="text-xs text-slate-500">Welcome back! 👋</p>
            </div>
            <div className="relative">
              <img
                src={avatar}
                alt="User Avatar"
                className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-slate-200 hover:border-sky-300 transition-colors cursor-pointer object-cover"
              />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
