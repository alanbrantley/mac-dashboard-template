# mac-dashboard-template

A Tauri 2 + React + TypeScript template for building macOS dashboard apps.

Full dark glass design system, AppShell + Sidebar layout, 3 skeleton views, and `.claude/hooks/` pre-wired for vault-native Claude Code projects.

## What's Included

- **Design system** — CSS tokens, glass materials, vibrancy, typography (DM Sans · JetBrains Mono · Instrument Serif)
- **AppShell + Sidebar** — two-panel layout, active-state nav, resizable window
- **3 skeleton views** — Overview, Detail, Settings — with visible placeholder UI
- **6 shared components** — StatusCard, Chip, ListItem, SectionLabel, DiagnoseRow, SummaryBar
- **2 Rust commands** — `get_app_info` and `run_command` as documented patterns
- **`.claude/hooks/`** — Hook Protocol v3.1 pre-wired; session-start detects uninitialized state
- **CLAUDE.md stub** — ready for `/init-app` to fill in

## Quick Start

```bash
# 1. Clone
git clone https://github.com/{{GITHUB_USERNAME}}/mac-dashboard-template my-app
cd my-app

# 2. Open in Claude Code — the session-start hook will prompt you automatically
code .

# 3. Run /init-app inside Claude Code to fill placeholders and create a branch
# /init-app

# 4. Install deps and run
npm install
npm run tauri dev
```

## Placeholder Tokens

`/init-app` replaces these tokens across all files:

| Token | Example |
|---|---|
| `{{APP_NAME}}` | `Trading Dashboard` |
| `{{APP_SLUG}}` | `trading-dashboard` |
| `{{APP_IDENTIFIER}}` | `com.yourname.trading-dashboard` |
| `{{APP_DESCRIPTION}}` | `A dashboard for monitoring trades` |
| `{{AUTHOR}}` | `Your Name` |
| `{{VAULT_PROJECT_PATH}}` | `/Users/you/OS/Projects/TradingDashboard` |
| `{{ACCENT_COLOR}}` | `#E87040` |

## Design System

Accent color is a single variable in `src/styles/tokens.css`:

```css
--accent: #E87040;          /* change this one line */
--accent-soft: rgba(232, 112, 64, 0.15);
--accent-glow: rgba(232, 112, 64, 0.06);
--accent-bright: #F28A5E;
```

## Adding Views

1. Create `src/components/views/MyView.tsx`
2. Add to `src/components/layout/AppShell.tsx` render switch
3. Add sidebar item to `src/components/layout/Sidebar.tsx`

## Adding Rust Commands

Add to `src-tauri/src/lib.rs` and register in `invoke_handler`:

```rust
#[tauri::command]
fn my_command(input: String) -> Result<String, String> {
    Ok(format!("Got: {}", input))
}

// In run():
.invoke_handler(tauri::generate_handler![get_app_info, run_command, my_command])
```

Call from React: `invoke<string>('my_command', { input: 'hello' })`

## Variants

- **mac-dashboard-template** (this repo) — Tauri 2 + React, macOS native window
- **web-dashboard-template** — React-only, drops the Tauri layer (planned)

---

Built from [OSA](https://github.com/{{GITHUB_USERNAME}}/OSA) — Milestone 1.
