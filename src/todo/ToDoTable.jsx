import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Button } from "../components/ui/button";

export default function ToDoTable({
  tasks,
  onDelete,
  onMoveUp,
  onMoveDown,
  onDetails,
  onEdit,
}) {
  if (!tasks.length) {
    return <p className="text-center text-muted-foreground">No tasks yet</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Created By</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {tasks.map((task, index) => (
          <TableRow key={task.id}>
            <TableCell>{task.title}</TableCell>
            <TableCell>{task.description}</TableCell>
            <TableCell>{task.priority}</TableCell>
            <TableCell>{task.createdBy}</TableCell>

            <TableCell className="flex justify-end gap-2">
              <Button size="sm" variant="outline" onClick={() => onMoveUp(index)}>↑</Button>
              <Button size="sm" variant="outline" onClick={() => onMoveDown(index)}>↓</Button>
              <Button size="sm" variant="secondary" onClick={() => onDetails(task)}>Details</Button>
              <Button size="sm" variant="outline" onClick={() => onEdit(task)}>Edit</Button>
              <Button size="sm" variant="destructive" onClick={() => onDelete(task.id)}>
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
