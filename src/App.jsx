import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ToastProvider } from "./components/common/ToastContext";
import ToastContainer from "./components/common/ToastContainer";
import DashboardLayout from "./components/layout/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import TaskPage from "./pages/TaskPage";
import ProjectPage from "./pages/ProjectPage";
import TeamPage from "./pages/TeamPage";

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="tasks" element={<TaskPage />} />
            <Route path="projects" element={<ProjectPage />} />
            <Route path="team" element={<TeamPage />} />
            <Route
              path="*"
              element={
                <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-6 space-y-2">
                  <h2 className="text-xl font-semibold text-[#0F1E33]">
                    Page Not Found
                  </h2>
                  <p className="text-sm text-[#0F1E33]/70">
                    The page you are looking for does not exist.
                  </p>
                  <Link
                    to="/"
                    className="inline-block text-sm font-medium text-[#0F1E33] underline hover:text-[#B8945B]"
                  >
                    Go back to Dashboard
                  </Link>
                </div>
              }
            />
          </Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
