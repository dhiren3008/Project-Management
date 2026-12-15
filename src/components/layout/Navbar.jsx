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
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="h-16 bg-[#FCFBF7] border-b border-[#0F1E33]/10 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Hamburger button only visible on small screens */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="p-2 rounded-lg text-[#0F1E33] hover:bg-[#F4F0E8] md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="text-lg font-semibold text-[#0F1E33]">{title}</h1>
      </div>

      <span className="text-xs font-medium text-[#0F1E33]/70">{today}</span>
    </header>
  );
};

export default Navbar;
