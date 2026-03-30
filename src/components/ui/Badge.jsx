// ── Badge UI Primitive ─────────────────────────────────────────────────────────
// Status badge: success | warning | danger | info | green-solid

export function Badge({ children, variant = "success", className = "", ...props }) {
  return (
    <span className={`badge ${variant} ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}
