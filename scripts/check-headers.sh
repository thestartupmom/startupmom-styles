#!/usr/bin/env bash
# Checks a deployed URL for HTTPS and required security headers. Usage: scripts/check-headers.sh https://example.com
set -uo pipefail
url="${1:?usage: check-headers.sh <https-url>}"
case "$url" in https://*) ;; *) echo "headers: FAIL not https"; exit 1;; esac
h=$(curl -sSIL --max-time 20 "$url" | tr -d '\r' | tr 'A-Z' 'a-z')
missing=()
for name in strict-transport-security content-security-policy x-content-type-options referrer-policy; do
  echo "$h" | grep -q "^$name:" || missing+=("$name")
done
# frame protection: either X-Frame-Options or CSP frame-ancestors
echo "$h" | grep -q '^x-frame-options:' || echo "$h" | grep -q 'frame-ancestors' || missing+=("x-frame-options-or-frame-ancestors")
http_url="http://${url#https://}"
loc=$(curl -sSI --max-time 20 "$http_url" | tr -d '\r' | grep -i '^location:' | head -1)
echo "$loc" | grep -qi 'https://' || missing+=("http-to-https-redirect")
if [ ${#missing[@]} -eq 0 ]; then echo "headers: PASS ($url)"; exit 0; fi
echo "headers: FAIL ($url) missing: ${missing[*]}"; exit 1
