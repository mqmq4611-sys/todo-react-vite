import { useState } from 'react';

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Please enter a task title.');
      return;
    }

    onAddTask({
      title: trimmed,
      dueDate: dueDate || '',
      priority,
    });

    setTitle('');
    setDueDate('');
    setPriority('Medium');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <input
          type="text"
          className="task-input"
          placeholder="+ What needs to be done?"
          value={title}
          maxLength={120}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          aria-label="New task title"
          aria-invalid={Boolean(error)}
        />

        <input
          type="date"
          className="date-input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
          title="Due date (optional)"
        />

        <select
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
          title="Priority"
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <button type="submit" className="btn-primary">
          Add task
        </button>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
