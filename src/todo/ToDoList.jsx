import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

import TodoFormDialog from "./TodoFormDialog";
import ConfirmDeleteDialog from "./ConfirmDeleteDialog";
import TaskDetailsDialog from "./TaskDetailsDialog";

export default function ToDoList() {
  const [tasks, setTasks] = useState([]);

  const [openForm, setOpenForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [openDelete, setOpenDelete] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const [openDetails, setOpenDetails] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // ➕ ADD TASK
  const handleAdd = (data) => {
    setTasks([{ id: Date.now(), ...data }, ...tasks]);
    setOpenForm(false);
  };

  // ✏️ SAVE EDITED TASK
  const handleEdit = (data) => {
    setTasks(
      tasks.map((t) =>
        t.id === editingTask.id ? { ...t, ...data } : t
      )
    );
    setEditingTask(null);
    setOpenForm(false);
  };

  // ✏️ OPEN EDIT FORM
  const handleEditClick = (task) => {
    setEditingTask(task);
    setOpenForm(true);
  };

  // ❌ CONFIRM DELETE
  const confirmDelete = () => {
    setTasks(tasks.filter((t) => t.id !== taskToDelete.id));
    setTaskToDelete(null);
    setOpenDelete(false);
  };

  return (
    <div className="min-h-screen bg-muted flex justify-center p-10">
      <Card className="w-[1100px] p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center">Todo List</h1>

        {/* ADD BUTTON */}
        <Button
          onClick={() => {
            setEditingTask(null);
            setOpenForm(true);
          }}
        >
          Add Task
        </Button>

        {/* TABLE */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Created By</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>{task.name}</TableCell>
                <TableCell>{task.description}</TableCell>
                <TableCell>{task.priority}</TableCell>
                <TableCell>{task.createdBy}</TableCell>

                <TableCell className="flex gap-2">
                  {/* DETAILS */}
                  <Button
                    size="sm"
                    onClick={() => {
                      setSelectedTask(task);
                      setOpenDetails(true);
                    }}
                  >
                    Details
                  </Button>

                  {/* EDIT */}
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleEditClick(task)}
                  >
                    Edit
                  </Button>

                  {/* DELETE */}
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      setTaskToDelete(task);
                      setOpenDelete(true);
                    }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* ADD / EDIT FORM */}
      <TodoFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        defaultValues={editingTask}
        onSubmit={editingTask ? handleEdit : handleAdd}
      />

      {/* DELETE CONFIRMATION */}
      <ConfirmDeleteDialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={confirmDelete}
      />

      {/* DETAILS DIALOG */}
      <TaskDetailsDialog
        task={selectedTask}
        open={openDetails}
        onClose={() => setOpenDetails(false)}
      />
    </div>
  );
}
