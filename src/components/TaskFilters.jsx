const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
  { id: 'urgent', label: 'Urgent' },
];

export default function TaskFilters({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  counts,
}) {
  return (
    <section className="filters-bar" aria-label="Task filters and search">
      <div className="filter-pills" role="group" aria-label="Filter tasks by status">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            className={`pill ${filter === item.id ? 'active' : ''}`}
            onClick={() => onFilterChange(item.id)}
          >
            {item.label} <span className="pill-count">{counts[item.id]}</span>
          </button>
        ))}
      </div>

      <div className="search-wrap">
        <input
          type="search"
          className="search-input"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />
        <span className="active-counter">Active: {counts.active}</span>
      </div>
    </section>
  );
}
