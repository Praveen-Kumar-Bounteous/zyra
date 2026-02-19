import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '@/store/projectSlice';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';

const CreateTaskModal = () => {
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        title: '',
        assignee: '',
        dueDate: '',
        description: '',
        priority: 'Medium' as any,
        tags: [] as string[]
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(addTask(formData));
        setOpen(false);
        setFormData({ title: '', assignee: '', dueDate: '', description: '', priority: 'Medium', tags: [] });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                    <Plus className="w-4 h-4 mr-2" /> Create Task
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] w-[95vw] max-h-[90vh] overflow-y-auto rounded-lg">
                <DialogHeader>
                    <DialogTitle>Create New Task</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new task.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <Input 
                        placeholder="Task title" 
                        required 
                        value={formData.title} 
                        onChange={e => setFormData({ ...formData, title: e.target.value })} 
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input 
                            placeholder="Assignee" 
                            value={formData.assignee} 
                            onChange={e => setFormData({ ...formData, assignee: e.target.value })} 
                        />

                        <Input
                            type="datetime-local"
                            required
                            value={formData.dueDate}
                            onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                        />
                    </div>
                    <Select onValueChange={(v) => setFormData({ ...formData, priority: v })}>
                        <SelectTrigger>
                            <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                    </Select>
                    <textarea
                        className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Description"
                        rows={3}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                    />
                    <Button type="submit" className="w-full">Create</Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default CreateTaskModal;