import { DndContext, closestCorners } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { moveTask } from '@/store/projectSlice';
import ColumnContainer from '../components/board/Column';
import CreateTaskModal from '../components/board/CreateTaskModal';

const BoardPage = () => {
  const { columns, tasks } = useSelector((state: RootState) => state.project);
  const dispatch = useDispatch();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const newColumnId = over.id as string;

    dispatch(moveTask({ taskId, newColumnId }));
  };

  return (
    <div className="h-full flex flex-col p-4 sm:p-6">

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Kanban Board</h1>
        <CreateTaskModal />
      </div>

      {/* Board Section */}
      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 items-start scrollbar-thin">
          {columns.map((col) => (
            <ColumnContainer
              key={col.id}
              column={col}
              tasks={tasks.filter(t => t.columnId === col.id)}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
};

export default BoardPage;