export interface Todo {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface TodoFormData {
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  category?: string;
  due_date?: string;
}

export interface TodoFilters {
  status: 'all' | 'active' | 'completed';
  category: string;
  priority?: 'low' | 'medium' | 'high';
  search?: string;
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
  overdue: number;
  completionRate: number;
}