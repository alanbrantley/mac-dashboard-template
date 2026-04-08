#!/bin/bash
# Hook Protocol v3.1 — Session Start
# Event: UserPromptSubmit
#
# On the first message of a session (or after 12 hours of inactivity),
# reads key sections from the vault STATE.md and Session-Handoff.md and
# injects them into Claude's context as a systemMessage.
#
# Idempotent: a session flag file prevents re-injection within the 12-hour window.
# Version check: warns if installed protocol is older than the global canonical version.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/config.sh"

MAX_SESSION_SECS=43200  # 12 hours
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
SESSION_FLAG="$REPO_ROOT/.claude/.session-flag"
TURN_COUNTER="$REPO_ROOT/.claude/.session-turn-count"

# --- Template detection ---
# If {{APP_NAME}} token still exists in tauri.conf.json, this repo is an
# uninitialized mac-dashboard-template. Prompt the user and exit early.
TAURI_CONF="$REPO_ROOT/src-tauri/tauri.conf.json"
if [ -f "$TAURI_CONF" ] && grep -q '{{APP_NAME}}' "$TAURI_CONF" 2>/dev/null; then
  printf '%s' "This repo is an uninitialized mac-dashboard-template. Run /init-app to set it up." \
    | python3 -c "import sys, json; print(json.dumps({'systemMessage': sys.stdin.read()}))"
  exit 0
fi

# --- Session detection ---
# If flag file exists and is less than 12 hours old, this is an ongoing session — skip.
if [ -f "$SESSION_FLAG" ]; then
  FILE_AGE=$(( $(date +%s) - $(stat -f %m "$SESSION_FLAG" 2>/dev/null || echo 0) ))
  if [ "$FILE_AGE" -lt "$MAX_SESSION_SECS" ]; then
    exit 0
  fi
fi

# New session (or stale flag) — build the context message.
MSG_PARTS=""

# --- Version check ---
if [ -f "$GLOBAL_PROTOCOL_VERSION_FILE" ]; then
  GLOBAL_VER=$(tr -d '[:space:]' < "$GLOBAL_PROTOCOL_VERSION_FILE")
  if [ "$GLOBAL_VER" != "$HOOK_PROTOCOL_VERSION" ]; then
    MSG_PARTS="${MSG_PARTS}⚠️  HOOK PROTOCOL MISMATCH
Installed: v${HOOK_PROTOCOL_VERSION} | Current: v${GLOBAL_VER}
Run: /install-hooks vault-path=\"${VAULT_PROJECT_PATH}\" to upgrade.
See: ~/OS/System/Hook-Protocol-Changelog.md

"
  fi
fi

# --- Vault STATE.md (python3 for flexible section matching) ---
if [ -f "$VAULT_PROJECT_PATH/STATE.md" ]; then
  STATE_EXTRACT=$(python3 - "$VAULT_PROJECT_PATH/STATE.md" <<'PYEOF'
import sys, re

try:
    content = open(sys.argv[1]).read()
except Exception:
    sys.exit(0)

def extract(content, names, max_lines=5):
    """Extract section content matching any name (case-insensitive)."""
    pattern = '|'.join(re.escape(n) for n in names)
    m = re.search(r'^## (?:' + pattern + r')\s*$', content, re.MULTILINE | re.IGNORECASE)
    if not m:
        return ''
    start = m.end()
    nxt = re.search(r'^## ', content[start:], re.MULTILINE)
    section = content[start:start + nxt.start()].strip() if nxt else content[start:].strip()
    lines = [l for l in section.split('\n') if l.strip()][:max_lines]
    return '\n'.join(lines)

where  = extract(content, ['Where we are', 'Current State', 'Status', 'Current', 'State'])
nxt    = extract(content, ['Next', 'Next Action', 'Next Actions', 'Next Steps'])
issues = extract(content, ['Known issues', 'Known Issues', 'Issues', 'Open Threads', 'Blockers'])

parts = []
if where:
    parts.append('WHERE WE ARE:\n' + where)
if nxt:
    parts.append('NEXT ACTIONS:\n' + nxt)
if issues and issues.strip().lower() not in ('none', '- none', 'n/a', '- n/a'):
    parts.append('KNOWN ISSUES:\n' + issues)

print('\n\n'.join(parts))
PYEOF
)
  if [ -n "$STATE_EXTRACT" ]; then
    MSG_PARTS="${MSG_PARTS}${STATE_EXTRACT}

"
  fi
else
  MSG_PARTS="${MSG_PARTS}⚠️  No STATE.md found at ${VAULT_PROJECT_PATH}. Run /scaffold or /handoff.

"
fi

# --- Vault Session-Handoff.md ---
if [ -f "$VAULT_PROJECT_PATH/Session-Handoff.md" ]; then
  HANDOFF_EXTRACT=$(python3 - "$VAULT_PROJECT_PATH/Session-Handoff.md" <<'PYEOF'
import sys, re

try:
    content = open(sys.argv[1]).read()
except Exception:
    sys.exit(0)

def extract(content, names, max_lines=3):
    pattern = '|'.join(re.escape(n) for n in names)
    m = re.search(r'^## (?:' + pattern + r')\s*$', content, re.MULTILINE | re.IGNORECASE)
    if not m:
        return ''
    start = m.end()
    nxt = re.search(r'^## ', content[start:], re.MULTILINE)
    section = content[start:start + nxt.start()].strip() if nxt else content[start:].strip()
    lines = [l for l in section.split('\n') if l.strip()][:max_lines]
    return '\n'.join(lines)

next_act = extract(content, ['Immediate next action', 'Next action', 'Next steps'], 2)
ctx      = extract(content, ['Context to reload', 'Context', 'Notes'], 3)

parts = []
if next_act:
    parts.append('IMMEDIATE NEXT ACTION:\n' + next_act)
if ctx:
    parts.append('CONTEXT TO RELOAD:\n' + ctx)

print('\n\n'.join(parts))
PYEOF
)
  if [ -n "$HANDOFF_EXTRACT" ]; then
    MSG_PARTS="${MSG_PARTS}${HANDOFF_EXTRACT}

"
  fi
fi

# --- Git status ---
if command -v git &>/dev/null; then
  BRANCH=$(git -C "$REPO_ROOT" branch --show-current 2>/dev/null)
  DIRTY=$(git -C "$REPO_ROOT" diff --name-only 2>/dev/null | head -3 | tr '\n' ' ' | sed 's/ $//')
  if [ -n "$BRANCH" ]; then
    GIT_LINE="GIT: branch=${BRANCH}"
    [ -n "$DIRTY" ] && GIT_LINE="${GIT_LINE} | dirty: ${DIRTY}"
    MSG_PARTS="${MSG_PARTS}${GIT_LINE}
"
  fi
fi

# Mark session active, reset turn counter
touch "$SESSION_FLAG"
echo "0" > "$TURN_COUNTER"

# Output system message if there's content
if [ -n "$MSG_PARTS" ]; then
  printf '%s' "$MSG_PARTS" | python3 -c "
import sys, json
msg = sys.stdin.read().rstrip()
print(json.dumps({'systemMessage': msg}))
"
fi

exit 0
