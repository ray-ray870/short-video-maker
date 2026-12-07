// 6つ目：通しのナレーションの字幕のタイミング・進み具合・単語の区切り・押した所だけの色付け
(async () => {
  const R = [];
  const ok = (name, cond, detail) => { R.push((cond ? "OK " : "NG ") + name + (detail !== undefined ? "（" + String(detail).slice(0, 400) + "）" : "")); return cond; };
  const errs = [];
  window.addEventListener("error", (e) => errs.push("エラー: " + (e.message || e)));
  window.addEventListener("unhandledrejection", (e) => errs.push("約束エラー: " + ((e.reason && e.reason.message) || e.reason)));
  window.confirm = () => true; window.alert = () => {};
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (id) => document.getElementById(id);
  const wait = async (fn, ms) => { const t = Date.now() + (ms || 10000); while (Date.now() < t) { try { if (fn()) return true; } catch (e) {} await sleep(300); } return false; };
  const TXT = "今日はお母さんと久しぶりに天文館に行きました。\n天文館はもうクリスマスイルミネーションが飾られていました。\n\n山形屋でお歳暮の注文完了。美味しいトンカツを食べたよ。\n彩香と玲子の行きつけだった喫茶店で一息。シフォンケーキ美味しかったな";
  try {
    const mk = (color) => new Promise((res) => { const c = document.createElement("canvas"); c.width = 720; c.height = 960; const g = c.getContext("2d"); g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); c.toBlob((b) => res(new File([b], color + ".jpg", { type: "image/jpeg" })), "image/jpeg", 0.8); });
    const dt = new DataTransfer(); for (const c of ["red", "green", "blue"]) dt.items.add(await mk(c));
    $("fileInput").files = dt.files; $("fileInput").dispatchEvent(new Event("change", { bubbles: true }));
    await wait(() => state.items.filter((i) => i.kind === "photo").length === 3, 20000);
    state.items.filter((i) => i.kind !== "photo").forEach((i) => removeItem(i));
    await sleep(800);
    if (state.mode !== "narr") { $("modeNarrBtn").click(); await sleep(600); }
    if (!state.ppAdvanced) { $("ppAdvBtn").click(); await sleep(400); }
    $("ppAllBtn").click(); await sleep(400); $("ppEachBtn").click(); await sleep(400);
    ok("通し・写真ごとに決める", allPhotoActive() && state.allSecMode === "each", photoNarrMode() + "/" + state.allSecMode);
    // 写真を長めにして、写真の合計の方が声より長い状態にする（前はここで字幕が伸びてズレた）
    state.items.forEach((it) => { it.photoSec = 15; it.secAuto = false; });
    const sta = document.querySelector("#boxList textarea.box-sub");
    sta.value = TXT; sta.dispatchEvent(new Event("input", { bubbles: true })); sta.dispatchEvent(new Event("change", { bubbles: true }));
    await sleep(600);
    // 単語の区切り（辞書）
    const loaded = await wait(() => wordCache.has(TXT), 90000);
    const chips = wordCache.get(TXT) || [];
    const words = chips.map((c) => c.w);
    ok("辞書で単語に区切れた", loaded && !wordFailed, words.join(" / "));
    ["お母さん", "天文館", "山形屋", "喫茶店", "彩香", "玲子", "行きました", "お歳暮"].forEach((w) => ok("単語「" + w + "」", words.indexOf(w) >= 0));
    ok("助詞がくっついていない", !words.some((w) => /^(天文館に|山形屋で|喫茶店で|お母さんと)$/.test(w)));
    // 押した所だけの色
    await sleep(500);
    const btns = [...document.querySelectorAll("#boxList .chip")].filter((x) => x.textContent === "天文館");
    ok("天文館のボタンが2つ", btns.length === 2, btns.length);
    if (btns[0]) { btns[0].click(); await sleep(500); }
    const b0 = state.boxes[0];
    const keys = Object.keys(b0.marks || {});
    const btns2 = [...document.querySelectorAll("#boxList .chip")].filter((x) => x.textContent === "天文館");
    ok("押した方だけ色が変わる", keys.length === 1 && /^#\d+:天文館$/.test(keys[0]) && btns2.length === 2 && /c-blue/.test(btns2[0].className) && !/c-/.test(btns2[1].className), keys.join(",") + " / " + btns2.map((x) => x.className).join(","));
    // 声を作る（本物のAIナレーション）
    const seen = new Set(); const iv = setInterval(() => { const v = +els.narrProgress.value; if (els.narrProgress.style.display === "block" && v > 0 && v < 100) seen.add(v); }, 200);
    const etaSeen = new Set(); const iv2 = setInterval(() => { document.querySelectorAll(".wait-panel .wp-eta").forEach((e) => { if (e.offsetParent && e.textContent) etaSeen.add(e.textContent); }); }, 1000);
    const t0 = Date.now();
    els.narrGenBtn.click();
    const done = await wait(() => state.narrReady && els.narrProgress.style.display !== "block", 1500000);
    clearInterval(iv); clearInterval(iv2);
    ok("ナレーションができた", done, ((Date.now() - t0) / 1000).toFixed(0) + "秒 / " + els.narrStatus.textContent);
    ok("作っている間に進み具合が進む", seen.size >= 3, [...seen].sort((a, b) => a - b).join(","));
    ok("残り時間の目安が出た", [...etaSeen].some((t) => /あと/.test(t)), [...etaSeen].join(" | "));
    await sleep(1500);
    const panelOpen = [...document.querySelectorAll(".wait-panel")].some((p) => p.offsetParent && /作成中/.test(p.textContent) && !p.classList.contains("err"));
    ok("終わったら作成中の表示が消える", !panelOpen);
    const b = state.boxes[0];
    ok("読んだ時間の記録がある", Array.isArray(b.chunks) && b.chunks.length >= 4, (b.chunks || []).map((c) => c.bi + ":" + c.s.toFixed(2) + "-" + c.e.toFixed(2)).join(" "));
    // 行ごとに、字幕の始まりと終わりが、その行を読んだ時間と合っているか
    const blocks = [];
    (b.chunks || []).forEach((c) => { (blocks[c.bi] = blocks[c.bi] || []).push(c); });
    const lines = TXT.split("\n").filter((l) => l.trim());
    const segs = state.segments;
    let bad = [];
    lines.forEach((ln, i) => {
      const bl = blocks[i]; if (!bl) { bad.push("行" + (i + 1) + "の記録なし"); return; }
      const mine = segs.filter((sg) => ln.indexOf(sg.text) >= 0 && sg.start >= bl[0].s - 0.3 && sg.start <= bl[bl.length - 1].e + 0.3);
      if (!mine.length) { bad.push("行" + (i + 1) + "の字幕なし"); return; }
      const st = Math.min(...mine.map((x) => x.start)), en = Math.max(...mine.map((x) => x.end));
      if (Math.abs(st - bl[0].s) > 0.15 || Math.abs(en - bl[bl.length - 1].e) > 0.15) bad.push("行" + (i + 1) + " 字幕" + st.toFixed(2) + "-" + en.toFixed(2) + " 声" + bl[0].s.toFixed(2) + "-" + bl[bl.length - 1].e.toFixed(2));
    });
    ok("字幕が声の時間に合っている", bad.length === 0, bad.join(" / ") + " | 声" + b.audioDur.toFixed(1) + "秒 / 写真" + totalOutputSec() + "秒");
    ok("字幕の最後が声の終わりを超えない", segs.length && Math.max(...segs.map((x) => x.end)) <= b.start + b.audioDur + 0.2, segs.length ? Math.max(...segs.map((x) => x.end)).toFixed(2) : "-");
    // 色付けが字幕にも、押した所だけ入っているか
    const s1 = segs.find((x) => x.text.indexOf("天文館") >= 0 && Object.keys(x.marks || {}).some((k) => /^#/.test(k)));
    const s2 = segs.filter((x) => x.text.indexOf("天文館") >= 0 && x !== s1);
    ok("字幕の色も押した所だけ", !!s1 && s2.every((x) => !Object.keys(x.marks || {}).some((k) => /天文館/.test(k))), (s1 ? JSON.stringify(s1.marks) : "なし") + " / " + s2.map((x) => JSON.stringify(x.marks)).join(","));
    // 完成動画：写真の場面にもナレーションの声が入っているか・字幕が写真の途中でも変わるか
    const used = []; const orig = window.composeSrc;
    window.composeSrc = function (ctx, W, H, bc, bcv, src, seg) { try { if (ctx && ctx.canvas && ctx.canvas.id === "outCanvas") { const t = seg ? seg.text.slice(0, 8) : "-"; if (used[used.length - 1] !== t) used.push(t); } } catch (x) {} return orig.apply(this, arguments); };
    const old = state.resultUrl, t1 = Date.now();
    els.exportBtn.disabled = false; els.exportBtn.click();
    const ex = await wait(() => (state.resultUrl && state.resultUrl !== old) || /エラー|止まってしまいました/.test(els.exportStatus.textContent), 900000);
    window.composeSrc = orig;
    ok("書き出しできた", !!(state.resultUrl && state.resultUrl !== old), ((Date.now() - t1) / 1000).toFixed(0) + "秒 / " + els.exportLog.textContent.replace(/\n/g, " / "));
    const subs = used.filter((t) => t !== "-");
    ok("完成動画の字幕が文ごとに変わる", subs.length >= segs.length - 1, subs.length + "回 / 字幕" + segs.length + "個 : " + used.join(" | "));
    if (state.resultUrl && state.resultUrl !== old) {
      try {
        const buf = await (await fetch(state.resultUrl)).arrayBuffer();
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const ab = await ac.decodeAudioData(buf);
        const ch = ab.getChannelData(0), sr = ab.sampleRate;
        const rms = (a, b) => { let s = 0, n = 0; for (let i = Math.floor(a * sr); i < Math.min(ch.length, Math.floor(b * sr)); i += 4) { s += ch[i] * ch[i]; n++; } return n ? Math.sqrt(s / n) : 0; };
        const per = []; let o = 0; state.items.forEach((it) => { per.push(rms(o + 0.2, o + Math.min(itemOutputSec(it), (b.audioDur || 0) - o) - 0.2)); o += itemOutputSec(it); });
        ok("完成動画の写真の場面に声が入っている", per.filter((x, i) => i * 15 < b.audioDur - 1).every((x) => x > 0.01), per.map((x) => x.toFixed(3)).join(","));
      } catch (e) { ok("完成動画の音を調べる", false, e && e.message); }
    }
  } catch (e) { ok("途中で止まった", false, e && e.message); }
  ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
  return R.join("\n");
})()
