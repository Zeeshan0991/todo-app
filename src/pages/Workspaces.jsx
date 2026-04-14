import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Plus,
  MoreVertical,
  Pencil,
  Trash2,
  FolderKanban,
  Layers,
  LayoutGrid,
  X,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";
import api from "../api/axios";

const Workspaces = () => {
  const navigate = useNavigate();

  const [workspaces, setWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectStats, setProjectStats] = useState({});
  const [loadingProjects, setLoadingProjects] = useState(true);

  const [creating, setCreating] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");

  const [menuOpenId, setMenuOpenId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const res = await api.get("/workspaces");
        setWorkspaces(res.data || []);
        if (res.data?.length > 0) {
          setSelectedWorkspace(String(res.data[0].id));
        }
      } catch {
        toast.error("Failed to load workspaces");
      }
    };
    fetchWorkspaces();
  }, []);

  useEffect(() => {
    if (!selectedWorkspace) return;
    fetchProjects();
  }, [selectedWorkspace]);

  const fetchProjects = async () => {
    setLoadingProjects(true);
    try {
      const res = await api.get(`/projects?workspaceId=${selectedWorkspace}`);
      const projectList = res.data || [];
      setProjects(projectList);

      const stats = {};
      await Promise.all(
        projectList.map(async (project) => {
          try {
            const lanesRes = await api.get(`/lists?projectId=${project.id}`);
            const lanes = lanesRes.data || [];
            let cardCount = 0;
            await Promise.all(
              lanes.map(async (lane) => {
                try {
                  const cardsRes = await api.get(`/cards?listId=${lane.id}`);
                  cardCount += (cardsRes.data || []).length;
                } catch {}
              })
            );
            stats[project.id] = { lanes: lanes.length, cards: cardCount };
          } catch {
            stats[project.id] = { lanes: 0, cards: 0 };
          }
        })
      );
      setProjectStats(stats);
    } catch {
      toast.error("Failed to load projects");
    } finally {
      setLoadingProjects(false);
    }
  };

  const createProject = async () => {
    if (!projectName.trim()) {
      toast.error("Project name required");
      return;
    }
    try {
      await api.post("/projects", {
        name: projectName,
        description,
        workspaceId: selectedWorkspace,
      });
      toast.success("Project created!");
      setProjectName("");
      setDescription("");
      setCreating(false);
      fetchProjects();
    } catch {
      toast.error("Failed to create project");
    }
  };

  const renameProject = async (id) => {
    if (!renameValue.trim()) return;
    try {
      await api.patch(`/projects/${id}`, { name: renameValue });
      toast.success("Project renamed");
      setRenamingId(null);
      setRenameValue("");
      fetchProjects();
    } catch {
      toast.error("Failed to rename project");
    }
  };

  const deleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      toast.success("Project deleted");
      setDeleteConfirmId(null);
      fetchProjects();
    } catch {
      toast.error("Failed to delete project");
    }
  };

  const gradients = [
    { bg: "from-blue-500/20 to-indigo-500/20", icon: "from-blue-500 to-indigo-600" },
    { bg: "from-emerald-500/20 to-teal-500/20", icon: "from-emerald-500 to-teal-600" },
    { bg: "from-purple-500/20 to-pink-500/20", icon: "from-purple-500 to-pink-600" },
    { bg: "from-orange-500/20 to-red-500/20", icon: "from-orange-500 to-red-500" },
    { bg: "from-cyan-500/20 to-blue-500/20", icon: "from-cyan-500 to-blue-500" },
  ];

  return (
    <div className="space-y-8 p-6">

      {/* SECTION HEADER */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-blue-500/10 dark:bg-blue-500/20">
          <LayoutGrid size={22} className="text-blue-500" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Projects
            </h2>
            {projects.length > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full
                bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                {projects.length}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Select a project to view its Kanban board
          </p>
        </div>
      </div>

      {/* LOADING STATE */}
      {loadingProjects && (
        <div className="flex items-center gap-3 text-gray-400 py-4">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent
            rounded-full animate-spin" />
          <span className="text-sm">Loading projects...</span>
        </div>
      )}

      {/* PROJECT GRID */}
      {!loadingProjects && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* CREATE PROJECT CARD */}
          <Card
            className={`flex flex-col cursor-pointer border-2 border-dashed
              rounded-2xl transition-all duration-200 overflow-hidden
              ${creating
                ? "border-blue-400 shadow-lg shadow-blue-500/10"
                : "border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:shadow-xl items-center justify-center min-h-[180px]"
              }`}
            onClick={() => { if (!creating) setCreating(true); }}
          >
            {!creating ? (
              <div className="flex flex-col items-center gap-3 p-6
                text-gray-400 dark:text-gray-500 transition-colors">
                <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 transition-colors">
                  <Plus size={24} className="text-gray-400 dark:text-gray-500" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Create Project
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                    Start organizing your tasks
                  </p>
                </div>
              </div>
            ) : (
              <CardContent className="w-full space-y-3 p-5 pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    New Project
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCreating(false);
                      setProjectName("");
                      setDescription("");
                    }}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
                <Input
                  placeholder="Project name *"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.key === "Enter" && createProject()}
                  className="h-9 text-sm"
                  autoFocus
                />
                <Input
                  placeholder="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.key === "Enter" && createProject()}
                  className="h-9 text-sm"
                />
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); createProject(); }}
                    className="flex-1 py-2 rounded-lg bg-blue-600 text-white
                      text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Create
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCreating(false);
                      setProjectName("");
                      setDescription("");
                    }}
                    className="px-3 py-2 rounded-lg border border-gray-200
                      dark:border-gray-700 text-sm text-gray-500
                      hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </CardContent>
            )}
          </Card>

          {/* PROJECT CARDS */}
          {projects.map((project, index) => {
            const g = gradients[index % gradients.length];
            const stats = projectStats[project.id];
            const isMenuOpen = menuOpenId === project.id;
            const isRenaming = renamingId === project.id;
            const isDeleteConfirm = deleteConfirmId === project.id;

            return (
              <Card
                key={project.id}
                onClick={() => {
                  if (!isMenuOpen && !isRenaming && !isDeleteConfirm) {
                    navigate(`/projects/${project.id}?workspaceId=${selectedWorkspace}`);
                  }
                }}
                className={`cursor-pointer rounded-2xl overflow-hidden
                  bg-gradient-to-br ${g.bg}
                  border border-gray-200/60 dark:border-gray-700/60
                  shadow-sm hover:shadow-xl hover:-translate-y-1
                  transition-all duration-200 min-h-[180px] flex flex-col
                  relative group`}
              >
                {/* 3-DOT MENU */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpenId(isMenuOpen ? null : project.id);
                  }}
                  className="absolute top-3 right-3 p-1.5 rounded-lg
                    opacity-0 group-hover:opacity-100 transition-opacity
                    hover:bg-black/10 dark:hover:bg-white/10 z-10"
                >
                  <MoreVertical size={15} className="text-gray-600 dark:text-gray-300" />
                </button>

                {/* ARROW ICON */}
                <div className="absolute bottom-3 right-3
                  opacity-0 group-hover:opacity-100 transition-all duration-200
                  translate-x-1 group-hover:translate-x-0">
                  <ArrowUpRight size={16} className="text-gray-400 dark:text-gray-500" />
                </div>

                {/* DROPDOWN MENU */}
                {isMenuOpen && (
                  <div
                    ref={menuRef}
                    className="absolute top-10 right-3 z-20 w-40
                      bg-white dark:bg-gray-900 rounded-xl shadow-xl
                      border border-gray-100 dark:border-gray-800 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => {
                        setRenamingId(project.id);
                        setRenameValue(project.name);
                        setMenuOpenId(null);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2.5
                        text-sm text-gray-700 dark:text-gray-300
                        hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Pencil size={13} /> Rename
                    </button>
                    <button
                      onClick={() => {
                        setDeleteConfirmId(project.id);
                        setMenuOpenId(null);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2.5
                        text-sm text-red-500 hover:bg-red-50
                        dark:hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                )}

                {/* CARD HEADER — icon + title */}
                <CardHeader className="pb-0 pt-4 px-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br
                    ${g.icon} flex items-center justify-center mb-2 shadow-sm`}>
                    <FolderKanban size={18} className="text-white" />
                  </div>

                  {isRenaming ? (
                    <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                      <Input
                        value={renameValue}
                        onChange={(e) => setRenameValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") renameProject(project.id);
                          if (e.key === "Escape") setRenamingId(null);
                        }}
                        className="h-8 text-sm"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => renameProject(project.id)}
                          className="flex-1 py-1.5 rounded-lg bg-blue-600
                            text-white text-xs hover:bg-blue-700 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setRenamingId(null)}
                          className="flex-1 py-1.5 rounded-lg border
                            border-gray-200 dark:border-gray-700 text-xs
                            text-gray-500 hover:bg-gray-100
                            dark:hover:bg-gray-800 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <CardTitle className="text-gray-900 dark:text-white
                      text-base font-semibold leading-tight">
                      {project.name}
                    </CardTitle>
                  )}
                </CardHeader>

                {/* CARD CONTENT — description close to title, distinct dots */}
                <CardContent className="flex-1 flex flex-col justify-between px-4 pb-4 pt-1">
                  {!isRenaming && (
                    <>
                      {/* FIX 1: mt-0 instead of mt-0.5 — description hugs the title */}
                      <p className="text-sm text-gray-500 dark:text-gray-400
                        line-clamp-2 leading-snug mt-0">
                        {project.description || "No description"}
                      </p>

                      {isDeleteConfirm ? (
                        <div
                          className="mt-3 p-3 rounded-xl bg-red-50
                            dark:bg-red-500/10 border border-red-200
                            dark:border-red-500/30"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <p className="text-xs text-red-600 dark:text-red-400
                            font-medium mb-2">Delete this project?</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => deleteProject(project.id)}
                              className="flex-1 py-1.5 rounded-lg bg-red-500
                                text-white text-xs hover:bg-red-600 transition-colors"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="flex-1 py-1.5 rounded-lg border
                                border-gray-200 dark:border-gray-700 text-xs
                                text-gray-500 hover:bg-gray-100
                                dark:hover:bg-gray-800 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-3 flex items-center gap-2 flex-wrap">
                          {/* FIX 2: Lanes badge — always BLUE dot */}
                          <span className="flex items-center gap-1.5 px-2.5 py-1
                            rounded-full bg-white/60 dark:bg-black/20 text-xs
                            font-medium text-gray-600 dark:text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                            <Layers size={11} />
                            {stats ? `${stats.lanes} lanes` : "—"}
                          </span>
                          {/* FIX 2: Cards badge — always EMERALD/GREEN dot */}
                          <span className="flex items-center gap-1.5 px-2.5 py-1
                            rounded-full bg-white/60 dark:bg-black/20 text-xs
                            font-medium text-gray-600 dark:text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <LayoutGrid size={11} />
                            {stats ? `${stats.cards} cards` : "—"}
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* EMPTY STATE */}
      {!loadingProjects && projects.length === 0 && !creating && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="p-5 rounded-2xl bg-gray-100 dark:bg-gray-800 mb-4">
            <FolderKanban size={40} className="text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">
            No projects yet
          </h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
            Create your first project to start organizing tasks
          </p>
          <button
            onClick={() => setCreating(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl
              bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} />
            Create Project
          </button>
        </div>
      )}
    </div>
  );
};

export default Workspaces;