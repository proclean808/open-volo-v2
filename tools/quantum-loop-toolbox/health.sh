#!/data/data/com.termux/files/usr/bin/bash
set -u
OUT="$HOME/quantum-loop-toolbox/status.json"
tmp="$OUT.tmp"
now="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
check() {
  local id="$1" cmd="$2" state="OFFLINE" note=""
  if timeout 7 bash -lc "$cmd" >/dev/null 2>&1; then state="ONLINE"; fi
  jq -nc --arg id "$id" --arg state "$state" '{id:$id,state:$state}'
}
{
  printf '{"checked_at":"%s","checks":[' "$now"
  check "github" 'gh auth status' 
  printf ','
  check "vercel_public" 'curl -fsSIL --max-time 6 https://vercel.com >/dev/null'
  printf ','
  check "local_llm" 'curl -fsS --max-time 3 http://127.0.0.1:8080/health'
  printf ','
  check "memory" 'curl -fsS --max-time 3 http://127.0.0.1:8765/health'
  printf ','
  check "ssh_server" 'nc -z -w 2 127.0.0.1 8022'
  printf ','
  check "cloudflared" 'pgrep -f "[c]loudflared"'
  printf ']}\n'
} > "$tmp"
mv "$tmp" "$OUT"
cat "$OUT" | jq .
