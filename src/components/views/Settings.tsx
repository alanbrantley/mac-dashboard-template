// Settings — app configuration view.
// Replace placeholder values with real app settings as needed.
// To make fields interactive, add useState + invoke() calls per setting.

import { Chip } from '../shared/Chip';

const APP_NAME = '{{APP_NAME}}';
const APP_IDENTIFIER = '{{APP_IDENTIFIER}}';
const AUTHOR = '{{AUTHOR}}';
const ACCENT_COLOR = '#E87040';  // matches --accent in tokens.css

export function Settings() {
  return (
    <div>
      <div className="view-header">
        <h2>Settings</h2>
        <span className="subtitle">{APP_NAME} configuration</span>
      </div>

      <div className="settings-body">

        {/* Application — core identity fields filled by /init-app */}
        <div className="settings-section">
          <div className="dash-section-title">Application</div>
          <div className="settings-row">
            <div className="settings-label">App Name</div>
            <div className="settings-value">{APP_NAME}</div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Version</div>
            <div className="settings-value">0.1.0</div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Bundle ID</div>
            <div className="settings-value mono">{APP_IDENTIFIER}</div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Author</div>
            <div className="settings-value">{AUTHOR}</div>
          </div>
        </div>

        {/* Appearance — accent and typography */}
        <div className="settings-section">
          <div className="dash-section-title">Appearance</div>
          <div className="settings-row">
            <div className="settings-label">Accent color</div>
            <div className="settings-value">
              <Chip label={ACCENT_COLOR} variant="active" />
              <span className="settings-hint">Change --accent in src/styles/tokens.css</span>
            </div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Font stack</div>
            <div className="settings-value">
              <Chip label="DM Sans" />
              <Chip label="JetBrains Mono" />
              <Chip label="Instrument Serif" />
            </div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Window</div>
            <div className="settings-value">
              <Chip label="vibrancy" variant="active" />
              <Chip label="1200 × 780" />
              <Chip label="decorations: true" />
            </div>
          </div>
        </div>

        {/* About — template provenance */}
        <div className="settings-section">
          <div className="dash-section-title">About</div>
          <div className="settings-row">
            <div className="settings-label">Template</div>
            <div className="settings-value">mac-dashboard-template</div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Stack</div>
            <div className="settings-value">
              <Chip label="Tauri 2" />
              <Chip label="React 19" />
              <Chip label="TypeScript" />
              <Chip label="Vite" />
            </div>
          </div>
          <div className="settings-row">
            <div className="settings-label">Hooks</div>
            <div className="settings-value">
              <Chip label="Hook Protocol v3.1" variant="active" />
              <span className="settings-hint">session-start, post-tool, stop</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
