// Detail — a two-panel view: item list on the left, detail content on the right.
// Pattern: select an item from the list → display its content in the main panel.
//
// This view uses static placeholder data. To wire up real data:
// 1. Replace SAMPLE_ITEMS with invoke('list_items') or similar
// 2. Replace SAMPLE_CONTENT with invoke('get_item', { id }) to load content per selection

// ── Placeholder data — replace with your app's real items ────────────────
const SAMPLE_ITEMS = [
  'overview.md',
  'feature.md',
  'settings.md',
  'notes.md',
];

interface ItemMeta {
  label: string;
  value: string;
}

const SAMPLE_META: ItemMeta[] = [
  { label: 'Last Updated', value: '2026-04-08' },
  { label: 'Category', value: 'Template' },
  { label: 'Status', value: 'Active' },
];

const SAMPLE_CONTENT: Record<string, string> = {
  'overview.md': `# Overview\n\nThis is the Detail view — a two-panel layout for browsing a list of items and displaying their content.\n\nLeft panel: item list (file names, record IDs, etc.)\nRight panel: selected item's content or metadata.\n\nReplace this with your app's real data by wiring up a Rust command.`,
  'feature.md': `# Feature\n\nThis panel shows extended detail for the selected item.\n\nThe layout adapts to any kind of structured content: markdown files, API responses, database records, or generated reports.\n\nSee src-tauri/src/lib.rs for the run_command pattern.`,
  'settings.md': `# Settings\n\nUse this slot for settings detail, configuration docs, or help content.\n\nThe three meta cards above can show Last Updated, Author, Version, Status — any three values that contextualize the selected item.`,
  'notes.md': `# Notes\n\nFreeform notes, annotations, or supplemental content.\n\nThis is a good place for markdown rendering once you add a markdown library, or for displaying raw text output from a shell command.`,
};

// ── Component ────────────────────────────────────────────────────────────

import { useState } from 'react';

export function Detail() {
  const [selectedItem, setSelectedItem] = useState(SAMPLE_ITEMS[0]);

  return (
    <div className="detail-shell">
      {/* Left panel — item list */}
      <div className="detail-list">
        <div className="detail-list-label">Items</div>
        {SAMPLE_ITEMS.map((item) => (
          <div
            key={item}
            className={`detail-list-item${selectedItem === item ? ' active' : ''}`}
            onClick={() => setSelectedItem(item)}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Right panel — detail content */}
      <div className="detail-content">
        <div className="detail-header">
          <div className="detail-title">{selectedItem}</div>
          <div className="detail-subtitle">
            {/* Replace with a real path or identifier for the selected item */}
            ~/{'{{APP_NAME}}'}/{selectedItem}
          </div>
        </div>

        {/* Meta cards — three key facts about the selected item */}
        <div className="detail-meta-cards">
          {SAMPLE_META.map((m) => (
            <div key={m.label} className="detail-meta-card">
              <div className="detail-meta-label">{m.label}</div>
              <div className="detail-meta-value">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Body content */}
        <div className="detail-body">
          <div className="detail-body-label">{selectedItem}</div>
          <pre className="detail-body-text">
            {SAMPLE_CONTENT[selectedItem] ?? '(no content)'}
          </pre>
        </div>
      </div>
    </div>
  );
}
