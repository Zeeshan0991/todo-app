import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import api from "../api/axios";

const Workspaces = () => {
  const navigate = useNavigate();
  const [workspaces, setWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");

  // ===============================
  // LOAD WORKSPACES
  // ===============================
  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const res = await api.get("/workspaces");
        setWorkspaces(res.data || []);

        if (res.data?.length > 0) {
          setSelectedWorkspace(String(res.data[0].id)); // ensure string
        }
      } catch (error) {
        toast.error("Failed to load workspaces");
      }
    };

    fetchWorkspaces();
  }, []);

  // ===============================
  // LOAD PROJECTS
  // ===============================
  useEffect(() => {
    if (!selectedWorkspace) return;

    const fetchProjects = async () => {
      try {
        const res = await api.get(
          `/projects?workspaceId=${selectedWorkspace}`
        );
        setProjects(res.data || []);
      } catch (error) {
        toast.error("Failed to load projects");
      }
    };

    fetchProjects();
  }, [selectedWorkspace]);

  // ===============================
  // CREATE PROJECT
  // ===============================
  const createProject = async () => {
    if (!selectedWorkspace) {
      toast.error("Select a workspace first");
      return;
    }

    if (!projectName.trim()) {
      toast.error("Project name is required");
      return;
    }

    try {
      await api.post("/projects", {
        name: projectName,
        description,
        workspaceId: selectedWorkspace,
      });

      toast.success("Project created successfully");
      setProjectName("");
      setDescription("");

      const res = await api.get(
        `/projects?workspaceId=${selectedWorkspace}`
      );
      setProjects(res.data || []);
    } catch (error) {
      toast.error("Failed to create project");
    }
  };

  return (
    <div className="p-8 space-y-6">

      {/* Workspace Selector */}
      <Select
        value={selectedWorkspace}
        onValueChange={(value) => setSelectedWorkspace(value)}
      >
        <SelectTrigger className="w-[300px]">
          <SelectValue placeholder="Select Workspace" />
        </SelectTrigger>
        <SelectContent>
          {workspaces.map((ws) => (
            <SelectItem key={ws.id} value={String(ws.id)}>
              {ws.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Create Project */}
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Create Project</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Project name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <Input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Button onClick={createProject}>Create Project</Button>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {projects.length === 0 && (
          <p className="text-muted-foreground">No projects available.</p>
        )}

        {projects.map((project) => (
          <Card
            key={project.id}
            className="cursor-pointer hover:shadow-lg transition"
            onClick={() =>
              navigate(
                `/projects/${project.id}?workspaceId=${selectedWorkspace}`
              )
            }
          >
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {project.description || "No description"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Workspaces;