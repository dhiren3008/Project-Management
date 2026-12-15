import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Activity,
  Calendar,
  CheckCircle2,
  Folder,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  fetchProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../redux/actions/projectActions";
import ProjectSkeleton from "../components/projects/ProjectSkeleton";
import ProjectModal from "../components/projects/ProjectModal";
import DeleteProjectModal from "../components/projects/DeleteProjectModal";

const statusStyles = {
  Active: {
    pill: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  Planned: {
    pill: "bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  },
  Completed: {
    pill: "bg-blue-50 text-blue-700",
    dot: "bg-blue-500",
  },
};

const staticFilterPills = ["All Projects", "Active", "Planned", "Completed"];

const ProjectPage = () => {
  const dispatch = useDispatch();
  const { items: projects, loading, error } = useSelector(
    (state) => state.projects
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // Calculate simple stats directly from the Redux projects list
  const totalCount = projects.length;
  const activeCount = projects.filter((p) => p.status === "Active").length;
  const completedCount = projects.filter((p) => p.status === "Completed").length;
  const plannedCount = projects.filter((p) => p.status === "Planned").length;

  const statCards = [
    { label: "Total Projects", value: totalCount, icon: Folder },
    { label: "Active", value: activeCount, icon: Activity },
    { label: "Completed", value: completedCount, icon: CheckCircle2 },
    { label: "Planned", value: plannedCount, icon: Calendar },
  ];

  const handleOpenAdd = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleSaveProject = (formData) => {
    if (editingProject) {
      dispatch(
        updateProject(editingProject.id, {
          ...editingProject,
          ...formData,
        })
      );
    } else {
      dispatch(addProject(formData));
    }
  };

  const handleConfirmDelete = () => {
    if (deletingProject) {
      dispatch(deleteProject(deletingProject.id));
      setDeletingProject(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F1E33]">Projects</h2>
          <p className="text-sm text-[#0F1E33]/70">
            Manage and track your workspace projects.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium hover:bg-[#192F4F] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4 text-[#B8945B]" />
          <span>New Project</span>
        </button>
      </div>

      {/* 4 Stats Cards in One Horizontal Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-2"
            >
              <div className="flex items-center justify-between text-[#0F1E33]/70">
                <span className="text-sm font-medium">{stat.label}</span>
                <Icon className="h-4 w-4 text-[#B8945B]" />
              </div>
              <p className="text-2xl font-bold text-[#0F1E33]">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Static Search Bar and Filter Pills */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[#0F1E33]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            readOnly
            placeholder="Search projects..."
            className="w-full bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/15 pl-10 pr-4 py-2.5 text-sm text-[#0F1E33] placeholder:text-[#0F1E33]/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {staticFilterPills.map((pill, index) => (
            <button
              key={pill}
              type="button"
              className={`px-3 py-1 rounded-full text-xs font-medium border ${
                index === 0
                  ? "bg-[#0F1E33] text-[#F4F0E8] border-[#0F1E33]"
                  : "bg-[#FCFBF7] text-[#0F1E33]/80 border-[#0F1E33]/15"
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
      </div>

      {/* Section Title */}
      <div>
        <h3 className="text-base font-semibold text-[#0F1E33]">All Projects</h3>
        <p className="text-xs text-[#0F1E33]/70">
          Showing {projects.length}{" "}
          {projects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* Error Banner (Red) */}
      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          Failed to load projects: {error}. Make sure{" "}
          <code>npm run server</code> is running.
        </div>
      )}

      {/* Loading Skeleton or Project Cards */}
      {loading ? (
        <ProjectSkeleton />
      ) : projects.length === 0 ? (
        <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-8 text-center text-sm text-[#0F1E33]/70">
          No projects yet. Click &quot;+ New Project&quot; to add one!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => {
            const badge =
              statusStyles[project.status] || statusStyles.Planned;

            return (
              <div
                key={project.id}
                className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 flex flex-col justify-between space-y-4 hover:shadow-sm transition-shadow"
              >
                {/* Top Icon & Status Badge */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Folder className="h-5 w-5 text-[#B8945B]" />
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${badge.pill}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                      />
                      {project.status}
                    </span>
                  </div>

                  {/* Project Title & Description */}
                  <div className="space-y-1">
                    <h4 className="font-semibold text-[#0F1E33]">
                      {project.name}
                    </h4>
                    <p className="text-sm text-[#0F1E33]/70 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Created Date on Left, Edit & Delete on Bottom Right */}
                <div className="pt-3 border-t border-[#0F1E33]/10 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#0F1E33]/60">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{project.createdAt || "N/A"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(project)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/20 text-xs font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingProject(project)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-red-300 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal (with blurred backdrop) */}
      {isModalOpen && (
        <ProjectModal
          key={editingProject ? editingProject.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveProject}
          editingProject={editingProject}
        />
      )}

      {/* Delete Confirmation Modal (with blurred backdrop) */}
      <DeleteProjectModal
        project={deletingProject}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default ProjectPage;
