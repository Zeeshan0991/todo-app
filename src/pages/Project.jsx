import { useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "../api/axios";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

const Project = () => {
  const { projectId } = useParams();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get("workspaceId");

  const [project, setProject] = useState(null);
  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState({});
  const [newLaneTitle, setNewLaneTitle] = useState("");
  const [newCardTitle, setNewCardTitle] = useState({}); // 🔥 NEW

  // ==============================
  // Fetch Project
  // ==============================
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await api.get(
          `/projects/${projectId}?workspaceId=${workspaceId}`
        );
        setProject(res.data);
      } catch (err) {
        toast.error("Failed to load project");
      }
    };

    if (workspaceId) fetchProject();
  }, [projectId, workspaceId]);

  // ==============================
  // Fetch Lists
  // ==============================
  useEffect(() => {
    const fetchLists = async () => {
      try {
        const res = await api.get(`/lists?projectId=${projectId}`);
        setLists(res.data);
      } catch (err) {
        toast.error("Failed to load lanes");
      }
    };

    fetchLists();
  }, [projectId]);

  // ==============================
  // Fetch Cards Per List
  // ==============================
  const fetchCards = async (listId) => {
    try {
      const res = await api.get(`/cards?listId=${listId}`);

      setCards((prev) => ({
        ...prev,
        [listId]: res.data,
      }));
    } catch (err) {
      console.error("Failed to fetch cards", err);
    }
  };

  // Load cards when lists change
  useEffect(() => {
    if (!lists.length) return;

    lists.forEach((lane) => {
      fetchCards(lane.id);
    });
  }, [lists]);

  // ==============================
  // Create Lane
  // ==============================
  const createLane = async () => {
    if (!newLaneTitle.trim()) {
      toast.error("Lane title is required");
      return;
    }

    try {
      await api.post("/lists", {
        title: newLaneTitle,
        projectId,
      });

      toast.success("Lane created successfully");
      setNewLaneTitle("");

      const res = await api.get(`/lists?projectId=${projectId}`);
      setLists(res.data);
    } catch (err) {
      toast.error("Failed to create lane");
    }
  };

  // ==============================
  // 🔥 Create Card
  // ==============================
  const createCard = async (listId) => {
    const title = newCardTitle[listId];

    if (!title || !title.trim()) return;

    try {
      await api.post("/cards", {
        title,
        listId,
      });

      toast.success("Card created");

      // Clear input for that lane only
      setNewCardTitle((prev) => ({
        ...prev,
        [listId]: "",
      }));

      // Refresh cards only for this lane
      fetchCards(listId);
    } catch (err) {
      toast.error("Failed to create card");
      console.error(err);
    }
  };

  if (!project) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">{project.name}</h1>

      {/* Create Lane */}
      <div className="flex gap-3 max-w-md">
        <Input
          placeholder="New lane title"
          value={newLaneTitle}
          onChange={(e) => setNewLaneTitle(e.target.value)}
        />
        <Button onClick={createLane}>
          Add Lane
        </Button>
      </div>

      {/* Lanes */}
      <div className="flex gap-6 overflow-x-auto pt-4">
        {lists.map((lane) => (
          <Card key={lane.id} className="min-w-[250px]">
            <CardHeader>
              <CardTitle>{lane.title}</CardTitle>
            </CardHeader>

            <CardContent>
              {/* 🔥 Add Card Input */}
              <div className="flex gap-2 mb-3">
                <Input
                  placeholder="Add card..."
                  value={newCardTitle[lane.id] || ""}
                  onChange={(e) =>
                    setNewCardTitle((prev) => ({
                      ...prev,
                      [lane.id]: e.target.value,
                    }))
                  }
                />
                <Button onClick={() => createCard(lane.id)}>
                  Add
                </Button>
              </div>

              {/* Cards List */}
              <div className="flex flex-col gap-2">
                {cards[lane.id]?.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No cards yet
                  </p>
                )}

                {cards[lane.id]?.map((card) => (
                  <div
                    key={card.id}
                    className="bg-white rounded-md p-2 shadow text-sm"
                  >
                    {card.title}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Project;