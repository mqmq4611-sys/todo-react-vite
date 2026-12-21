export default function Header({ theme, onToggleTheme, completedCount, totalCount }) {
  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <header className="header">
      <div className="header-top">
        <div className="brand">
          <div className="logo-box" aria-hidden="true">✓</div>
          <div>
            <div className="brand-title">
              <h1>ToDo</h1>
              <span className="version-pill">2.0</span>
            </div>
            <p className="brand-subtitle">STUDENT WORKSPACE · REACT + VITE</p>
          </div>
        </div>

        <div className="header-meta">
          <div className="date-summary">
            <span className="date-label">{todayLabel}</span>
            <span className="done-label">
              <strong>{completedCount}</strong> of {totalCount} done
            </span>
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-head">
          <span className="progress-label">PROGRESS</span>
          <span className="progress-value">
            {completedCount}/{totalCount} ({progress}%)
          </span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </header>
  );
}
