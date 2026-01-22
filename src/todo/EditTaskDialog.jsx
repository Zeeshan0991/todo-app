// import { useState, useEffect } from "react";

// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../dialog";

// import { Input } from "../input";
// import { Button } from "../button";

// export default function EditTaskDialog({ task, open, onClose, onUpdate }) {
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     priority: "",
//     createdBy: "",
//   });

//   useEffect(() => {
//     if (task) {
//       setForm({
//         title: task.title,
//         description: task.description,
//         priority: task.priority,
//         createdBy: task.createdBy,
//       });
//     }
//   }, [task]);

//   const handleUpdate = () => {
//     onUpdate({ ...task, ...form });
//     onClose();
//   };

//   if (!task) return null;

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-md">
//         <DialogHeader>
//           <DialogTitle>Edit Task</DialogTitle>
//         </DialogHeader>

//         <div className="space-y-3">
//           <Input
//             placeholder="Title"
//             value={form.title}
//             onChange={(e) => setForm({ ...form, title: e.target.value })}
//           />
//           <Input
//             placeholder="Description"
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />
//           <Input
//             placeholder="Priority"
//             value={form.priority}
//             onChange={(e) => setForm({ ...form, priority: e.target.value })}
//           />
//           <Input
//             placeholder="Created by"
//             value={form.createdBy}
//             onChange={(e) => setForm({ ...form, createdBy: e.target.value })}
//           />

//           <Button className="w-full" onClick={handleUpdate}>
//             Update Task
//           </Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
//import { Label } from "@/components/ui/label"

export function DialogDemo() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              {/* <Label htmlFor="name-1">Name</Label> */}
              <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              {/* <Label htmlFor="username-1">Username</Label> */}
              <Input id="username-1" name="username" defaultValue="@peduarte" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

