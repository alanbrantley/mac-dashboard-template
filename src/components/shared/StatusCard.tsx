// StatusCard — displays a labeled metric with an optional status color.
// Usage: <StatusCard label="Items" value="42" sub="across 3 categories" color="green" />

type StatusColor = 'green' | 'orange' | 'red' | 'yellow' | 'default';

interface StatusCardProps {
  label: string;
  value: string;
  sub?: string;
  color?: StatusColor;
}

export function StatusCard({ label, value, sub, color = 'default' }: StatusCardProps) {
  return (
    <div className="status-card">
      <div className="status-card-label">{label}</div>
      <div className={`status-card-value${color !== 'default' ? ` ${color}` : ''}`}>{value}</div>
      {sub && <div className="status-card-sub">{sub}</div>}
    </div>
  );
}
