#!/bin/bash
# Hook Protocol v3.1 — Progress Tracker
# Event: PostToolUse (matcher: Write|Edit|MultiEdit|Bash)
#
# Counts significant tool uses (file writes, edits, bash commands) this session.
# At threshold points (5 first, then every 10 after: 15, 25, 35...),
# outputs a systemMessage reminding Claude to update the vault STATE.md.
#
# Counter resets each new session via session-start.sh.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/config.sh"

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
TURN_COUNTER="$REPO_ROOT/.claude/.session-turn-count"

THRESHOLD_FIRST=5
THRESHOLD_INTERVAL=10

# Read and increment counter
COUNT=$(cat "$TURN_COUNTER" 2>/dev/null || echo 0)
COUNT=$(( COUNT + 1 ))
echo "$COUNT" > "$TURN_COUNTER"

# Check if we're at a threshold
AT_THRESHOLD=false
if [ "$COUNT" -eq "$THRESHOLD_FIRST" ]; then
  AT_THRESHOLD=true
elif [ "$COUNT" -gt "$THRESHOLD_FIRST" ]; then
  REMAINDER=$(( (COUNT - THRESHOLD_FIRST) % THRESHOLD_INTERVAL ))
  [ "$REMAINDER" -eq 0 ] && AT_THRESHOLD=true
fi

if [ "$AT_THRESHOLD" = true ]; then
  VAULT_PATH_DISPLAY="${VAULT_PROJECT_PATH/$HOME/~}"
  printf '%s' "PROGRESS CHECKPOINT — ${COUNT} significant operations this session.

The vault orchestrator reads STATE.md to track what's happening.
Consider updating: ${VAULT_PATH_DISPLAY}/STATE.md

Update if you've made meaningful progress since last session start or last update.
(Checkpoints: first at ${THRESHOLD_FIRST}, then every ${THRESHOLD_INTERVAL} after.)" \
  | python3 -c "
import sys, json
msg = sys.stdin.read()
print(json.dumps({'systemMessage': msg}))
"
fi

exit 0
