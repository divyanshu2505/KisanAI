// ── Toggle UI Primitive ────────────────────────────────────────────────────────
// Animated iOS-style toggle: wraps .ios-toggle CSS class

export function Toggle({ active, onToggle, id, label }) {
  return (
    <button
      type="button"
      id={id}
      className={`ios-toggle ${active ? "on" : ""}`}
      onClick={onToggle}
      aria-pressed={active}
      aria-label={label ?? (active ? "Off karo" : "On karo")}
    />
  );
}
