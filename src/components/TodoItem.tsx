import { useState } from 'react';
import { Check, Trash2, Edit2, Calendar, Tag, AlertCircle, Clock } from 'lucide-react';
import { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleToggleComplete = () => {
    onUpdate(todo.id, { 
      completed: !todo.completed,
      completed_at: !todo.completed ? new Date().toISOString() : null
    });
  };

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || null
      });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  const isOverdue = todo.due_date && new Date(todo.due_date) < new Date() && !todo.completed;
  const isDueSoon = todo.due_date && new Date(todo.due_date) <= new Date(Date.now() + 24 * 60 * 60 * 1000) && !todo.completed;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-green-500 bg-green-50';
      default: return 'border-gray-300 bg-white';
    }
  };

  const getPriorityDot = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
    if (diffDays > 1) return `In ${diffDays} days`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className={`glass rounded-xl p-4 transition-all duration-200 hover:shadow-lg ${
      todo.completed ? 'opacity-75' : ''
    } ${isOverdue ? 'ring-2 ring-red-200' : ''} ${
      getPriorityColor(todo.priority)
    } slide-in`}>
      <div className="flex items-start gap-4">
        {/* Completion Checkbox */}
        <button
          onClick={handleToggleComplete}
          className={`todo-checkbox mt-1 ${todo.completed ? 'completed' : ''}`}
        >
          {todo.completed && <Check className="w-3 h-3 text-white" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full text-lg font-medium bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none pb-1"
                onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                autoFocus
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Add a description..."
                className="w-full text-gray-600 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none pb-1 resize-none"
                rows={2}
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveEdit}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between mb-2">
                <h3 className={`text-lg font-medium ${
                  todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
                }`}>
                  {todo.title}
                </h3>
              </div>

              {todo.description && (
                <p className={`text-gray-600 mb-3 ${
                  todo.completed ? 'line-through' : ''
                }`}>
                  {todo.description}
                </p>
              )}

              {/* Meta information */}
              <div className="flex items-center gap-4 text-sm">
                {/* Priority */}
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getPriorityDot(todo.priority)}`}></div>
                  <span className="text-gray-500 capitalize">{todo.priority}</span>
                </div>

                {/* Category */}
                {todo.category && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Tag className="w-4 h-4" />
                    <span className="capitalize">{todo.category.replace('-', ' ')}</span>
                  </div>
                )}

                {/* Due date */}
                {todo.due_date && (
                  <div className={`flex items-center gap-2 ${
                    isOverdue ? 'text-red-600' : isDueSoon ? 'text-yellow-600' : 'text-gray-500'
                  }`}>
                    {isOverdue ? <AlertCircle className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                    <span>{formatDate(todo.due_date)}</span>
                  </div>
                )}

                {/* Completed timestamp */}
                {todo.completed && todo.completed_at && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Completed {formatDate(todo.completed_at)}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit task"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}