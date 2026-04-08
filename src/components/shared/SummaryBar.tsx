// SummaryBar — a three-dot summary of pass/warn/fail counts.
// Typically rendered at the bottom of a DiagnoseRow list.
// Usage: <SummaryBar passed={12} warnings={2} errors={0} />

interface SummaryBarProps {
  passed: number;
  warnings: number;
  errors: number;
}

export function SummaryBar({ passed, warnings, errors }: SummaryBarProps) {
  return (
    <div className="summary-bar">
      <div className="diag-stat">
        <span className="dot g" />
        <span>{passed} passed</span>
      </div>
      <div className="diag-stat">
        <span className="dot y" />
        <span>{warnings} warnings</span>
      </div>
      <div className="diag-stat">
        <span className="dot r" />
        <span>{errors} errors</span>
      </div>
    </div>
  );
}
