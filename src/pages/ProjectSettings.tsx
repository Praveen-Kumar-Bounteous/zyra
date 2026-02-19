import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store/store';
import { reorderColumns, addColumn, deleteColumn, updateColumn } from '@/store/projectSlice';
import { DndContext, closestCenter } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GripVertical, Plus, Trash2 } from 'lucide-react';

const SortableItem = ({ col }: { col: any }) => {
  const dispatch = useDispatch();
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: col.id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border mb-2">
      <div {...attributes} {...listeners} className="cursor-grab">
        <GripVertical className="text-slate-400" />
      </div>
      <Input 
        value={col.title} 
        onChange={(e) => dispatch(updateColumn({ id: col.id, title: e.target.value }))}
        className="bg-white"
      />
      <Button variant="ghost" size="icon" onClick={() => dispatch(deleteColumn(col.id))}>
        <Trash2 className="h-4 w-4 text-red-500" />
      </Button>
    </div>
  );
};

const ProjectSettings = () => {
  const columns = useSelector((state: RootState) => state.project.columns);
  const dispatch = useDispatch();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = columns.findIndex(c => c.id === active.id);
      const newIndex = columns.findIndex(c => c.id === over?.id);
      dispatch(reorderColumns(arrayMove(columns, oldIndex, newIndex)));
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Project Settings</h1>
      <div className="mb-8">
        <h2 className="text-sm font-semibold mb-4 text-slate-500 uppercase tracking-wider">Manage Columns</h2>
        
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={columns.map(c => c.id)} strategy={verticalListSortingStrategy}>
            {columns.map(col => <SortableItem key={col.id} col={col} />)}
          </SortableContext>
        </DndContext>

        <Button 
          variant="outline" 
          className="mt-4 border-dashed w-full" 
          onClick={() => dispatch(addColumn('New Column'))}
        >
          <Plus className="h-4 w-4 mr-2" /> Add Column
        </Button>
      </div>
    </div>
  );
};

export default ProjectSettings;