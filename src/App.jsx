import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Login from "./pages/Login";
import Workspaces from "./pages/Workspaces";
import Project from "./pages/Project";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/workspaces" element={<Workspaces />} />
        <Route path="/projects/:projectId" element={<Project />} />
      </Routes>

      {/* Global Toast System */}
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;