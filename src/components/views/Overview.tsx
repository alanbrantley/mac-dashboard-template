// Overview — the main landing view.
// Replace placeholder content with your app's actual data.
//
// Pattern demonstrated: invoke('get_app_info') → renders StatusCards + two-column lists.
// To swap in real data: replace the invoke call and AppInfo interface with your own command.

import { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { StatusCard } from '../shared/StatusCard';

const APP_NAME = '{{APP_NAME}}';

function formatDate(): string {
  const now = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = days[now.getDay()];
  const month = months[now.getMonth()];
  const date = now.getDate();
  const year = now.getFullYear();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${day}, ${month} ${date}, ${year} · ${h}:${minutes} ${ampm}`;
}

interface AppInfo {
  app_name: string;
  platform: string;
  arch: string;
  home_dir: string;
}

export function Overview() {
  const [appInfo, setAppInfo] = useState<AppInfo | null>(null);

  useEffect(() => {
    invoke<AppInfo>('get_app_info')
      .then(setAppInfo)
      .catch(() => setAppInfo(null));
  }, []);

  return (
    <div className="dash-main">
      <div className="dash-header">
        <div className="dash-title">
          {/* Replace with your app's headline or greeting */}
          Welcome to {APP_NAME}.
        </div>
        <div className="dash-date">{formatDate()}</div>
      </div>

      {/* StatusCards — replace label/value/sub/color with your metrics */}
      <div className="dash-cards">
        <StatusCard
          label="App Status"
          value={appInfo ? 'Ready' : '…'}
          sub={appInfo ? `Running on ${appInfo.platform} / ${appInfo.arch}` : 'loading…'}
          color="green"
        />
        <StatusCard
          label="Platform"
          value={appInfo?.platform ?? '…'}
          sub={appInfo ? `Home: ${appInfo.home_dir}` : 'loading…'}
          color="orange"
        />
      </div>

      {/* Two-column lists — replace with your app's actual content sections */}
      <div className="dash-columns">
        <div>
          <div className="dash-section-title">What this template includes</div>
          <ul className="dash-list">
            <li><span className="check">✓</span>Tauri 2 + React 19 + TypeScript</li>
            <li><span className="check">✓</span>Dark glass design system (tokens, vibrancy)</li>
            <li><span className="check">✓</span>AppShell + Sidebar layout</li>
            <li><span className="check">✓</span>Overview, Detail, Settings skeleton views</li>
            <li><span className="check">✓</span>.claude/hooks/ pre-wired (Hook Protocol v3.1)</li>
          </ul>
        </div>
        <div>
          <div className="dash-section-title">Getting started</div>
          <ul className="dash-list">
            <li><span className="arrow">→</span>Run /init-app to fill {'{{PLACEHOLDER}}'} tokens</li>
            <li><span className="arrow">→</span>Replace invoke('get_app_info') with your data</li>
            <li><span className="arrow">→</span>Add views in src/components/views/</li>
            <li><span className="arrow">→</span>Swap --accent in tokens.css for your palette</li>
            <li><span className="arrow">→</span>Add Rust commands in src-tauri/src/lib.rs</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
