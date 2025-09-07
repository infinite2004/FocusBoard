import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { X, Sparkles, Wand2, FileText, Target } from 'lucide-react';
import { apiService } from '../api';

interface TaskModalProps {
  task?: Task | null;
  onSave: (data: { title: string; description: string }) => void;
  onClose: () => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({ task, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

  const isEditing = !!task;

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
    } else {
      setTitle('');
      setDescription('');
    }
    setAiResult(null);
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSave({ title: title.trim(), description: description.trim() });
    }
  };

  const handleAIAnalysis = async (type: 'rewrite' | 'summarize' | 'prioritize') => {
    const text = title + (description ? ` - ${description}` : '');
    if (!text.trim()) return;

    setIsAnalyzing(true);
    try {
      const result = await apiService.analyzeTask({ text, type });
      setAiResult(result.result);
    } catch (error) {
      console.error('AI analysis failed:', error);
      setAiResult('AI analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const applyAIResult = () => {
    if (aiResult) {
      // Try to parse if it's a rewritten task
      if (aiResult.includes(':')) {
        const parts = aiResult.split(':');
        if (parts.length >= 2) {
          setTitle(parts[0].trim());
          setDescription(parts.slice(1).join(':').trim());
        } else {
          setTitle(aiResult);
        }
      } else {
        setTitle(aiResult);
      }
      setAiResult(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Enter task title..."
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Enter task description..."
            />
          </div>

          {/* AI Helpers */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">AI Helpers</h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleAIAnalysis('rewrite')}
                disabled={isAnalyzing || !title.trim()}
                className="flex flex-col items-center p-3 text-xs border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Wand2 className="h-4 w-4 mb-1 text-blue-600" />
                <span>Rewrite</span>
              </button>
              <button
                type="button"
                onClick={() => handleAIAnalysis('summarize')}
                disabled={isAnalyzing || !title.trim()}
                className="flex flex-col items-center p-3 text-xs border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FileText className="h-4 w-4 mb-1 text-green-600" />
                <span>Summarize</span>
              </button>
              <button
                type="button"
                onClick={() => handleAIAnalysis('prioritize')}
                disabled={isAnalyzing || !title.trim()}
                className="flex flex-col items-center p-3 text-xs border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Target className="h-4 w-4 mb-1 text-orange-600" />
                <span>Priority</span>
              </button>
            </div>

            {/* AI Result */}
            {aiResult && (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <div className="flex items-start justify-between">
                  <p className="text-sm text-blue-800 flex-1">{aiResult}</p>
                  <button
                    type="button"
                    onClick={applyAIResult}
                    className="ml-2 text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}

            {/* Loading indicator */}
            {isAnalyzing && (
              <div className="mt-3 flex items-center space-x-2 text-sm text-blue-600">
                <div className="animate-spin rounded-full h-4 w-4 border-b border-blue-600"></div>
                <span>Analyzing with AI...</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              {isEditing ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
