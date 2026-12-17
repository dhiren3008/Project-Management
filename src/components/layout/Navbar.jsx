import { useState } from "react";
import { Calendar, LogOut, Menu } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../../redux/actions/authActions";
import { useToast } from "../../utils/useToast";
import LogoutConfirmModal from "./LogoutConfirmModal";

const routeMeta = {
  "/": { title: "Dashboard", section: "Overview" },
  "/tasks": { title: "Tasks", section: "Work Items" },
  "/projects": { title: "Projects", section: "Initiatives" },
  "/team": { title: "Team", section: "Directory" },
};

const formatTodayLabel = () => {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
};

const Navbar = ({ isSidebarOpen = false, onMenuClick }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { user } = useSelector((state) => state.auth);
  const { pathname } = useLocation();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const current = routeMeta[pathname] || {
    title: "Page Not Found",
    section: "Workspace",
  };
  const todayLabel = formatTodayLabel();

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    dispatch(logoutUser());
    addToast({
      type: "success",
      title: "Signed out",
      message: "You have been logged out.",
    });
    navigate("/login", { replace: true });
  };

  return (
    <>
      <header className="h-14 bg-[#FCFBF7]/95 backdrop-blur-md border-b border-[#0F1E33]/10 px-4 md:px-6 flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger button only visible on small screens */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          aria-expanded={isSidebarOpen}
          className="p-2 -ml-1 rounded-lg text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors md:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Route Breadcrumb */}
        <div className="flex items-center gap-2 min-w-0 text-sm">
          <span className="hidden sm:inline text-xs font-medium text-[#0F1E33]/50">
            Workspace
          </span>
          <span className="hidden sm:inline text-[#0F1E33]/30">/</span>
          <span className="font-semibold text-[#0F1E33] truncate">
            {current.title}
          </span>
          <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F4F0E8] text-[#0F1E33]/70">
            {current.section}
          </span>
        </div>
      </div>

      {/* Right Context: Date, User Role & Logout */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F4F0E8] border border-[#0F1E33]/10 text-xs font-medium text-[#0F1E33]/75">
          <Calendar className="h-3.5 w-3.5 text-[#B8945B]" />
          <span className="hidden sm:inline">{todayLabel}</span>
          <span className="sm:hidden">
            {new Intl.DateTimeFormat("en-US", {
              month: "short",
              day: "numeric",
            }).format(new Date())}
          </span>
        </div>

        {user && (
          <div className="flex items-center gap-2 pl-2 border-l border-[#0F1E33]/10">
            <span className="hidden md:inline text-xs font-medium text-[#0F1E33] truncate max-w-32">
              {user.name}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize bg-[#B8945B]/15 text-[#0F1E33]">
              {user.role}
            </span>
            <button
              type="button"
              onClick={() => setIsLogoutModalOpen(true)}
              aria-label="Log out"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#0F1E33]/15 text-xs font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        )}
      </div>
      </header>

      <LogoutConfirmModal
        isOpen={isLogoutModalOpen}
        userName={user?.name}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
};

export default Navbar;
