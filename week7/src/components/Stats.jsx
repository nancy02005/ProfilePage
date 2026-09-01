export default function Stats({ counts, onToggleAll, onClearCompleted }) {
  return (
    <div className="stats">
      <span className="stats__counts">
        <strong>{counts.total}</strong> total · <strong>{counts.active}</strong> active ·{' '}
        <strong>{counts.completed}</strong> done
      </span>
      <div className="stats__actions">
        <button
          type="button"
          className="stats__button"
          onClick={() => onToggleAll(counts.active > 0)}
          disabled={counts.total === 0}
        >
          {counts.active > 0 ? 'Complete all' : 'Reopen all'}
        </button>
        <button
          type="button"
          className="stats__button"
          onClick={onClearCompleted}
          disabled={counts.completed === 0}
        >
          Clear done
        </button>
      </div>
    </div>
  );
}
