import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ProjectState, Task, Column } from '../types/project';
import { v4 as uuidv4 } from 'uuid';

const initialState: ProjectState = {
    columns: [
        { id: 'todo', title: 'ToDo' },
        { id: 'inprogress', title: 'In Progress' },
        { id: 'completed', title: 'Completed' },
    ],
    tasks: [],
};

const projectSlice = createSlice({
    name: 'project',
    initialState,
    reducers: {
        addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'columnId'>>) => {
            const newTask: Task = {
                ...action.payload,
                id: uuidv4(),
                columnId: 'todo',
            };
            state.tasks.push(newTask);
        },
        deleteTask: (state, action: PayloadAction<string>) => {
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
        },
        moveTask: (state, action: PayloadAction<{ taskId: string; newColumnId: string }>) => {
            const task = state.tasks.find(t => t.id === action.payload.taskId);
            if (task) task.columnId = action.payload.newColumnId;
        },
        addColumn: (state, action: PayloadAction<string>) => {
            state.columns.push({ id: uuidv4(), title: action.payload });
        },
        deleteColumn: (state, action: PayloadAction<string>) => {
            state.columns = state.columns.filter(col => col.id !== action.payload);
            state.tasks = state.tasks.filter(task => task.columnId !== action.payload);
        },
        updateColumn: (state, action: PayloadAction<{ id: string; title: string }>) => {
            const col = state.columns.find(c => c.id === action.payload.id);
            if (col) col.title = action.payload.title;
        },
        reorderColumns: (state, action: PayloadAction<Column[]>) => {
            state.columns = action.payload;
        },
        markReminderSent: (state, action: PayloadAction<string>) => {
            const task = state.tasks.find(t => t.id === action.payload);
            if (task) task.reminderSent = true;
        },
    },
});

export const { addTask, moveTask, addColumn, deleteColumn, updateColumn, reorderColumns, markReminderSent, deleteTask } = projectSlice.actions;
export default projectSlice.reducer;