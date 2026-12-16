import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    /* Lock outer shell to viewport height so Sidebar & Navbar stay fixed */
    <div className="h-screen overflow-hidden flex bg-[#0F1E33]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Right panel holds a fixed Navbar on top and a separately scrollable main area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#F4F0E8] md:my-2 md:mr-2 md:rounded-2xl shadow-lg overflow-hidden">
        <Navbar
          isSidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* Active route page renders here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
