import { useState, useRef, useEffect } from "react";
import { useTheme } from "./useTheme";
import { useNavigate, useLocation } from "react-router-dom";

import {
  Sun,
  Moon,
  Monitor,
  ChevronDown,
  ArrowLeft,
  User,
  Settings,
  LogOut,
  Layers,
  Check,
} from "lucide-react";

import api from "../../api/axios";

const ThemeIcon = ({ theme, size = 18 }) => {
  if (theme === "dark") return <Moon size={size} />;
  if (theme === "light") return <Sun size={size} />;
  return <Monitor size={size} />;
};

const Topbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { theme, setTheme, resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const [workspaces, setWorkspaces] = useState([]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(null);
  const [activeProjectName, setActiveProjectName] = useState("");

  const profileRef = useRef();
  const themeRef = useRef();
  const workspaceRef = useRef();

  useEffect(() => setMounted(true), []);

  const capitalizeFirst = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const res = await api.get("/workspaces");
        const data = res.data || [];
        setWorkspaces(data);

        const stored = localStorage.getItem("activeWorkspaceId");
        const exists = data.find((w) => String(w.id) === stored);

        if (exists) {
          setActiveWorkspaceId(String(exists.id));
        } else if (data.length > 0) {
          setActiveWorkspaceId(String(data[0].id));
          localStorage.setItem("activeWorkspaceId", String(data[0].id));
        }
      } catch {}
    };

    fetchWorkspaces();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
      if (themeRef.current && !themeRef.current.contains(e.target))
        setThemeOpen(false);
      if (workspaceRef.current && !workspaceRef.current.contains(e.target))
        setWorkspaceOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const email = localStorage.getItem("email") || "user@example.com";
  const username = email.split("@")[0];

  const extractedName = username.match(/^[A-Z]?[a-z]+/);
  const firstName = extractedName
    ? extractedName[0].charAt(0).toUpperCase() + extractedName[0].slice(1)
    : "User";

  const initial = firstName.charAt(0);

  const activeWorkspace =
    workspaces.find((w) => String(w.id) === activeWorkspaceId) ||
    workspaces[0];

  const handleSelectWorkspace = (workspace) => {
    setActiveWorkspaceId(String(workspace.id));
    localStorage.setItem("activeWorkspaceId", String(workspace.id));
    setWorkspaceOpen(false);
  };

  const colors = [
    "from-violet-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-pink-500 to-rose-600",
    "from-orange-500 to-amber-600",
    "from-sky-500 to-cyan-600",
  ];

  const colorIndex = firstName.charCodeAt(0) % colors.length;

  const isProjectPage = location.pathname.includes("/projects");

  useEffect(() => {
    const updateProjectName = () => {
      setActiveProjectName(localStorage.getItem("activeProjectName") || "");
    };

    updateProjectName();
    window.addEventListener("activeProjectChange", updateProjectName);
    return () =>
      window.removeEventListener("activeProjectChange", updateProjectName);
  }, []);

  if (!mounted) return null;

  const WorkspaceSelector = () => (
    <div className="relative" ref={workspaceRef}>
      <div
        onClick={() => setWorkspaceOpen(!workspaceOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl
          bg-gray-100 dark:bg-gray-800 cursor-pointer
          hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        <span className="text-sm font-medium">
          {capitalizeFirst(activeWorkspace?.name ?? "Select Workspace")}
        </span>
        <ChevronDown size={16} />
      </div>

      {workspaceOpen && (
        <div
          className="absolute left-0 mt-2 rounded-xl
            bg-white dark:bg-gray-800 shadow-lg border
            border-gray-200 dark:border-gray-700 overflow-hidden z-50"
          style={{ minWidth: "100%" }}
        >
          {workspaces.map((workspace) => (
            <div
              key={workspace.id}
              onClick={() => handleSelectWorkspace(workspace)}
              className="flex items-center justify-between px-3 py-2 cursor-pointer text-sm
                text-gray-900 dark:text-gray-100
                hover:bg-teal-50 dark:hover:bg-teal-900/30
                transition-colors duration-150 whitespace-nowrap"
            >
              <span>{capitalizeFirst(workspace.name)}</span>
              {String(workspace.id) === activeWorkspaceId && (
                <Check size={15} className="text-teal-500 ml-4" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div
      className="w-full h-16 flex items-center justify-between px-6
        backdrop-blur bg-white/70 dark:bg-gray-900/70
        border-b border-gray-200 dark:border-gray-800 shadow-sm"
    >
      {/* LEFT */}
      <div className="flex items-center gap-4">
        {isProjectPage ? (
          <>
            <button
              onClick={() => navigate("/workspaces")}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg
              hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <ArrowLeft size={16} />
              <span className="text-sm">Back to Projects</span>
            </button>

            <WorkspaceSelector />

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="font-semibold text-sm">
                {capitalizeFirst(activeProjectName || "Project")}
              </span>
            </div>
          </>
        ) : (
          <>
            <div
              className={`
                w-9 h-9 rounded-xl bg-gradient-to-br ${colors[colorIndex]}
                flex items-center justify-center text-white
                hover:scale-110
                transition-all duration-200 cursor-default
                icon-glow
              `}
            >
              <Layers size={18} />
            </div>

            <span className="font-semibold text-lg">Workspace</span>

            <WorkspaceSelector />
          </>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* THEME TOGGLE */}
        <div className="relative" ref={themeRef}>
          <button
            onClick={() => setThemeOpen(!themeOpen)}
            className="
              p-2 rounded-lg
              text-gray-500 dark:text-gray-400
              hover:text-teal-500 dark:hover:text-teal-400
              hover:bg-teal-50 dark:hover:bg-teal-900/30
              hover:scale-110
              transition-all duration-200
            "
          >
            <ThemeIcon theme={resolvedTheme} size={18} />
          </button>

          {themeOpen && (
            <div
              className="absolute right-0 mt-2 w-36 rounded-xl
                bg-white dark:bg-gray-800 shadow-lg border
                border-gray-200 dark:border-gray-700 py-1 overflow-hidden"
            >
              {[
                { name: "Light",  value: "light",  icon: <Sun size={15} /> },
                { name: "Dark",   value: "dark",   icon: <Moon size={15} /> },
                { name: "System", value: "system", icon: <Monitor size={15} /> },
              ].map((item) => (
                <div
                  key={item.value}
                  onClick={() => { setTheme(item.value); setThemeOpen(false); }}
                  className="
                    flex items-center justify-between px-3 py-1.5
                    cursor-pointer text-sm
                    text-gray-700 dark:text-gray-300
                    hover:text-teal-600 dark:hover:text-teal-400
                    hover:bg-teal-50 dark:hover:bg-teal-900/30
                    transition-colors duration-150
                  "
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    {item.name}
                  </div>

                  {/* ── Active badge replaces checkmark ── */}
                  {theme === item.value && (
                    <span className="
                      text-xs font-medium px-1.5 py-0.5 rounded-md
                      bg-blue-100 text-blue-600
                      dark:bg-blue-900/40 dark:text-blue-400
                    ">
                      Active
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PROFILE AVATAR */}
        <div className="relative" ref={profileRef}>
          <div
            onClick={() => setProfileOpen(!profileOpen)}
            className={`
              w-9 h-9 rounded-full bg-gradient-to-br ${colors[colorIndex]}
              flex items-center justify-center text-white font-medium
              cursor-pointer hover:scale-110
              transition-all duration-200 icon-glow
            `}
          >
            {initial}
          </div>

          {profileOpen && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-xl
                bg-white dark:bg-gray-800 shadow-lg border
                border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="px-3 py-3 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors[colorIndex]}
                    flex items-center justify-center text-white font-medium`}
                >
                  {initial}
                </div>
                <div>
                  <div className="font-medium text-sm">{firstName}</div>
                  <div className="text-xs text-gray-500">{email}</div>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700" />

              <div className="p-1">
                <div className="flex items-center gap-2 px-2 py-2 rounded-md
                  hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm">
                  <User size={16} />
                  Profile
                </div>
                <div className="flex items-center gap-2 px-2 py-2 rounded-md
                  hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm">
                  <Settings size={16} />
                  Settings
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700" />

              <div
                onClick={() => {
                  localStorage.clear();
                  navigate("/");
                }}
                className="flex items-center gap-2 px-3 py-2
                  hover:bg-red-100 dark:hover:bg-red-900 text-red-500 cursor-pointer text-sm"
              >
                <LogOut size={16} />
                Sign out
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Topbar;