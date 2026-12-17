#!/usr/bin/env bash
# Greps tracked text files (upper or lower case) for banned items (sign-offs, placeholder testimonials, risky claims).
# Usage: scripts/check-banned.sh [patterns-file]   Exit 1 if any FAIL pattern matches.
set -uo pipefail
PATTERNS="${1:-config/banned-patterns.txt}"
fail=0; warn=0
# Optional. One regex per line, matched (case counts) against "file:line:text". A match is allowed on purpose.
EXCEPTIONS="config/banned-exceptions.txt"
# Saved copies of old Kajabi themes (website repo). They are records of the past, not pages, so they are not checked.
SNAPSHOTS='^canvas/_port/.*(backup|BACKUP|AFTER-port|live-|source-|/theme-)[^/]*(/[^/]*)?\.(json|txt)$'
files=$(git -c core.quotePath=false ls-files | grep -Ei '\.(html?|md|mdx|txt|json|jsx?|tsx?|liquid|css|vue|svelte)$' | grep -v -e 'banned-patterns.txt$' -e 'banned-exceptions.txt$' -e 'node_modules/' | grep -vE "$SNAPSHOTS" || true)
[ -z "$files" ] && { echo "banned: no files to check"; exit 0; }
while IFS= read -r line; do
  case "$line" in ''|'#'*) continue;; esac
  level="${line%%:*}"; pat="${line#*:}"
  hits=$(echo "$files" | tr '\n' '\0' | xargs -0 grep -iEHnI -- "$pat" 2>/dev/null | grep -vEf <(grep -vE '^(#|$)' "$EXCEPTIONS" 2>/dev/null) | cut -c1-160 || true)
  if [ -n "$hits" ]; then
    echo "[$level] pattern: $pat"; echo "$hits" | sed 's/^/    /'
    if [ "$level" = "FAIL" ]; then fail=$((fail+1)); else warn=$((warn+1)); fi
  fi
done < "$PATTERNS"
echo "banned: $fail FAIL pattern(s), $warn WARN pattern(s)"
[ "$fail" -eq 0 ]
