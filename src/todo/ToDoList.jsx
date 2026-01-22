import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";


import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "../components/ui/table";

import TaskDetailsDialog from "./TaskDetailsDialog";
import { DialogDemo } from "./EditTaskDialog";

export default function ToDoList() {

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    priority: "",
    createdBy: "",
  });

  


  const [selectedTask, setSelectedTask] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  const addTask = () => {
    if (!form.name) return;

    setTasks([
      {
        id: Date.now(),
        ...form,
        createdAt: new Date().toLocaleString(),
      },
      ...tasks,

    ]);



    setForm({
      name: "",
      description: "",
      priority: "",
      createdBy: "",
    });
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const moveUp = (index) => {
    if (index === 0) return;
    const updated = [...tasks];
    [updated[index - 1], updated[index]] =
      [updated[index], updated[index - 1]];
    setTasks(updated);
  };

  const moveDown = (index) => {
    if (index === tasks.length - 1) return;
    const updated = [...tasks];
    [updated[index + 1], updated[index]] =
      [updated[index], updated[index + 1]];
    setTasks(updated);
  };

  return (
    <div className="min-h-screen bg-muted flex justify-center items-start p-10">
      <Card className="w-[1100px] p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center">Todo List</h1>

        {/* ADD TASK FORM */}
        <div className="grid grid-cols-4 gap-3">
          <Input
            placeholder="Task title"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            placeholder="Descriptions"
   //         value={form.description}
            //onChange={(e) =>
            //  setForm({ ...form, description: e.target.value })
          //  }
          />
          <Input
            placeholder="Priority"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          />
          <Input
            placeholder="Created by"
            value={form.createdBy}
            onChange={(e) =>
              setForm({ ...form, createdBy: e.target.value })
            }
          />
        </div>

        <Button className="w-full" onClick={addTask}>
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
            {tasks.map((task, index) => (
              <TableRow key={task.id}>
                <TableCell>{task.name}</TableCell>
                <TableCell>{task.description}</TableCell>
                <TableCell>{task.priority}</TableCell>
                <TableCell>{task.createdBy}</TableCell>

                {/* ✅ FIXED ACTION CELL */}
                <TableCell className="whitespace-normal overflow-visible">
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => moveUp(index)}>
                      ↑
                    </Button>

                    <Button size="sm" variant="outline" onClick={() => moveDown(index)}>
                      ↓
                    </Button>

                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedTask(task);
                        setOpenDetails(true);
                      }}
                    >
                      Details
                    </Button>

                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setSelectedTask(task);
                        setOpenEdit(true);
                      }}
                    >
                      Edit
                    </Button>

                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* DIALOGS */}
        <TaskDetailsDialog
          task={selectedTask}
          open={openDetails}
          onClose={() => setOpenDetails(false)}
        />
      </Card>
      {/* <EditTaskDialog
          task={selectedTask}
          open={openEdit}
          onClose={() => setOpenEdit(false)}
          onUpdate={updateTask}

        /> */}
        
        <DialogDemo/>
          
    </div>
  );
}
