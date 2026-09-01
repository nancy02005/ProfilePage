export default function TagFilter({ allTags, selectedTags, onToggleTag }) {
  if (allTags.length === 0) return null;

  return (
    <div className="tag-filter" role="group" aria-label="Filter by tag">
      <span className="tag-filter__label">Tags</span>
      {allTags.map((tag) => (
        <button
          key={tag}
          type="button"
          className={`tag-chip tag-chip--button${selectedTags.has(tag) ? ' tag-chip--selected' : ''}`}
          onClick={() => onToggleTag(tag)}
          aria-pressed={selectedTags.has(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
