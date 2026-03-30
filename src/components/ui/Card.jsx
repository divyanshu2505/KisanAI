// ── Card UI Primitive ──────────────────────────────────────────────────────────
// Glassmorphism card with variant prop: default | green | amber | danger | glass

export function Card({ children, variant = "default", className = "", style = {}, ...props }) {
  return (
    <div className={`card ${variant !== "default" ? variant : ""} ${className}`.trim()} style={style} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ children, sm = false, style = {} }) {
  return (
    <div className={sm ? "card-body-sm" : "card-body"} style={style}>
      {children}
    </div>
  );
}
