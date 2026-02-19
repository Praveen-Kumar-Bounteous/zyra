import { useMemo } from 'react'; // Add useMemo
import { useDroppable } from '@dnd-kit/core';
import type { Column, Task } from '@/types/project';
import TaskCard from './TaskCard';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ColumnProps {
  column: Column;
  tasks: Task[];
}

const ColumnContainer = ({ column, tasks }: ColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  // 1. Define the priority order mapping
  const priorityWeight = {
    High: 1,
    Medium: 2,
    Low: 3,
  };

  // 2. Sort the tasks: High first, then Medium, then Low
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const weightA = priorityWeight[a.priority] || 4;
      const weightB = priorityWeight[b.priority] || 4;
      return weightA - weightB;
    });
  }, [tasks]);

  return (
    <div className="flex flex-col w-80 shrink-0 h-full max-h-[calc(100vh-200px)]">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-sm text-slate-700 uppercase tracking-wider">
            {column.title}
          </h3>
          <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
            {tasks.length}
          </span>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Droppable Area */}
      <div
        ref={setNodeRef}
        className={`flex-1 rounded-xl p-2 transition-colors duration-200 min-h-[150px] ${
          isOver ? 'bg-slate-200/50 outline-2 outline-dashed outline-slate-300' : 'bg-slate-100/50'
        }`}
      >
        <div className="space-y-3">
          {/* 3. Use sortedTasks instead of tasks */}
          {sortedTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
        
        {tasks.length === 0 && !isOver && (
          <div className="h-24 flex items-center justify-center text-slate-400 text-xs italic">
            No tasks here
          </div>
        )}
      </div>
    </div>
  );
};

export default ColumnContainer;