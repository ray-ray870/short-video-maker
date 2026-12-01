#!/bin/bash
# シミュレーターのSafariで検証ページを開き、結果が出るまで待つ。
# 使い方: run_target.sh <結果名> <制限秒> "<追加クエリ>"
# 検証ページが「タップして」と合図したら、idb で画面を実際にタップする（本物のタップと同じ扱いになる）。
T="$1"; LIMIT="${2:-900}"; Q="${3:-}"
mkdir -p shots results
rm -f "results/$T.done" "results/$T.ready"
xcrun simctl openurl booted "http://localhost:8000/ios-test/harness.html?target=$T&$Q&t=$(date +%s)"
start=$(date +%s); n=0
while [ ! -f "results/$T.done" ]; do
  sleep 2
  if [ -f "results/$T.ready" ]; then
    rm -f "results/$T.ready"; sleep 1.5
    xcrun simctl io booted screenshot "shots/${T}_beforetap_$(date +%s).png" >/dev/null 2>&1 || true
    echo "tap at $(( $(date +%s) - start ))s"; idb ui tap --udid "$UDID" 187 330 || echo "idb tap failed"
  fi
  el=$(( $(date +%s) - start ))
  if [ $el -gt "$LIMIT" ]; then echo "TIMEOUT $T"; break; fi
done
xcrun simctl io booted screenshot "shots/${T}_final.png" >/dev/null 2>&1 || true
echo "==== $T ===="; cat "results/$T.json" 2>/dev/null || echo "(結果なし)"
