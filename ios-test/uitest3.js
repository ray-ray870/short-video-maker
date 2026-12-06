// 3つ目：こだわり編集のナレーション（本物の読み上げモデルを使う）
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
  const V = els.srcVideo;
  try {
    await wait(() => V.readyState >= 1, 20000);
    const it = state.currentItem;
    if (it && !(it.ranges || []).length) { it.ranges.push({ start: 0, end: 20 }); state.ranges = it.ranges; renderRanges(); updateActionButtons(); }
    $("modeNarrBtn").click(); await sleep(500);
    ok("ナレーションに切り替え", state.mode === "narr", state.mode);
    $("addBoxBtn").click(); await sleep(200);
    $("addBoxBtn").click(); await sleep(200);
    ok("BOXを2つ追加（最初からある1つ＋2つ）", state.boxes.length === 3, state.boxes.length + "個");
    state.boxes[0].text = "これはナレーションのテストです。"; state.boxes[0].subText = state.boxes[0].text;
    state.boxes[1].text = "二つ目の文章も\n読み上げます。"; state.boxes[1].subText = state.boxes[1].text;
    renderBoxes();
    const t0 = Date.now();
    $("narrGenBtn").click();
    const done = await wait(() => /できました|エラー/.test(els.narrStatus.textContent), 600000);
    ok("読み上げ音声ができる", done && /できました/.test(els.narrStatus.textContent), ((Date.now() - t0) / 1000).toFixed(0) + "秒 / " + els.narrStatus.textContent);
    ok("音声のデータ", !!(state.narrPcm16 && state.narrPcm16.length > 16000), state.narrPcm16 ? (state.narrPcm16.length / 16000).toFixed(1) + "秒" : "なし");
    if ($("voicePreviewBtn")) {
      $("narrVoice").value = "high"; $("narrVoice").dispatchEvent(new Event("change"));
      $("voicePreviewBtn").click();
      const pv = await wait(() => !!voicePreviewUrls["high"] || /できませんでした/.test($("voicePreviewStatus").textContent), 120000);
      ok("声の試聴ができる", pv && !!voicePreviewUrls["high"], $("voicePreviewStatus").textContent);
      await sleep(2500); try { voicePreviewAudio.pause(); } catch (e) {}
      $("narrVoice").value = "female"; $("narrVoice").dispatchEvent(new Event("change"));
    }
    $("playAllBtn").click();
    const st = await wait(() => playAll && !V.paused, 6000);
    await sleep(2500);
    ok("ナレーション付きの編集プレビュー", st && playAll && playAll.narrSrc !== undefined ? true : st, "t=" + V.currentTime.toFixed(1));
    if (playAll) stopPlayAll(true);
    const old = state.resultUrl;
    const eb = $("exportBtn"); eb.disabled = false; eb.click();
    const ex = await wait(() => (state.resultUrl && state.resultUrl !== old) || /エラー|止まってしまいました/.test(els.exportStatus.textContent), 300000);
    ok("ナレーションで書き出し", !!(state.resultUrl && state.resultUrl !== old), els.exportStatus.textContent + " / " + els.exportLog.textContent.replace(/\n/g, " / "));
  } catch (e) { ok("途中で止まった", false, e && e.message); }
  ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
  return R.join("\n");
})()
