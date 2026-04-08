#!/bin/bash
# PreToolUse hook: block commits if TypeScript errors exist
# Matcher: Bash(git commit*)

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty' 2>/dev/null)

case "$COMMAND" in
  "git commit"*) ;;
  *) exit 0 ;;
esac

[ ! -f "$CLAUDE_PROJECT_DIR/tsconfig.json" ] && exit 0

TSC="$CLAUDE_PROJECT_DIR/node_modules/.bin/tsc"
[ ! -x "$TSC" ] && exit 0

cd "$CLAUDE_PROJECT_DIR"

TSC_RESULT=$("$TSC" --noEmit --pretty 2>&1)
TSC_EXIT=$?
if [ $TSC_EXIT -ne 0 ]; then
  echo "$TSC_RESULT" | head -50 >&2
  echo "Commit blocked: TypeScript errors must be fixed first." >&2
  exit 1
fi

exit 0
