import { useState, useEffect } from 'react';
import { CheckSquare, Sparkles, Target, TrendingUp } from 'lucide-react';
import { Todo } from '../types/todo';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { db } from '../lib/supabase';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const data = await db.getAll('todos');
      setTodos(data);
    } catch (error) {
      console.error('Error loading todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData: Omit<Todo, 'id' | 'created_at' | 'updated_at' | 'completed_at'>) => {
    try {
      const newTodo = await db.create('todos', todoData);
      setTodos([newTodo, ...todos]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const handleUpdateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      const updatedTodo = await db.update('todos', id, updates);
      if (updatedTodo) {
        setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
      }
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await db.delete('todos', id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const completionRate = todos.length > 0 ? (todos.filter(t => t.completed).length / todos.length) * 100 : 0;
  const todayTasks = todos.filter(t => {
    if (!t.due_date) return false;
    const today = new Date().toDateString();
    const taskDate = new Date(t.due_date).toDateString();
    return today === taskDate;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <CheckSquare className="w-16 h-16 text-blue-500 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 rounded-2xl">
              <CheckSquare className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Your Daily
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Productivity Hub
              </span>
            </h1>
          </div>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Stay organized, focused, and accomplish more with beautiful task management 
            that adapts to your workflow.
          </p>

          {/* Quick Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center mb-2">
                <Target className="w-5 h-5 text-blue-500" />
                <span className="text-2xl font-bold text-gray-900">{completionRate.toFixed(0)}%</span>
              </div>
              <p className="text-sm text-gray-600">Completion Rate</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center mb-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-2xl font-bold text-gray-900">{todayTasks.length}</span>
              </div>
              <p className="text-sm text-gray-600">Due Today</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center mb-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <span className="text-2xl font-bold text-gray-900">{todos.filter(t => !t.completed).length}</span>
              </div>
              <p className="text-sm text-gray-600">Active Tasks</p>
            </div>
          </div>
        </div>

        {/* Add Todo Form */}
        <TodoForm onAdd={handleAddTodo} />

        {/* Todo List */}
        <TodoList
          todos={todos}
          onUpdate={handleUpdateTodo}
          onDelete={handleDeleteTodo}
          onRefresh={loadTodos}
        />

        {/* Motivational Section (when no tasks) */}
        {todos.length === 0 && (
          <div className="text-center py-16">
            <div className="glass rounded-2xl p-12 max-w-2xl mx-auto">
              <CheckSquare className="w-20 h-20 text-blue-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready to Get Things Done?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Add your first task above and start building momentum. 
                Every great achievement begins with a single step.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Set Priorities</h4>
                    <p className="text-sm text-gray-600">Focus on what matters most with smart prioritization.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Track Progress</h4>
                    <p className="text-sm text-gray-600">Watch your productivity grow with visual progress tracking.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Stay Organized</h4>
                    <p className="text-sm text-gray-600">Categories and due dates keep everything in perfect order.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}