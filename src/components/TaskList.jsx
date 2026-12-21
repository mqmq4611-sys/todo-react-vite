import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, filter, searchQuery, onToggle, onDelete, onEdit }) {
  const titleMap = {
    all: 'ALL TASKS',
    active: 'ACTIVE TASKS',
    completed: 'COMPLETED TASKS',
    urgent: 'URGENT TASKS',
  };

  return (
    <section className="list-card" aria-label="Task list">
      <div className="list-head">
        <h2>{titleMap[filter] || 'TASKS'}</h2>
        <span className="list-count">{String(tasks.length).padStart(2, '0')}</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">No tasks found</p>
          <p className="empty-subtitle">
            {searchQuery
              ? `Nothing matches "${searchQuery}". Try another keyword.`
              : 'Add a task above or switch the active filter.'}
          </p>
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
