export default function StatsBar({ stats }) {
  const items = [
    { label: 'Total', value: stats.total },
    { label: 'In progress', value: stats.inProgress },
    { label: 'Done', value: stats.done },
    { label: 'Overdue', value: stats.overdue, alert: stats.overdue > 0 }
  ]

  return (
    <section className="stats" aria-label="Summary">
      {items.map((item) => (
        <div key={item.label} className={`stat${item.alert ? ' stat--alert' : ''}`}>
          <span className="stat__value">{item.value}</span>
          <span className="stat__label">{item.label}</span>
        </div>
      ))}
      <div className="stat stat--progress">
        <div
          className="progress"
          role="progressbar"
          aria-label="Completed"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={stats.percentDone}
        >
          <div className="progress__bar" style={{ width: `${stats.percentDone}%` }} />
        </div>
        <span className="stat__label">{stats.percentDone}% complete</span>
      </div>
    </section>
  )
}
