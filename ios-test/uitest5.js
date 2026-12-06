// 5つ目：こだわり編集で、写真だけ＋字幕だけ（声なし）で動画を作る
(async () => {
  const R = [];
  const ok = (name, cond, detail) => { R.push((cond ? "OK " : "NG ") + name + (detail !== undefined ? "（" + String(detail).slice(0, 160) + "）" : "")); return cond; };
  const errs = [];
  window.addEventListener("error", (e) => errs.push("エラー: " + (e.message || e)));
  window.addEventListener("unhandledrejection", (e) => errs.push("約束エラー: " + ((e.reason && e.reason.message) || e.reason)));
  window.confirm = () => true; window.alert = () => {};
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (id) => document.getElementById(id);
  const wait = async (fn, ms) => { const t = Date.now() + (ms || 10000); while (Date.now() < t) { try { if (fn()) return true; } catch (e) {} await sleep(300); } return false; };
  const badge = (s) => { const b = document.querySelector(s + " .st-badge"); return b && b.style.display !== "none" ? b.textContent : "-"; };
  try {
    // 写真を3枚作る（赤・緑・青）
    const mk = (color) => new Promise((res) => { const c = document.createElement("canvas"); c.width = 1080; c.height = 1440; const g = c.getContext("2d"); g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#fff"; g.font = "120px sans-serif"; g.fillText(color, 100, 300); c.toBlob((b) => res(new File([b], color + ".jpg", { type: "image/jpeg" })), "image/jpeg", 0.8); });
    const files = [await mk("red"), await mk("green"), await mk("blue")];
    const dt = new DataTransfer(); files.forEach((f) => dt.items.add(f));
    $("fileInput").files = dt.files; $("fileInput").dispatchEvent(new Event("change", { bubbles: true }));
    ok("写真を3枚追加", await wait(() => state.items.filter((i) => i.kind === "photo").length === 3, 20000), state.items.map((i) => i.kind).join(","));
    // 準備で入った動画を外して、写真だけにする
    state.items.filter((i) => i.kind !== "photo").forEach((i) => removeItem(i));
    await sleep(800);
    ok("写真だけになった", photoOnly(), state.items.map((i) => i.kind).join(","));
    if (state.mode !== "narr") { $("modeNarrBtn").click(); await sleep(600); }
    ok("「字幕・ナレーションで作る」が選ばれている", state.mode === "narr" && /字幕・ナレーション/.test($("modeNarrBtn").textContent), state.mode + " / " + $("modeNarrBtn").textContent);
    await sleep(600);
    ok("③に今ここ", /今ここ：字幕とナレーション/.test(badge(".s3")), badge(".s3"));
    ok("⑤に飛ばしてOKの案内", /③を飛ばして/.test(badge(".s5")), badge(".s5"));
    $("subOnlyBtn").click(); await sleep(600);
    ok("字幕だけを選べる", state.narrSubOnly === true && $("voiceWrap").style.display === "none" && $("narrGenBtn").style.display === "none", "narrSubOnly=" + state.narrSubOnly);
    ok("読み方の欄が消える", document.querySelectorAll("#boxList textarea.box-text").length === 0, document.querySelectorAll("#boxList textarea.box-text").length + "個");
    ok("③の今ここが字幕に変わる", /字幕の文を書きます/.test(badge(".s3")), badge(".s3"));
    const subs = document.querySelectorAll("#boxList textarea.box-sub");
    ok("写真ごとの字幕の欄", subs.length === 3, subs.length + "個");
    const tx = ["天文館でお母さんと久しぶりのランチをしたよ。", "とってもおいしかった！", ""];
    tx.forEach((t, i) => { if (!subs[i]) return; subs[i].value = t; subs[i].dispatchEvent(new Event("input", { bubbles: true })); });
    if (subs[0]) subs[0].dispatchEvent(new Event("change", { bubbles: true }));
    await sleep(800);
    ok("秒数が文の長さで決まる", state.items[0].photoSec >= 5 && state.items[2].photoSec === 3, state.items.map((i) => i.photoSec).join(","));
    ok("字幕が2つできる", state.segments.length === 2, JSON.stringify(state.segments.map((s) => [+s.start.toFixed(1), +s.end.toFixed(1)])));
    ok("③が終わり、⑤が今ここ", badge(".s3") === "-" && /今ここ/.test(badge(".s5")), badge(".s3") + " / " + badge(".s5"));
    const old = state.resultUrl, t0 = Date.now();
    const eb = $("exportBtn"); ok("作るボタンが押せる", !eb.disabled, eb.disabled); eb.disabled = false; eb.click();
    const ex = await wait(() => (state.resultUrl && state.resultUrl !== old) || /エラー|止まってしまいました/.test(els.exportStatus.textContent), 300000);
    ok("字幕だけで書き出し", !!(state.resultUrl && state.resultUrl !== old), ((Date.now() - t0) / 1000).toFixed(0) + "秒 / " + els.exportStatus.textContent + " / " + els.exportLog.textContent.replace(/\n/g, " / "));
    if (state.resultUrl && state.resultUrl !== old) {
      const v = document.createElement("video"); v.preload = "metadata"; v.muted = true; v.src = state.resultUrl;
      await new Promise((r) => { v.onloadedmetadata = r; v.onerror = r; setTimeout(r, 8000); });
      const expect = state.items.reduce((a, i) => a + itemOutputSec(i), 0);
      ok("完成動画の長さ", isFinite(v.duration) && Math.abs(v.duration - expect) < 1, (isFinite(v.duration) ? v.duration.toFixed(1) : v.duration) + "秒 / 予定" + expect + "秒 / " + v.videoWidth + "x" + v.videoHeight);
    }
  } catch (e) { ok("途中で止まった", false, e && e.message); }
  ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
  return R.join("\n");
})()
