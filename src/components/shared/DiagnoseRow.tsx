import type { ReactNode } from 'react';

// DiagnoseRow — a row with a pass/warn/fail status indicator (✓ / ! / ×).
// Useful for health checks, validation results, or any pass/fail list.
// Usage: <DiagnoseRow status="pass">All checks passed</DiagnoseRow>

type RowStatus = 'pass' | 'warn' | 'fail';

interface DiagnoseRowProps {
  status: RowStatus;
  children: ReactNode;
}

export function DiagnoseRow({ status, children }: DiagnoseRowProps) {
  return <div className={`diag-row ${status}`}>{children}</div>;
}
