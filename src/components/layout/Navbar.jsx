import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";

const pageTitles = {
  "/": "Dashboard",
  "/tasks": "Tasks",
  "/projects": "Projects",
  "/team": "Team",
};

const Navbar = ({ onMenuClick }) => {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || "Dashboard";

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Hamburger button only visible on small screens */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      </div>
    </header>
  );
};

export default Navbar;
