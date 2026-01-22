import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";

export default function TaskDetailsDialog({ task, onClose }) {
  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Task Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-2">
          <p>
            <strong>Title:</strong> {task.title}
          </p>
          <p>
            <strong>Description:</strong> {task.description}
          </p>
          <p>
            <strong>Priority:</strong> {task.priority}
          </p>
          <p>
            <strong>Created By:</strong> {task.createdBy}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
