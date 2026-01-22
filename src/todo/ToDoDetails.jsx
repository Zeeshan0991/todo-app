import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function ToDoDetails({ task, onBack }) {
  return (
    <Card className="w-[600px] p-6 space-y-3">
      <h2 className="text-xl font-bold">Task Details</h2>

      <p><b>Title:</b> {task.name}</p>
      <p><b>Description:</b> {task.description}</p>
      <p><b>Priority:</b> {task.priority}</p>
      <p><b>Created By:</b> {task.createdBy}</p>

      <Button onClick={onBack}>Back</Button>
    </Card>
  );
}
