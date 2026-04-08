import type { ReactNode } from 'react';

// ListItem — a row in a styled list. Supports optional check (✓) or arrow (→) marker.
// Usage: <ul><ListItem marker="check">Item text</ListItem></ul>

interface ListItemProps {
  marker?: 'check' | 'arrow' | 'none';
  children: ReactNode;
}

export function ListItem({ marker = 'none', children }: ListItemProps) {
  return (
    <li className="list-item">
      {marker === 'check' && <span className="check">✓</span>}
      {marker === 'arrow' && <span className="arrow">→</span>}
      {children}
    </li>
  );
}
