import { useDraggable } from '@dnd-kit/core';
import type { Task } from '@/types/project';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { deleteTask } from '@/store/projectSlice';

interface TaskCardProps {
    task: Task;
}

const TaskCard = ({ task }: TaskCardProps) => {
    const dispatch = useDispatch();
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: task.id,
    });

    const style = transform
        ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
        : undefined;

    const priorityColor = {
        High: "bg-red-100 text-red-700 border-red-200",
        Medium: "bg-amber-100 text-amber-700 border-amber-200",
        Low: "bg-green-100 text-green-700 border-green-200",
    }[task.priority];

    return (
        <div className="mb-3 last:mb-0">
            <div
                ref={setNodeRef}
                style={style}
                {...listeners}
                {...attributes}
                className="cursor-grab active:cursor-grabbing touch-none"
            >
                <Card className="hover:border-primary/50 transition-colors shadow-sm relative">
                    <CardContent className="p-3 sm:p-4 space-y-3">

                        {/* Title + Priority + Delete */}
                        <div className="flex justify-between items-start gap-2">
                            <h4 className="text-sm font-semibold text-slate-900 leading-tight">
                                {task.title}
                            </h4>

                            <div className="flex items-center gap-1">
                                <Badge
                                    variant="outline"
                                    className={`${priorityColor} text-[10px] px-1.5 py-0 shrink-0`}
                                >
                                    {task.priority}
                                </Badge>

                                {/* Delete Icon */}
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation(); // Prevents the drag-and-drop logic from firing
                                        dispatch(deleteTask(task.id));
                                    }}
                                    // dnd-kit uses pointer events, so we must stop it here too
                                    onPointerDown={(e) => e.stopPropagation()}
                                    className="p-1 rounded hover:bg-red-100 relative z-10"
                                >
                                    <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
                                    <span className="sr-only">Delete Task</span>
                                </button>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-slate-500 line-clamp-2">
                            {task.description}
                        </p>

                        {/* Due Date + Assignee */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                            <div className="flex items-center gap-1.5 text-slate-500">
                                <Calendar className="w-3 h-3" />
                                <span className="text-[10px] font-medium">
                                    {task.dueDate || "No date"}
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-0.5 rounded-full">
                                <User className="w-3 h-3 text-slate-600" />
                                <span className="text-[10px] font-medium text-slate-700">
                                    {task.assignee || "Unassigned"}
                                </span>
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default TaskCard;
