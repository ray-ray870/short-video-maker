#!/bin/bash
# シミュレーターのSafariで検証ページを開き、結果が出るまで待つ。途中でスクリーンショットも撮る。
T="$1"; LIMIT="${2:-900}"
mkdir -p shots results
rm -f "results/$T.done"
xcrun simctl openurl booted "http://localhost:8000/ios-test/harness.html?target=$T&t=$(date +%s)"
start=$(date +%s); n=0
while [ ! -f "results/$T.done" ]; do
  sleep 5
  el=$(( $(date +%s) - start ))
  if [ $((el % 60)) -lt 5 ]; then n=$((n+1)); xcrun simctl io booted screenshot "shots/${T}_$(printf %02d $n).png" >/dev/null 2>&1 || true; fi
  if [ $el -gt "$LIMIT" ]; then echo "TIMEOUT $T"; break; fi
done
xcrun simctl io booted screenshot "shots/${T}_final.png" >/dev/null 2>&1 || true
echo "==== $T ===="; cat "results/$T.json" 2>/dev/null || echo "(結果なし)"
