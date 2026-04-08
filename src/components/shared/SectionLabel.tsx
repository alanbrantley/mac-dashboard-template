import type { ReactNode } from 'react';

// SectionLabel — an uppercase monospace section heading.
// Optional index prop renders as an accent-colored prefix (e.g. "01", "→").
// Usage: <SectionLabel index="01">Configuration</SectionLabel>

interface SectionLabelProps {
  index?: string;
  children: ReactNode;
}

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <div className="section-label">
      {index && <span>{index}</span>} {children}
    </div>
  );
}
