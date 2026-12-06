// みっちーClip工房：いろいろな使い方を順に試すテスト（アプリの画面の中で動かす）
// 結果は「OK／NG 項目名（くわしく）」の一覧で返す
(async () => {
  const R = [];
  const ok = (name, cond, detail) => { R.push((cond ? "OK " : "NG ") + name + (detail !== undefined ? "（" + String(detail).slice(0, 140) + "）" : "")); return cond; };
  const errs = [];
  window.addEventListener("error", (e) => errs.push("エラー: " + (e.message || e)));
  window.addEventListener("unhandledrejection", (e) => errs.push("約束エラー: " + ((e.reason && e.reason.message) || e.reason)));
  window.confirm = () => true; window.alert = () => {};
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (id) => document.getElementById(id);
  const wait = async (fn, ms) => { const t = Date.now() + (ms || 10000); while (Date.now() < t) { try { if (fn()) return true; } catch (e) {} await sleep(200); } return false; };
  const setv = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); };
  const isPro = !!state.items;
  const V = els.srcVideo;
  const seekRaw = async (t) => { V.currentTime = t; await wait(() => Math.abs(V.currentTime - t) < 0.6 && !V.seeking, 5000); };
  const step = async (name, fn) => { try { await fn(); } catch (e) { ok(name + "（途中で止まった）", false, e && e.message); } };

  // ---------- 1. 動画 ----------
  await step("動画", async () => {
    ok("動画の読み込み", await wait(() => V.readyState >= 1 && (V.duration || 0) > 0, 20000), "長さ " + (V.duration || 0).toFixed(1) + "秒");
    if (isPro) ok("素材の一覧に1つ", state.items.length >= 1, state.items.length + "個");
  });
  const D = V.duration || 0;

  // ---------- 2. 範囲 ----------
  await step("範囲", async () => {
    // 準備の段階で0〜10秒の範囲が入っているので、まず空にしてから試す（重なると追加できないため）
    state.ranges.splice(0, state.ranges.length); renderRanges(); updateActionButtons(); await sleep(200);
    setv("rangeStartM", "0"); setv("rangeStartS", "5"); setv("rangeEndM", "0"); setv("rangeEndS", "15");
    ok("作りかけの黄色い枠（手入力）", $("draftRange") && $("draftRange").style.display !== "none" && /範囲1/.test($("draftRange").textContent), $("draftRange") && $("draftRange").textContent);
    $("addRangeBtn").click(); await sleep(300);
    ok("範囲を手入力で追加", state.ranges.length === 1 && Math.abs(state.ranges[0].start - 5) < 0.3 && Math.abs(state.ranges[0].end - 15) < 0.3, JSON.stringify(state.ranges));
    ok("追加したら欄が空になる", $("rangeStartS").value === "" && $("rangeEndS").value === "", "開始秒=" + $("rangeStartS").value + " 終了秒=" + $("rangeEndS").value);
    ok("「今は範囲2」表示", /範囲2/.test($("nowRangeText").textContent), $("nowRangeText").textContent);
    await seekRaw(40); $("markStartBtn").click();
    await seekRaw(52); $("markEndBtn").click();
    ok("ここから・ここまでで作りかけ表示", /範囲2/.test($("draftRange").textContent) && /0:40|40/.test($("draftRange").textContent), $("draftRange").textContent);
    $("addRangeBtn").click(); await sleep(300);
    ok("ボタンで範囲2を追加", state.ranges.length === 2 && Math.abs(state.ranges[1].start - 40) < 0.6, JSON.stringify(state.ranges));
    ok("合計の表示", /合計/.test($("rangeTotal").textContent) && /2/.test($("rangeTotal").textContent), $("rangeTotal").textContent);
    // 3つ目を足して消す
    setv("rangeStartM", "1"); setv("rangeStartS", "10"); setv("rangeEndM", "1"); setv("rangeEndS", "20");
    $("addRangeBtn").click(); await sleep(300);
    const n3 = state.ranges.length;
    const dels = Array.from($("rangeList").querySelectorAll("button.danger"));
    if (dels.length) { dels[dels.length - 1].click(); await sleep(400); if ($("delYesBtn") && $("delConfirm") && getComputedStyle($("delConfirm")).display !== "none") { $("delYesBtn").click(); await sleep(300); } }
    ok("範囲の削除", n3 === 3 && state.ranges.length === 2, n3 + "→" + state.ranges.length);
    // おかしな入力
    setv("rangeStartM", "0"); setv("rangeStartS", "30"); setv("rangeEndM", "0"); setv("rangeEndS", "30.2");
    $("addRangeBtn").click(); await sleep(300);
    ok("短すぎる範囲は追加しない", state.ranges.length === 2, state.ranges.length + "個 / " + $("rangeStatus").textContent);
    setv("rangeStartM", ""); setv("rangeStartS", ""); setv("rangeEndM", ""); setv("rangeEndS", "");
    setv("rangeStartM", "0"); setv("rangeStartS", String(Math.max(0, D - 3))); setv("rangeEndM", "0"); setv("rangeEndS", String(D + 50));
    $("addRangeBtn").click(); await sleep(300);
    const last = state.ranges[state.ranges.length - 1];
    ok("動画の長さを超える終了は、長さまでに収める", !last || last.end <= D + 0.05, JSON.stringify(last));
    if (state.ranges.length > 2) { const d2 = Array.from($("rangeList").querySelectorAll("button.danger")); d2[d2.length - 1].click(); await sleep(400); if ($("delConfirm") && getComputedStyle($("delConfirm")).display !== "none") { $("delYesBtn").click(); await sleep(300); } }
    setv("rangeStartM", ""); setv("rangeStartS", ""); setv("rangeEndM", ""); setv("rangeEndS", "");
  });

  // ---------- 3. 元動画の帯・長いバー ----------
  await step("元動画のバー", async () => {
    const sk = $("stickSeek");
    if (D > 0 && sk) {
      sk.value = "500"; sk.dispatchEvent(new Event("input"));
      await sleep(200);
      const moved = Math.abs(V.currentTime - D / 2) < 1;
      ok("バーを動かしている間は移動しない", !moved || V.currentTime < 1, "t=" + V.currentTime.toFixed(1));
      ok("動かしている間は時間を表示", /\//.test($("stickTime").textContent), $("stickTime").textContent);
      sk.dispatchEvent(new Event("change"));
      await wait(() => Math.abs(V.currentTime - D / 2) < 1, 3000);
      ok("指を離したら移動", Math.abs(V.currentTime - D / 2) < 1, "t=" + V.currentTime.toFixed(1) + " 目標" + (D / 2).toFixed(1));
    }
  });

  // ---------- 4. 文字起こし（中身は作り物：速く確かめるため） ----------
  await step("文字起こし", async () => {
    window.transcribeWithWorker = async (audio, model, onP) => {
      for (let i = 0; i <= 4; i++) { if (onP) onP({ phase: "asr", pct: i * 25 }); await sleep(100); }
      const sec = (audio && audio.length ? audio.length / 16000 : 10);
      const out = []; let t = 0, k = 1;
      while (t + 2 < sec) { out.push({ text: "テストの字幕その" + (k++) + "です", timestamp: [t, Math.min(sec, t + 3)] }); t += 3; }
      return { text: out.map((c) => c.text).join(""), chunks: out };
    };
    $("transcribeBtn").click();
    const done = await wait(() => /完了|見つかりました/.test(els.asrStatus.textContent), 90000);
    ok("文字起こしが終わる", done, els.asrStatus.textContent);
    ok("字幕ができる", state.segments.length >= 3, state.segments.length + "件");
    ok("字幕の一覧が出る", $("segList").querySelectorAll(".seg").length === state.segments.length, $("segList").querySelectorAll(".seg").length + "件表示");
    const ta = $("segList").querySelector("textarea");
    if (ta) { ta.value = "なおした字幕"; ta.dispatchEvent(new Event("input", { bubbles: true })); ta.dispatchEvent(new Event("change", { bubbles: true })); await sleep(200); }
    ok("字幕を直せる", state.segments[0] && state.segments[0].text === "なおした字幕", state.segments[0] && state.segments[0].text);
  });

  // ---------- 5. 編集プレビュー ----------
  await step("編集プレビュー", async () => {
    const pbtn = $("playAllBtn");
    ok("編集プレビューのボタンが出る", pbtn && pbtn.style.display !== "none");
    pbtn.click();
    const started = await wait(() => playAll && !V.paused && V.currentTime > 0, 6000);
    ok("編集プレビューが始まる", started, "t=" + V.currentTime.toFixed(1));
    await sleep(2500);
    const t1 = V.currentTime;
    ok("映像が進む", playAll && t1 >= state.ranges[0].start && t1 < state.ranges[0].end + 1, "t=" + t1.toFixed(1));
    // 止める（帯のボタン）
    const eb = $("stickEditBtn");
    if (typeof toggleEditPlay === "function") toggleEditPlay(); else if (eb) eb.click();
    await sleep(500);
    ok("止まる", !playAll, "playAll=" + !!playAll);
    await sleep(2500);
    ok("止めた後に勝手に動き出さない", !playAll && V.paused, "playAll=" + !!playAll + " paused=" + V.paused);
    const stopPos = typeof editPos === "number" ? editPos : 0;
    ok("止めた位置を覚える", stopPos > 1, stopPos.toFixed(1) + "秒");
    // 5秒進む
    const fwd = isPro ? $("pvFwdBtn") : $("editFwdBtn");
    if (fwd) { fwd.click(); await sleep(400); }
    ok("5秒進む", Math.abs(editPos - (stopPos + 5)) < 1.2, stopPos.toFixed(1) + "→" + editPos.toFixed(1));
    const back = isPro ? $("pvBackBtn") : $("editBackBtn");
    if (back) { back.click(); await sleep(400); }
    ok("5秒戻る", Math.abs(editPos - stopPos) < 1.2, editPos.toFixed(1));
    // 続きから
    if (typeof toggleEditPlay === "function") toggleEditPlay();
    await wait(() => playAll && !V.paused, 5000);
    await sleep(1200);
    ok("止めた所から続き", playAll && V.currentTime >= state.ranges[0].start + stopPos - 1.5, "t=" + V.currentTime.toFixed(1));
    // 長いバーで2つ目の範囲へ
    const es = isPro ? $("pvSeek") : $("editSeek");
    const total = playAll ? playAll.total : 0;
    if (es && total) {
      const target = (state.ranges[0].end - state.ranges[0].start) + 2;
      es.value = String(Math.round(target / total * 1000)); es.dispatchEvent(new Event("input")); es.dispatchEvent(new Event("change"));
      await wait(() => playAll && playAll.idx >= 1 && !V.paused, 6000);
      await sleep(800);
      ok("長いバーで2つ目の範囲へ", playAll && Math.abs(V.currentTime - (state.ranges[1].start + 2)) < 2.5, "t=" + V.currentTime.toFixed(1) + " 目標" + (state.ranges[1].start + 2).toFixed(1));
    }
    // 最後まで
    const endOk = await wait(() => !playAll, 30000);
    ok("最後まで行くと止まる", endOk);
    // 字幕から見る
    const sp = $("segList").querySelectorAll(".seg-play");
    if (sp.length > 2) {
      const sg = state.segments[2];
      sp[2].click();
      await wait(() => playAll && !V.paused, 5000); await sleep(500);
      ok("「この字幕から見る」", playAll && Math.abs(V.currentTime - sg.start) < 1.5, "t=" + V.currentTime.toFixed(1) + " 字幕" + sg.start.toFixed(1));
      if (typeof toggleEditPlay === "function") toggleEditPlay(); else stopPlayAll(true);
      await sleep(300);
    }
  });

  // ---------- 6. 上の文字・BGM ----------
  await step("文字とBGM", async () => {
    setv("topText", "テストの見出し");
    ok("上の文字", (state.topText || $("topText").value) === "テストの見出し");
    const picks = $("bgmList").querySelectorAll(".bgm-pick");
    ok("BGMの一覧（なし＋11曲）", picks.length === 12, picks.length + "個");
    const p2 = Array.from(picks).find((b) => b.getAttribute("data-bgm") === "peaksun");
    if (p2) { p2.click(); await sleep(200); }
    ok("BGMを選ぶ", state.bgmId === "peaksun", state.bgmId);
    $("bgmVolLowBtn").click(); await sleep(100);
    ok("BGMの音量", state.bgmVol === "low", state.bgmVol);
    $("bgmVolMidBtn").click();
  });

  // ---------- 7. 保存 ----------
  await step("保存", async () => {
    try { saveState(true); } catch (e) {}
    await sleep(500);
    const key = isPro ? "svm-save-preview-v1" : "svm-save-easy-v1";
    let d = null; try { d = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
    const nRanges = d ? (isPro ? (d.items || []).reduce((a, it) => a + ((it.ranges || []).length), 0) || (d.ranges || []).length : (d.ranges || []).length) : -1;
    ok("作業が保存される", !!d && nRanges === state.ranges.length, "保存の範囲数 " + nRanges);
  });

  ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
  return R.join("\n");
})()
