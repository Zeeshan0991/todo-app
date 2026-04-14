import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";

import Topbar from "./components/ui/Topbar";
import Login from "./pages/Login";
import Workspaces from "./pages/Workspaces";
import Project from "./pages/Project";

function App() {
  const location = useLocation();

  const isAuthPage = location.pathname === "/";

  return (
    <>
      {/* Layout Wrapper */}
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
        
        {/* Topbar */}
        {!isAuthPage && (
          <div className="sticky top-0 z-50">
            <Topbar />
          </div>
        )}

        {/* Page Content */}
        <div className={!isAuthPage ? "p-6 md:p-8" : ""}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/workspaces" element={<Workspaces />} />
            <Route path="/projects/:projectId" element={<Project />} />
          </Routes>
        </div>
      </div>

      {/* Toast Notifications */}
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;