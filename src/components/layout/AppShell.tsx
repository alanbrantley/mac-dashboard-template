// AppShell — root layout component. Renders the Sidebar + active view.
// To add a new view: import it, add a ViewId value to Sidebar.tsx, and add a case below.

import { useState } from 'react';
import { Sidebar, ViewId } from './Sidebar';
import { Overview } from '../views/Overview';
import { Detail } from '../views/Detail';
import { Settings } from '../views/Settings';

function renderView(view: ViewId) {
  if (view === 'overview') return <Overview />;
  if (view === 'detail') return <Detail />;
  if (view === 'settings') return <Settings />;
  return <Overview />;
}

export function AppShell() {
  const [activeView, setActiveView] = useState<ViewId>('overview');

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="main-content">
        {renderView(activeView)}
      </main>
    </div>
  );
}
