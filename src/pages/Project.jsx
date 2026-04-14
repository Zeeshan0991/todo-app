import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import api from "../api/axios";
import {
  Plus,
  MoreVertical,
  Pencil,
  Trash2,
  X,
  GripVertical,
  Layers,
} from "lucide-react";
import { Input } from "@/components/ui/input";

const LANE_THEMES = [
  {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800/50",
    dot: "bg-blue-400",
    badge: "bg-blue-200 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    cardBg: "bg-white dark:bg-blue-900/40",
    cardBorder: "border-blue-200 dark:border-blue-700/40",
    cardText: "text-blue-900 dark:text-gray-200",
    addCard:
      "text-gray-500 dark:text-gray-500 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-blue-100 dark:hover:bg-blue-900/30",
    divider: "bg-blue-200 dark:bg-blue-800/50",
  },
  {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800/50",
    dot: "bg-amber-400",
    badge: "bg-amber-200 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
    cardBg: "bg-white dark:bg-amber-900/40",
    cardBorder: "border-amber-200 dark:border-amber-700/40",
    cardText: "text-amber-900 dark:text-gray-200",
    addCard:
      "text-gray-500 dark:text-gray-500 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-amber-100 dark:hover:bg-amber-900/30",
    divider: "bg-amber-200 dark:bg-amber-800/50",
  },
  {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800/50",
    dot: "bg-emerald-400",
    badge:
      "bg-emerald-200 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
    cardBg: "bg-white dark:bg-emerald-900/40",
    cardBorder: "border-emerald-200 dark:border-emerald-700/40",
    cardText: "text-emerald-900 dark:text-gray-200",
    addCard:
      "text-gray-500 dark:text-gray-500 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30",
    divider: "bg-emerald-200 dark:bg-emerald-800/50",
  },
  {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-800/50",
    dot: "bg-purple-400",
    badge:
      "bg-purple-200 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    cardBg: "bg-white dark:bg-purple-900/40",
    cardBorder: "border-purple-200 dark:border-purple-700/40",
    cardText: "text-purple-900 dark:text-gray-200",
    addCard:
      "text-gray-500 dark:text-gray-500 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-purple-100 dark:hover:bg-purple-900/30",
    divider: "bg-purple-200 dark:bg-purple-800/50",
  },
  {
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    border: "border-cyan-200 dark:border-cyan-800/50",
    dot: "bg-cyan-400",
    badge: "bg-cyan-200 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300",
    cardBg: "bg-white dark:bg-cyan-900/40",
    cardBorder: "border-cyan-200 dark:border-cyan-700/40",
    cardText: "text-cyan-900 dark:text-gray-200",
    addCard:
      "text-gray-500 dark:text-gray-500 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-cyan-100 dark:hover:bg-cyan-900/30",
    divider: "bg-cyan-200 dark:bg-cyan-800/50",
  },
  {
    bg: "bg-rose-50 dark:bg-rose-950/30",
    border: "border-rose-200 dark:border-rose-800/50",
    dot: "bg-rose-400",
    badge: "bg-rose-200 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
    cardBg: "bg-white dark:bg-rose-900/40",
    cardBorder: "border-rose-200 dark:border-rose-700/40",
    cardText: "text-rose-900 dark:text-gray-200",
    addCard:
      "text-gray-500 dark:text-gray-500 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-rose-100 dark:hover:bg-rose-900/30",
    divider: "bg-rose-200 dark:bg-rose-800/50",
  },
];

const Project = () => {
  const { projectId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const workspaceId = searchParams.get("workspaceId");
  const [project, setProject] = useState(null);
  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState({});
  const [loading, setLoading] = useState(true);
  const [newLaneTitle, setNewLaneTitle] = useState("");
  const [laneMenuOpenId, setLaneMenuOpenId] = useState(null);
  const [renamingLaneId, setRenamingLaneId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [deleteLaneConfirmId, setDeleteLaneConfirmId] = useState(null);
  const [addingCardLaneId, setAddingCardLaneId] = useState(null);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [draggedCard, setDraggedCard] = useState(null);
  const [dragOverLaneId, setDragOverLaneId] = useState(null);
  const [dragOverCardId, setDragOverCardId] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setLaneMenuOpenId(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const projectUrl = workspaceId
          ? `/projects/${projectId}?workspaceId=${workspaceId}`
          : `/projects/${projectId}`;
        const res = await api.get(projectUrl);
        setProject(res.data);
        const projectName = res.data?.name || "";
        localStorage.setItem("activeProjectName", projectName);
        window.dispatchEvent(
          new CustomEvent("activeProjectChange", { detail: projectName })
        );
        const listsRes = await api.get(`/lists?projectId=${projectId}`);
        const fetchedLists = listsRes.data || [];
        setLists(fetchedLists);
        const cardResults = await Promise.all(
          fetchedLists.map((lane) =>
            api
              .get(`/cards?listId=${lane.id}`)
              .then((r) => ({ id: lane.id, cards: r.data || [] }))
              .catch(() => ({ id: lane.id, cards: [] }))
          )
        );
        const cardsMap = {};
        cardResults.forEach(({ id, cards }) => {
          cardsMap[id] = cards;
        });
        setCards(cardsMap);
      } catch {
        toast.error("Failed to load project");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [projectId, workspaceId]);

  useEffect(() => {
    return () => {
      localStorage.removeItem("activeProjectName");
      window.dispatchEvent(
        new CustomEvent("activeProjectChange", { detail: "" })
      );
    };
  }, []);

  const fetchCards = async (listId) => {
    const res = await api.get(`/cards?listId=${listId}`);
    setCards((prev) => ({ ...prev, [listId]: res.data || [] }));
  };

  const createLane = async () => {
    if (!newLaneTitle.trim()) return;
    try {
      await api.post("/lists", { title: newLaneTitle, projectId });
      setNewLaneTitle("");
      const res = await api.get(`/lists?projectId=${projectId}`);
      setLists(res.data || []);
      toast.success("Lane created");
    } catch {
      toast.error("Failed to create lane");
    }
  };

  const renameLane = async (laneId) => {
    if (!renameValue.trim()) return;
    try {
      await api.patch(`/lists/${laneId}`, { title: renameValue });
      toast.success("Lane renamed");
      setRenamingLaneId(null);
      setRenameValue("");
      const res = await api.get(`/lists?projectId=${projectId}`);
      setLists(res.data || []);
    } catch {
      toast.error("Failed to rename lane");
    }
  };

  const deleteLane = async (laneId) => {
    try {
      await api.delete(`/lists/${laneId}`);
      toast.success("Lane deleted");
      setDeleteLaneConfirmId(null);
      const res = await api.get(`/lists?projectId=${projectId}`);
      setLists(res.data || []);
    } catch {
      toast.error("Failed to delete lane");
    }
  };

  const createCard = async (listId) => {
    if (!newCardTitle.trim()) return;
    try {
      await api.post("/cards", { title: newCardTitle, listId });
      setNewCardTitle("");
      setAddingCardLaneId(null);
      fetchCards(listId);
      toast.success("Card added");
    } catch {
      toast.error("Failed to create card");
    }
  };

  const deleteCard = async (cardId, laneId) => {
    try {
      await api.delete(`/cards/${cardId}`);
      toast.success("Card deleted");
      fetchCards(laneId);
    } catch {
      toast.error("Failed to delete card");
    }
  };

  const handleDragStart = (e, cardId, sourceLaneId) => {
    setDraggedCard({ cardId, sourceLaneId });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, laneId, cardId = null) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverLaneId(laneId);
    setDragOverCardId(cardId);
  };

  const handleDrop = async (e, targetLaneId) => {
    e.preventDefault();
    if (!draggedCard) return;
    const { cardId, sourceLaneId } = draggedCard;
    if (sourceLaneId === targetLaneId) {
      setDraggedCard(null);
      setDragOverLaneId(null);
      setDragOverCardId(null);
      return;
    }
    try {
      await api.patch(`/cards/${cardId}`, { listId: targetLaneId });
      await fetchCards(sourceLaneId);
      await fetchCards(targetLaneId);
      toast.success("Card moved");
    } catch {
      toast.error("Failed to move card");
    }
    setDraggedCard(null);
    setDragOverLaneId(null);
    setDragOverCardId(null);
  };

  const handleDragEnd = () => {
    setDraggedCard(null);
    setDragOverLaneId(null);
    setDragOverCardId(null);
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm">Loading board...</p>
        </div>
      </div>
    );

  if (!project)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-400">
          <p className="text-lg font-semibold mb-1">Project not found</p>
          <button
            onClick={() => navigate("/workspaces")}
            className="text-sm text-blue-400 hover:underline"
          >
            Back to projects
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <div className="px-6 pt-6 pb-6">
        {/* BOARD HEADER */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg flex-shrink-0">
              <Layers size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight">
                {project.name}
              </h1>
              {project.description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                  {project.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
              {lists.length} lanes ·{" "}
              {Object.values(cards).reduce((a, c) => a + c.length, 0)} cards
            </span>
            <Input
              placeholder="New lane title..."
              value={newLaneTitle}
              onChange={(e) => setNewLaneTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") createLane();
                if (e.key === "Escape") setNewLaneTitle("");
              }}
              className="h-9 w-44 text-sm bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
            <button
              onClick={() => {
                if (newLaneTitle.trim()) createLane();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap"
            >
              <Plus size={16} />
              Add Lane
            </button>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px bg-gray-300 dark:bg-gray-700 mb-6" />

        {/* KANBAN LANES */}
        <div className="flex gap-5 overflow-x-auto pb-6 items-start">
          {lists.length === 0 && (
            <div className="flex flex-col items-center justify-center w-full py-24 text-center">
              <Layers size={36} className="mb-3 text-gray-300 dark:text-gray-700" />
              <p className="text-sm font-medium text-gray-500 dark:text-gray-500">
                No lanes yet
              </p>
              <p className="text-xs mt-1 text-gray-400 dark:text-gray-600">
                Add a lane using the input above
              </p>
            </div>
          )}

          {lists.map((lane, index) => {
            const theme = LANE_THEMES[index % LANE_THEMES.length];
            const laneCards = cards[lane.id] || [];
            const isMenuOpen = laneMenuOpenId === lane.id;
            const isRenaming = renamingLaneId === lane.id;
            const isDeleteConfirm = deleteLaneConfirmId === lane.id;
            const isDragOver = dragOverLaneId === lane.id;

            return (
              <div
                key={lane.id}
                onDragOver={(e) => handleDragOver(e, lane.id)}
                onDrop={(e) => handleDrop(e, lane.id)}
                className={`min-w-[300px] max-w-[300px] rounded-2xl border ${theme.border} ${theme.bg} flex flex-col transition-all duration-200 min-h-[420px] ${
                  isDragOver ? "ring-2 ring-indigo-400/50 scale-[1.01]" : ""
                }`}
              >
                {/* LANE HEADER */}
                <div className="px-4 pt-4 pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div
                        className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${theme.dot}`}
                      />
                      {isRenaming ? (
                        <div className="flex-1 flex gap-2">
                          <Input
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") renameLane(lane.id);
                              if (e.key === "Escape") setRenamingLaneId(null);
                            }}
                            className="h-7 text-sm"
                            autoFocus
                          />
                          <button
                            onClick={() => renameLane(lane.id)}
                            className="px-2 py-1 rounded-lg bg-indigo-600 text-white text-xs hover:bg-indigo-700 transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setRenamingLaneId(null)}
                            className="p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                          >
                            <X size={14} className="text-gray-400" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <h3 className="font-semibold text-gray-700 dark:text-gray-100 text-sm truncate">
                            {lane.title}
                          </h3>
                          {/* Count badge — themed per lane, visible in both modes */}
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${theme.badge}`}
                          >
                            {laneCards.length}
                          </span>
                        </>
                      )}
                    </div>

                    {!isRenaming && (
                      <div className="relative ml-1">
                        <button
                          onClick={() =>
                            setLaneMenuOpenId(isMenuOpen ? null : lane.id)
                          }
                          className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                        >
                          <MoreVertical size={15} />
                        </button>
                        {isMenuOpen && (
                          <div
                            ref={menuRef}
                            className="absolute right-0 top-8 z-30 w-44 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700/60 overflow-hidden"
                          >
                            <button
                              onClick={() => {
                                setRenamingLaneId(lane.id);
                                setRenameValue(lane.title);
                                setLaneMenuOpenId(null);
                              }}
                              className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                              <Pencil size={13} />
                              Rename Lane
                            </button>
                            <div className="border-t border-gray-100 dark:border-gray-700/60" />
                            <button
                              onClick={() => {
                                setDeleteLaneConfirmId(lane.id);
                                setLaneMenuOpenId(null);
                              }}
                              className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                            >
                              <Trash2 size={13} />
                              Delete Lane
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {isDeleteConfirm && (
                    <div className="mt-3 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30">
                      <p className="text-xs text-red-500 dark:text-red-400 font-medium mb-2">
                        Delete this lane and all its cards?
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => deleteLane(lane.id)}
                          className="flex-1 py-1.5 rounded-lg bg-red-500 text-white text-xs hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setDeleteLaneConfirmId(null)}
                          className="flex-1 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* THIN DIVIDER */}
                <div className={`h-px mx-3 ${theme.divider} mb-3`} />

                {/* CARDS AREA */}
                <div className="px-3 pb-1 flex flex-col gap-2.5 flex-1">
                  {laneCards.length === 0 && !isDragOver && (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        No cards yet
                      </p>
                      <p className="text-xs text-gray-300 dark:text-gray-600 mt-0.5">
                        Drop cards here or add one below
                      </p>
                    </div>
                  )}
                  {isDragOver && laneCards.length === 0 && (
                    <div className="h-16 rounded-xl border-2 border-dashed border-indigo-300 dark:border-indigo-500/40 bg-indigo-50 dark:bg-indigo-500/5 flex items-center justify-center">
                      <p className="text-xs text-indigo-400">Drop here</p>
                    </div>
                  )}
                  {laneCards.map((card) => {
                    const isDraggingThis = draggedCard?.cardId === card.id;
                    const isDropTarget = dragOverCardId === card.id;

                    return (
                      <div
                        key={card.id}
                        draggable
                        onDragStart={(e) =>
                          handleDragStart(e, card.id, lane.id)
                        }
                        onDragOver={(e) =>
                          handleDragOver(e, lane.id, card.id)
                        }
                        onDragEnd={handleDragEnd}
                        className={`group relative rounded-xl px-4 py-4 ${theme.cardBg} border ${theme.cardBorder} shadow-sm cursor-grab active:cursor-grabbing transition-all duration-150 ${
                          isDraggingThis
                            ? "opacity-40 scale-95"
                            : "hover:shadow-md hover:-translate-y-0.5"
                        } ${
                          isDropTarget ? "border-t-2 border-t-indigo-400" : ""
                        }`}
                      >
                        {/* GRIP DOTS */}
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity flex flex-col gap-[3px]">
                          <div className="flex gap-[3px]">
                            <div className="w-[3px] h-[3px] rounded-full bg-gray-500 dark:bg-gray-400" />
                            <div className="w-[3px] h-[3px] rounded-full bg-gray-500 dark:bg-gray-400" />
                          </div>
                          <div className="flex gap-[3px]">
                            <div className="w-[3px] h-[3px] rounded-full bg-gray-500 dark:bg-gray-400" />
                            <div className="w-[3px] h-[3px] rounded-full bg-gray-500 dark:bg-gray-400" />
                          </div>
                          <div className="flex gap-[3px]">
                            <div className="w-[3px] h-[3px] rounded-full bg-gray-500 dark:bg-gray-400" />
                            <div className="w-[3px] h-[3px] rounded-full bg-gray-500 dark:bg-gray-400" />
                          </div>
                        </div>

                        {/* CARD TEXT */}
                        <div className="pl-5 pr-6">
                          <p
                            className={`text-sm font-medium leading-snug ${theme.cardText}`}
                          >
                            {card.title}
                          </p>
                        </div>

                        {/* DELETE X — top right, no confirm, green hover */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCard(card.id, lane.id);
                          }}
                          className="absolute top-3 right-3 p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-all"
                        >
                          <X
                            size={13}
                            className="text-gray-400 dark:text-gray-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* ADD CARD */}
                <div className="p-3 pt-2">
                  {addingCardLaneId === lane.id ? (
                    <div className="space-y-2">
                      <Input
                        placeholder="Card title..."
                        value={newCardTitle}
                        onChange={(e) => setNewCardTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") createCard(lane.id);
                          if (e.key === "Escape") {
                            setAddingCardLaneId(null);
                            setNewCardTitle("");
                          }
                        }}
                        className="h-8 text-sm"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => createCard(lane.id)}
                          className="flex-1 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors"
                        >
                          Add Card
                        </button>
                        <button
                          onClick={() => {
                            setAddingCardLaneId(null);
                            setNewCardTitle("");
                          }}
                          className="flex-1 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setAddingCardLaneId(lane.id);
                        setNewCardTitle("");
                      }}
                      className={`flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${theme.addCard}`}
                    >
                      <Plus size={15} />
                      Add card
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Project;