import { useState } from "react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

export default function EditTask({ task, tasks, setTasks, onBack }) {
  const [form, setForm] = useState(task);

  const saveTask = () => {
    setTasks(tasks.map((t) => (t.id === task.id ? form : t)));
    onBack();
  };

  return (
    <Card className="w-[600px] p-6 space-y-3">
      <h2 className="text-xl font-bold">Edit Task</h2>

      <Input value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />

      <Input 
        onChange={(e) => setForm({ ...form, description: e.target.value })} />

      <Input value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })} />

      <Input value={form.createdBy}
        onChange={(e) => setForm({ ...form, createdBy: e.target.value })} />

      <Button onClick={saveTask}>Save</Button>
      <Button variant="outline" onClick={onBack}>Cancel</Button>
    </Card>
  );
}
