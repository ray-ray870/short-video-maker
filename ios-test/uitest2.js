// 2つ目：差し込み素材・こだわりの複数素材・書き出し・直した場面だけ作り直す
(async () => {
  const R = [];
  const ok = (name, cond, detail) => { R.push((cond ? "OK " : "NG ") + name + (detail !== undefined ? "（" + String(detail).slice(0, 160) + "）" : "")); return cond; };
  const errs = [];
  window.addEventListener("error", (e) => errs.push("エラー: " + (e.message || e)));
  window.addEventListener("unhandledrejection", (e) => errs.push("約束エラー: " + ((e.reason && e.reason.message) || e.reason)));
  window.confirm = () => true; window.alert = () => {};
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (id) => document.getElementById(id);
  const wait = async (fn, ms) => { const t = Date.now() + (ms || 10000); while (Date.now() < t) { try { if (fn()) return true; } catch (e) {} await sleep(200); } return false; };
  const isPro = !!state.items;
  const V = els.srcVideo;
  const step = async (name, fn) => { try { await fn(); } catch (e) { ok(name + "（途中で止まった）", false, e && e.message); } };
  const makeImage = async (label, color) => {
    const c = document.createElement("canvas"); c.width = 720; c.height = 1280;
    const g = c.getContext("2d"); g.fillStyle = color; g.fillRect(0, 0, 720, 1280); g.fillStyle = "#fff"; g.font = "bold 80px sans-serif"; g.fillText(label, 60, 640);
    const b = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.8));
    return new File([b], label + ".jpg", { type: "image/jpeg" });
  };
  const putFiles = (input, files) => { const dt = new DataTransfer(); files.forEach((f) => dt.items.add(f)); input.files = dt.files; input.dispatchEvent(new Event("change", { bubbles: true })); };
  const mainBlob = isPro ? (state.items[0] && state.items[0].blob) : state.file;

  // ---------- こだわり：素材を増やす ----------
  if (isPro) await step("複数素材", async () => {
    const n0 = state.items.length;
    const img = await makeImage("写真A", "#7E57C2");
    const vid2 = new File([mainBlob], "2本目の動画.mp4", { type: "video/mp4" });
    putFiles($("fileInput"), [vid2, img]);
    await wait(() => state.items.length >= n0 + 2, 30000);
    ok("動画と写真を追加", state.items.length === n0 + 2, n0 + "→" + state.items.length + "個");
    const it2 = state.items.find((it) => it.name === "2本目の動画.mp4");
    if (it2) {
      selectItem(it2); await wait(() => state.currentItem === it2 && V.readyState >= 1, 8000);
      ok("2本目に切り替え", state.currentItem === it2, state.currentItem && state.currentItem.name);
      const setv = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); };
      setv("rangeStartM", "0"); setv("rangeStartS", "20"); setv("rangeEndM", "0"); setv("rangeEndS", "26");
      $("addRangeBtn").click(); await sleep(300);
      ok("2本目に範囲を追加", (it2.ranges || []).length === 1, JSON.stringify(it2.ranges));
      ok("「今は「2本目」の範囲2」表示", /2本目/.test($("nowRangeText").textContent), $("nowRangeText").textContent);
    }
    const q = buildTimeline();
    ok("つなげる順番に全部入る（範囲3＋写真）", q.filter((x) => x.kind === "range").length === 3 && q.some((x) => x.kind === "image"), q.map((x) => x.kind).join(","));
    const first = state.items[0]; selectItem(first); await sleep(800);
    ok("1本目に戻すと1本目の範囲", state.ranges === first.ranges && first.ranges.length === 2, first.ranges.length + "個");
  });

  // ---------- かんたん：差し込み素材 ----------
  if (!isPro) await step("差し込み素材", async () => {
    const img = await makeImage("差し込みA", "#E91E63");
    putFiles($("insertInput"), [img]);
    await wait(() => state.inserts.length >= 1, 10000);
    ok("写真を差し込み", state.inserts.length === 1, state.inserts.length + "個");
    const q = editQueue();
    ok("差し込みがつなげる順番に入る", q.some((x) => x.kind === "image"), q.map((x) => x.kind).join(","));
  });

  // ---------- 編集プレビュー（写真・2本目をまたぐ） ----------
  await step("またぐ編集プレビュー", async () => {
    const q = isPro ? buildTimeline() : editQueue();
    const total = q.length ? q[q.length - 1].offset + q[q.length - 1].dur : 0;
    const imgIdx = q.findIndex((x) => x.kind === "image");
    if (imgIdx >= 0) {
      const pos = q[imgIdx].offset + 0.2;
      if (typeof editSeekTo === "function") { editPos = pos; }
      if (isPro) startPlayAll(pos); else startPlayAll(pos);
      await sleep(1500);
      ok("写真の場面を表示", playAll && playAll.idx === imgIdx, "idx=" + (playAll && playAll.idx) + " 写真=" + imgIdx);
      const after = await wait(() => playAll && playAll.idx > imgIdx && !V.paused, (q[imgIdx].dur + 6) * 1000);
      ok("写真の次の場面に進む", after || (!playAll && imgIdx === q.length - 1), "idx=" + (playAll && playAll.idx));
      if (playAll) stopPlayAll(true);
    }
    ok("全体の長さ", total > 0, total.toFixed(1) + "秒");
  });

  // ---------- 書き出し ----------
  const runExport = async () => {
    const old = state.resultUrl;
    els.exportLog.textContent = "";
    const eb = $("exportBtn"); eb.disabled = false; eb.click();
    await sleep(1500);
    const locked = document.body.classList.contains("svm-exporting");
    const t0 = Date.now();
    const done = await wait(() => (state.resultUrl && state.resultUrl !== old) || /エラー|止まってしまいました|できませんでした/.test(els.exportStatus.textContent), 240000);
    return { ok: !!(state.resultUrl && state.resultUrl !== old), locked, sec: (Date.now() - t0) / 1000, status: els.exportStatus.textContent, log: els.exportLog.textContent.replace(/\n/g, " / ") };
  };
  const probe = async (url) => {
    const v = document.createElement("video"); v.muted = true; v.preload = "metadata"; v.src = url;
    await new Promise((r) => { v.onloadedmetadata = r; v.onerror = r; setTimeout(r, 8000); });
    return { dur: v.duration, w: v.videoWidth, h: v.videoHeight, err: v.error ? v.error.code : 0 };
  };
  await step("書き出し", async () => {
    const q = isPro ? buildTimeline() : editQueue();
    const total = q.length ? q[q.length - 1].offset + q[q.length - 1].dur : 0;
    const r1 = await runExport();
    ok("書き出し中はプレビューを操作できない", r1.locked);
    ok("書き出しが終わる", r1.ok, r1.status + " / " + r1.log);
    ok("書き出し後は操作できる", !document.body.classList.contains("svm-exporting"));
    if (r1.ok) {
      const p = await probe(state.resultUrl);
      ok("完成動画の長さ", Math.abs(p.dur - total) < 1.2, p.dur.toFixed(1) + "秒（予定 " + total.toFixed(1) + "）" + p.w + "x" + p.h);
      // 字幕を1つ直して、もう一度
      const segs = (state.currentItem && state.currentItem.segments) || state.segments;
      if (segs.length) { segs[segs.length - 1].text = "最後をなおした"; state.segments = segs; renderSegList(); saveState(true); }
      const r2 = await runExport();
      ok("2回目の書き出し", r2.ok, r2.status);
      ok("2回目は前回の場面を使う", /前回と同じ場面/.test(r2.log), r2.log);
      if (r2.ok) { const p2 = await probe(state.resultUrl); ok("2回目の完成動画の長さ", Math.abs(p2.dur - total) < 1.2, p2.dur.toFixed(1) + "秒"); }
      ok("2回目は速い", r2.sec < r1.sec, r1.sec.toFixed(0) + "秒→" + r2.sec.toFixed(0) + "秒");
    }
  });
  ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
  return R.join("\n");
})()
