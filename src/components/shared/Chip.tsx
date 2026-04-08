// Chip — a small monospace tag/badge.
// Variants: 'default' (neutral), 'active' (accent highlight), 'dim' (muted)
// Usage: <Chip label="v2.0" variant="active" />

interface ChipProps {
  label: string;
  variant?: 'default' | 'active' | 'dim';
}

export function Chip({ label, variant = 'default' }: ChipProps) {
  const cls = variant === 'default' ? 'chip' : `chip ${variant}`;
  return <span className={cls}>{label}</span>;
}
