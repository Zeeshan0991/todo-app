import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function ToDoItem({
  task,
  index,
  deleteTask,
  moveTaskUp,
  moveTaskDown,
  viewTaskDetails,
  editTask,
}) {
  return (
    <Card className="p-4 flex flex-col gap-3">
      <div>
        <h3 className="font-semibold text-lg">{task.name}</h3>
        <p className="text-sm text-muted-foreground">{task.description}</p>
        <p className="text-sm">Priority: {task.priority}</p>
      </div>

      <td className="flex gap-2 justify-end">
        {/* Edit */}
        <Button variant="outline" onClick={() => onEdit(task)}>
          Edit
        </Button>

        {/* Details */}
        <Button variant="secondary" onClick={() => onView(task)}>
          Details
        </Button>

        {/* Delete */}
        <Button variant="destructive" onClick={() => onDelete(task.id)}>
          Delete
        </Button>
      </td>
    </Card>
  );
}

export default ToDoItem;
