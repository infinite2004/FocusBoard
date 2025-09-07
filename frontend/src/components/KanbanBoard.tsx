import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Task, Column } from '../types';
import { TaskCard } from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const columns: Column[] = [
  { id: 'todo', title: 'To Do', color: 'bg-gray-100' },
  { id: 'doing', title: 'Doing', color: 'bg-blue-100' },
  { id: 'done', title: 'Done', color: 'bg-green-100' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onEditTask,
  onDeleteTask,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((column) => (
        <ColumnComponent
          key={column.id}
          column={column}
          tasks={tasks.filter(task => task.status === column.id)}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
};

interface ColumnComponentProps {
  column: Column;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const ColumnComponent: React.FC<ColumnComponentProps> = ({
  column,
  tasks,
  onEditTask,
  onDeleteTask,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div className="flex flex-col">
      {/* Column Header */}
      <div className={`${column.color} rounded-t-lg px-4 py-3 border-b border-gray-200`}>
        <h2 className="text-lg font-semibold text-gray-800">
          {column.title}
        </h2>
        <span className="text-sm text-gray-600">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      {/* Column Content */}
      <div
        ref={setNodeRef}
        className={`${column.color} rounded-b-lg min-h-[400px] p-4 transition-colors ${
          isOver ? 'bg-opacity-80' : ''
        }`}
      >
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))}
          
          {tasks.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <p className="text-sm">No tasks yet</p>
              <p className="text-xs mt-1">Drag tasks here or create new ones</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
