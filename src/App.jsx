import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';

const STORAGE_KEY = 'todo_react_vite_tasks_v2';
const THEME_KEY = 'todo_react_vite_theme_v2';
const VALID_PRIORITIES = new Set(['High', 'Medium', 'Low']);

function toISODate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const INITIAL_TASKS = [
  { id: '1', title: 'Report', dueDate: toISODate(-2), priority: 'Medium', completed: true },
  { id: '2', title: 'Report', dueDate: toISODate(-1), priority: 'High', completed: false },
  { id: '3', title: 'Lab report', dueDate: toISODate(0), priority: 'High', completed: false },
  { id: '4', title: 'Submit work', dueDate: toISODate(1), priority: 'Medium', completed: false },
  { id: '5', title: 'Organize study notes', dueDate: '', priority: 'Low', completed: false },
];

function loadSavedTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_TASKS;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return INITIAL_TASKS;

    return parsed
      .filter((item) => item && typeof item === 'object' && typeof item.title === 'string' && item.title.trim())
      .map((item, idx) => ({
        id: typeof item.id === 'string' && item.id ? item.id : `restored-${Date.now()}-${idx}`,
        title: item.title.trim(),
        dueDate: typeof item.dueDate === 'string' ? item.dueDate : '',
        priority: VALID_PRIORITIES.has(item.priority) ? item.priority : 'Medium',
        completed: Boolean(item.completed),
      }));
  } catch {
    return INITIAL_TASKS;
  }
}

function loadSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function isUrgent(task) {
  if (task.completed) return false;
  if (task.priority === 'High') return true;
  if (!task.dueDate || typeof task.dueDate !== 'string') return false;
  const parts = task.dueDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;
  const [y, m, d] = parts;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(y, m - 1, d);
  due.setHours(0, 0, 0, 0);
  return due <= today;
}

export default function App() {
  const [tasks, setTasks] = useState(loadSavedTasks);
  const [theme, setTheme] = useState(loadSavedTheme);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const counts = useMemo(() => {
    const active = tasks.filter((t) => !t.completed).length;
    const completed = tasks.filter((t) => t.completed).length;
    const urgent = tasks.filter(isUrgent).length;
    return { all: tasks.length, active, completed, urgent };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      if (filter === 'active' && task.completed) return false;
      if (filter === 'completed' && !task.completed) return false;
      if (filter === 'urgent' && !isUrgent(task)) return false;
      if (q && !task.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tasks, filter, searchQuery]);

  const handleAddTask = ({ title, dueDate, priority }) => {
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      dueDate,
      priority: VALID_PRIORITIES.has(priority) ? priority : 'Medium',
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleEditTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  return (
    <div className="app-shell">
      <main className="container">
        <Header
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          completedCount={counts.completed}
          totalCount={counts.all}
        />

        <section className="hero">
          <p className="eyebrow">YOUR DESK, AT A GLANCE</p>
          <div className="hero-row">
            <h2 className="hero-title">A little more in order.</h2>
            <span className="storage-pill">● Saved locally in React</span>
          </div>
        </section>

        <TaskForm onAddTask={handleAddTask} />

        <TaskFilters
          filter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          counts={counts}
        />

        <TaskList
          tasks={filteredTasks}
          filter={filter}
          searchQuery={searchQuery}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />
      </main>
    </div>
  );
}
