import { useState } from "react";
import ToDoList from "./ToDoList";
import ToDoDetails from "./ToDoDetails";
import EditTask from "./EditTask";

export default function ToDoPage() {
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState("list");
  const [selectedTask, setSelectedTask] = useState(null);

  // 🔼 Move task up
  const moveUp = (index) => {
    if (index === 0) return;
    const newTasks = [...tasks];
    [newTasks[index - 1], newTasks[index]] =
      [newTasks[index], newTasks[index - 1]];
    setTasks(newTasks);
  };

  // 🔽 Move task down
  const moveDown = (index) => {
    if (index === tasks.length - 1) return;
    const newTasks = [...tasks];
    [newTasks[index + 1], newTasks[index]] =
      [newTasks[index], newTasks[index + 1]];
    setTasks(newTasks);
  };

  // ❌ Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="flex justify-center mt-10">
      {view === "list" && (
        <ToDoList
          tasks={tasks}
          setTasks={setTasks}
          moveUp={moveUp}
          moveDown={moveDown}
          deleteTask={deleteTask}
          onDetails={(task) => {
            setSelectedTask(task);
            setView("details");
          }}
          onEdit={(task) => {
            setSelectedTask(task);
            setView("edit");
          }}
        />
      )}

      {view === "details" && (
        <ToDoDetails task={selectedTask} onBack={() => setView("list")} />
      )}

      {view === "edit" && (
        <EditTask
          task={selectedTask}
          tasks={tasks}
          setTasks={setTasks}
          onBack={() => setView("list")}
        />
      )}
    </div>
  );
}
