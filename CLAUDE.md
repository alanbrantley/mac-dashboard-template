# {{APP_NAME}} — Project Context

> Generated from mac-dashboard-template. Edit this file to describe your app.
> Run `/init-app` to fill all `{{PLACEHOLDER}}` tokens before building.

## What This Is
{{APP_NAME}} is a Tauri 2 + React + TypeScript macOS desktop app built on mac-dashboard-template.

## Stack
- **Framework:** Tauri 2
- **Frontend:** React 19, TypeScript, Vite
- **Plugin:** tauri-plugin-shell (for running shell commands)
- **Frontend dirs:** `src/components/` (React), `src/styles/` (CSS with design tokens)
- **Backend:** `src-tauri/src/lib.rs` (Rust commands)

## Key Rules
1. **Design system is locked.** Accent color lives in `--accent` in `src/styles/tokens.css` — one variable swap changes the whole palette.
2. **Use `tauri-plugin-shell`** for shell execution — not raw `std::process::Command`.
3. **Native titlebar** — `decorations: true` for now.
4. **Vault path** — set `VAULT_PROJECT_PATH` in `.claude/hooks/config.sh` after running `/init-app`.

## Init Checklist
- [ ] Run `/init-app` to replace all `{{PLACEHOLDER}}` tokens
- [ ] Update `src/styles/tokens.css` `--accent` for your color palette
- [ ] Replace `Overview.tsx` placeholder content with your real data
- [ ] Add custom Rust commands to `src-tauri/src/lib.rs`
- [ ] Register the vault path in `.claude/hooks/config.sh`
