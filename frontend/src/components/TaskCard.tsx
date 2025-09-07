import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Task } from '../types';
import { Edit2, Trash2, Sparkles } from 'lucide-react';
import { apiService } from '../api';

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const handleAIAnalysis = async (type: 'rewrite' | 'summarize' | 'prioritize') => {
    setIsAnalyzing(true);
    try {
      const result = await apiService.analyzeTask({
        text: task.title + (task.description ? ` - ${task.description}` : ''),
        type,
      });
      setAiResult(result.result);
    } catch (error) {
      console.error('AI analysis failed:', error);
      setAiResult('AI analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-grab active:cursor-grabbing transition-all hover:shadow-md ${
        isDragging ? 'opacity-50 rotate-2' : ''
      }`}
    >
      {/* Task Content */}
      <div className="mb-3">
        <h3 className="font-medium text-gray-900 text-sm leading-tight">
          {task.title}
        </h3>
        {task.description && (
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
            {task.description}
          </p>
        )}
      </div>

      {/* AI Analysis Result */}
      {aiResult && (
        <div className="mb-3 p-2 bg-blue-50 border border-blue-200 rounded text-xs">
          <p className="text-blue-800">{aiResult}</p>
        </div>
      )}

      {/* Task Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          {/* AI Helper Buttons */}
          <button
            onClick={() => handleAIAnalysis('rewrite')}
            disabled={isAnalyzing}
            className="p-1 text-gray-400 hover:text-blue-600 transition-colors disabled:opacity-50"
            title="Rewrite task"
          >
            <Sparkles className="h-3 w-3" />
          </button>
        </div>

        <div className="flex items-center space-x-1">
          <button
            onClick={onEdit}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            title="Edit task"
          >
            <Edit2 className="h-3 w-3" />
          </button>
          <button
            onClick={onDelete}
            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
            title="Delete task"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Loading indicator for AI */}
      {isAnalyzing && (
        <div className="mt-2 flex items-center space-x-2 text-xs text-blue-600">
          <div className="animate-spin rounded-full h-3 w-3 border-b border-blue-600"></div>
          <span>Analyzing...</span>
        </div>
      )}

      {/* Task Metadata */}
      <div className="mt-2 pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          {new Date(task.created_at).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};
