import { useState } from 'react';

function parseLocalDate(dueDate) {
  if (!dueDate || typeof dueDate !== 'string') return null;
  const parts = dueDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [y, m, d] = parts;
  const date = new Date(y, m - 1, d);
  date.setHours(0, 0, 0, 0);
  return date;
}

function getDueBadge(dueDate, completed) {
  if (completed) return null;
  const due = parseLocalDate(dueDate);
  if (!due) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (due < today) return { label: 'Overdue', className: 'badge-overdue' };
  if (due.getTime() === today.getTime()) return { label: 'Due today', className: 'badge-today' };
  return null;
}

function formatDueDate(dueDate) {
  const date = parseLocalDate(dueDate);
  if (!date) return 'No due date';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftDate, setDraftDate] = useState(task.dueDate || '');
  const [draftPriority, setDraftPriority] = useState(task.priority || 'Medium');
  const [editError, setEditError] = useState('');

  const dueBadge = getDueBadge(task.dueDate, task.completed);

  const handleStartEdit = () => {
    setDraftTitle(task.title);
    setDraftDate(task.dueDate || '');
    setDraftPriority(task.priority || 'Medium');
    setEditError('');
    setIsEditing(true);
  };

  const handleSave = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError('Task title cannot be empty.');
      return;
    }
    onEdit(task.id, {
      title: trimmed,
      dueDate: draftDate,
      priority: draftPriority,
    });
    setEditError('');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftTitle(task.title);
    setDraftDate(task.dueDate || '');
    setDraftPriority(task.priority || 'Medium');
    setEditError('');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="task-item editing">
        <div className="edit-panel">
          <div className="edit-head">
            <span className="edit-title">TASK DETAILS</span>
            <span className="edit-hint">Enter to save · Esc to cancel</span>
          </div>
          <input
            type="text"
            className="task-input edit-title-input"
            value={draftTitle}
            maxLength={120}
            aria-label="Edit task title"
            aria-invalid={Boolean(editError)}
            onChange={(e) => {
              setDraftTitle(e.target.value);
              if (editError) setEditError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            autoFocus
          />
          {editError && (
            <p className="form-error edit-error" role="alert">
              {editError}
            </p>
          )}
          <div className="edit-actions">
            <div className="edit-date-group">
              <input
                type="date"
                className="date-input"
                value={draftDate}
                aria-label="Edit due date"
                onChange={(e) => setDraftDate(e.target.value)}
              />
              <select
                className="priority-select"
                value={draftPriority}
                aria-label="Edit task priority"
                onChange={(e) => setDraftPriority(e.target.value)}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              {draftDate && (
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => setDraftDate('')}
                >
                  Clear date
                </button>
              )}
            </div>
            <div className="edit-btns">
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={handleSave}>
                Save changes
              </button>
            </div>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li
      className={`task-item ${task.completed ? 'completed' : ''} ${
        dueBadge?.className === 'badge-overdue' ? 'is-overdue' : ''
      }`}
    >
      <div className="task-main">
        <button
          type="button"
          className={`check-btn ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as active`
              : `Mark "${task.title}" as completed`
          }
        >
          {task.completed ? '✓' : ''}
        </button>

        <div className="task-content">
          <div className="task-title-row">
            <span className="task-title">{task.title}</span>
            {dueBadge && <span className={`badge ${dueBadge.className}`}>{dueBadge.label}</span>}
            {!task.completed && (
              <span className={`badge badge-priority priority-${(task.priority || 'Medium').toLowerCase()}`}>
                {task.priority || 'Medium'}
              </span>
            )}
          </div>
          <span className="task-date">{formatDueDate(task.dueDate)}</span>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={handleStartEdit}
          aria-label={`Edit "${task.title}"`}
          title="Edit"
        >
          ✎
        </button>
        <button
          type="button"
          className="icon-btn delete"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
          title="Delete"
        >
          🗑
        </button>
      </div>
    </li>
  );
}
