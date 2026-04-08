#!/bin/bash
# Hook Protocol v3.1 — Repo Configuration
# Source this file at the top of all hook scripts.
# Only this file differs between repos — the hook scripts are identical.
#
# After running /init-app, update VAULT_PROJECT_PATH to your vault location.
# Example: /Users/yourname/OS/Projects/MyApp

VAULT_PROJECT_PATH="{{VAULT_PROJECT_PATH}}"
HOOK_PROTOCOL_VERSION="3.1"
GLOBAL_PROTOCOL_VERSION_FILE="$HOME/.claude/skills/hook-protocol/VERSION"
