import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
  X,
} from "lucide-react";

const menuItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { path: "/tasks", label: "Tasks", icon: CheckSquare },
  { path: "/projects", label: "Projects", icon: FolderKanban },
  { path: "/team", label: "Team", icon: Users },
];

const Sidebar = ({ isOpen, onClose }) => {
  // Remember desktop collapse preference in localStorage
  const [isCollapsed, setIsCollapsed] = useState(() => {
    try {
      return localStorage.getItem("sidebarCollapsed") === "true";
    } catch {
      return false;
    }
  });

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("sidebarCollapsed", String(next));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  };

  return (
    <>
      {/* Dark backdrop shown behind the sidebar on mobile screens */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-[#0F1E33] text-slate-200 flex flex-col transition-all duration-200 md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "md:w-18" : "md:w-64"}`}
      >
        {/* Brand Header */}
        <div
          className={`h-16 px-4 flex items-center border-b border-white/10 ${
            isCollapsed ? "md:justify-center" : "justify-between"
          } gap-2`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 rounded-lg bg-[#B8945B] flex items-center justify-center text-[#0F1E33] font-bold text-sm shrink-0">
              PM
            </div>
            <span
              className={`text-sm font-semibold text-[#F4F0E8] tracking-tight truncate ${
                isCollapsed ? "md:hidden" : ""
              }`}
            >
              Project Management
            </span>
          </div>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors md:hidden cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-5 overflow-y-auto">
          <p
            className={`px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-[#B8945B]/80 ${
              isCollapsed ? "md:hidden" : ""
            }`}
          >
            Main Menu
          </p>

          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.end}
                    onClick={onClose}
                    title={isCollapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isCollapsed ? "md:justify-center md:px-0" : ""
                      } ${
                        isActive
                          ? "bg-white/12 text-[#F4F0E8]"
                          : "text-slate-300 hover:text-[#F4F0E8] hover:bg-white/5"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? "text-[#B8945B]" : "text-slate-400"
                          }`}
                        />
                        <span
                          className={`truncate ${
                            isCollapsed ? "md:hidden" : ""
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <span
                            className={`ml-auto h-1.5 w-1.5 rounded-full bg-[#B8945B] shrink-0 ${
                              isCollapsed ? "md:hidden" : ""
                            }`}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Collapse / Expand Toggle at Bottom */}
        <div className="hidden md:flex p-3 border-t border-white/10">
          <button
            type="button"
            onClick={toggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4 shrink-0" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4 shrink-0" />
                <span>Collapse Sidebar</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
