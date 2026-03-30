export function QuickAsk({ items, onSelect, disabled }) {
  return (
    <div className="quick-actions">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          className="quick-chip"
          disabled={disabled}
          onClick={() => onSelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
