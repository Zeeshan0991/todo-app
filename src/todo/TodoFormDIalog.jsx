import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TodoFormDialog({
  open,
  onClose,
  onSubmit,
  defaultValues,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      priority: "",
      createdBy: "",
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset({ ...defaultValues });
    } else {
      reset({
        name: "",
        description: "",
        priority: "",
        createdBy: "",
      });
    }
  }, [defaultValues, reset]);

  const handleCancel = () => {
    if (defaultValues) {
      reset({ ...defaultValues });
    } else {
      reset({
        name: "",
        description: "",
        priority: "",
        createdBy: "",
      });
    }
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {defaultValues ? "Edit Task" : "Add Task"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* TITLE */}
          <Input
            placeholder="Task title"
            {...register("name", {
              required: "Task title is required",
            })}
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}

          {/* DESCRIPTION */}
          <Input
            placeholder="Description"
            {...register("description", {
              required: "Description is required",
            })}
          />
          {errors.description && (
            <p className="text-sm text-red-500">
              {errors.description.message}
            </p>
          )}

          {/* PRIORITY */}
          <Input
            placeholder="Priority"
            {...register("priority", {
              required: "Priority is required",
            })}
          />
          {errors.priority && (
            <p className="text-sm text-red-500">
              {errors.priority.message}
            </p>
          )}

          {/* CREATED BY */}
          <Input
            placeholder="Created By"
            {...register("createdBy", {
              required: "Created by is required",
            })}
          />
          {errors.createdBy && (
            <p className="text-sm text-red-500">
              {errors.createdBy.message}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {defaultValues ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
