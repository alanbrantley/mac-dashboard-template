// Sidebar — left nav panel. Three nav items map to the three skeleton views.
// To add more views: add a ViewId value, a SidebarItem, and a case in AppShell's renderView.

export type ViewId = 'overview' | 'detail' | 'settings';

interface SidebarItemProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

function SidebarItem({ icon, label, active, onClick }: SidebarItemProps) {
  return (
    <div
      className={`sidebar-item${active ? ' active' : ''}`}
      onClick={onClick}
    >
      <span className="icon">{icon}</span>
      {label}
    </div>
  );
}

interface SidebarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

export function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <nav className="sidebar">
      {/* Main navigation — replace labels and icons for your app */}
      <div className="sidebar-section">
        <div className="sidebar-label">Main</div>
        <SidebarItem
          icon="◉"
          label="Overview"
          active={activeView === 'overview'}
          onClick={() => onNavigate('overview')}
        />
        <SidebarItem
          icon="▤"
          label="Detail"
          active={activeView === 'detail'}
          onClick={() => onNavigate('detail')}
        />
        <SidebarItem
          icon="⚙"
          label="Settings"
          active={activeView === 'settings'}
          onClick={() => onNavigate('settings')}
        />
      </div>

      {/* Add more sections here — e.g. a dynamic list loaded via invoke() */}
    </nav>
  );
}
