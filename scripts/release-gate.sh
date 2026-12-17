#!/usr/bin/env bash
# Runs every automated check that applies to this repo and prints a summary. Never prints secret values.
# Usage: scripts/release-gate.sh [--since <git-ref>] [--url <deployed-url>] [--build <dir>] [--docs-links]
# Logs go inside the .git folder, so they can never be committed or copied into a product zip.
# --docs-links: check links in .md files only (repos where REPO-FIT.md says "Docs only").
set -uo pipefail
since=""; url=""; build=""; links_args=(--no-progress --offline --root-dir "$PWD")
while [ $# -gt 0 ]; do case "$1" in --since) since="$2"; shift 2;; --url) url="$2"; shift 2;; --build) build="$2"; shift 2;; --docs-links) links_args+=(--extensions md); shift;; *) shift;; esac; done
results=(); status=0
logs="$(git rev-parse --absolute-git-dir)/release-gate"; mkdir -p "$logs"
run() { local name="$1"; shift; if "$@" > "$logs/$name.log" 2>&1; then results+=("PASS $name"); else results+=("FAIL $name (see $logs/$name.log)"); status=1; fi; }
# A build folder can hold folder or file names that are themselves private (update-feed codes). So this scan reports
# only the rule and how many times it matched, on screen and in its log. Never a path.
build_scan() {
  local out="$logs/build-scan.json" rc; rm -f "$out"
  gitleaks dir "${opts[@]}" --log-level error --max-archive-depth 3 -f json -r "$out" "$1" >/dev/null 2>&1; rc=$?
  python3 -I -c 'import json,sys,collections
try: found = json.load(open(sys.argv[1])) or []
except Exception: found = []
for rule, n in collections.Counter(x["RuleID"] for x in found).most_common(): print(f"{rule}: {n}")
print(f"{len(found)} finding(s). Paths are left out on purpose: they can contain private codes.")' "$out"
  rm -f "$out"; return $rc
}
skip() { results+=("NOT RUN $1 ($2)"); }
if command -v gitleaks >/dev/null; then
  opts=(--redact --no-banner); [ -f .gitleaks.toml ] && opts+=(--config .gitleaks.toml)
  [ -n "$since" ] && run secrets-diff gitleaks git "${opts[@]}" --log-opts="$since..HEAD"
  run secrets-history gitleaks git "${opts[@]}" .
  if [ -n "$build" ]; then if [ -d "$build" ]; then run secrets-build build_scan "$build"; else skip secrets-build "build folder not found"; fi; fi
else skip secrets "gitleaks not installed"; fi
if [ -f package.json ]; then
  if [ -f package-lock.json ]; then run npm-audit npm audit --audit-level=high; else skip npm-audit "no package-lock.json"; fi
fi
if command -v osv-scanner >/dev/null; then
  osv-scanner scan source -r . > "$logs/osv.log" 2>&1; rc=$?
  # 128 means there is no dependency file to check. That is not a failure.
  case $rc in 0) results+=("PASS osv");; 128) skip osv "no dependency files in this repo";; *) results+=("FAIL osv (see $logs/osv.log)"); status=1;; esac
else skip osv "osv-scanner not installed"; fi
if [ -f .pa11yci ] || [ -f .pa11yci.json ]; then
  # The config points at localhost:8080, so serve this folder (this computer only) while the check runs.
  server=""; if ! curl -s -o /dev/null --max-time 2 http://localhost:8080/; then python3 -m http.server 8080 --bind 127.0.0.1 >/dev/null 2>&1 & server=$!; sleep 2; fi
  run a11y npx --yes pa11y-ci
  if [ -n "$server" ]; then kill "$server" 2>/dev/null; fi
else skip a11y "no .pa11yci config"; fi
if [ -n "$url" ]; then run headers bash scripts/check-headers.sh "$url"; else skip headers "no --url given"; fi
if command -v lychee >/dev/null; then run links lychee "${links_args[@]}" .; else skip links "lychee not installed"; fi
if [ -f config/banned-patterns.txt ]; then run banned bash scripts/check-banned.sh config/banned-patterns.txt; else skip banned "no config/banned-patterns.txt"; fi
echo "=== RELEASE GATE SUMMARY ==="; printf '%s\n' "${results[@]}"
if [ $status -eq 0 ]; then echo "RESULT: PASS (automated checks only; finish the skill's manual steps)"; else echo "RESULT: FAIL - release blocked until Meg says OK"; fi
exit $status
