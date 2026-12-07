// 7つ目：かんたん編集の色付け（辞書の単語・押した所だけ）
(async () => {
  const R = [];
  const ok = (name, cond, detail) => { R.push((cond ? "OK " : "NG ") + name + (detail !== undefined ? "（" + String(detail).slice(0, 300) + "）" : "")); return cond; };
  const errs = [];
  window.addEventListener("error", (e) => errs.push("エラー: " + (e.message || e)));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const wait = async (fn, ms) => { const t = Date.now() + (ms || 10000); while (Date.now() < t) { try { if (fn()) return true; } catch (e) {} await sleep(300); } return false; };
  const T1 = "今日はお母さんと天文館に行きました。天文館は山形屋の近くです";
  try {
    state.segments = [{ start: 0, end: 3, text: T1, range: 0, marks: {} }];
    if (els.segPanel) els.segPanel.style.display = "";
    renderSegList();
    const loaded = await wait(() => wordCache.has(T1), 90000);
    await sleep(600);
    const words = (wordCache.get(T1) || []).map((c) => c.w);
    ok("辞書で単語に区切れた", loaded && !wordFailed, words.join(" / "));
    ["お母さん", "天文館", "山形屋", "行きました"].forEach((w) => ok("単語「" + w + "」", words.indexOf(w) >= 0));
    ok("助詞がくっついていない", !words.some((w) => /^(天文館に|山形屋の|お母さんと)$/.test(w)));
    const btns = [...document.querySelectorAll("#segList .chip")].filter((x) => x.textContent === "天文館");
    ok("天文館のボタンが2つ", btns.length === 2, btns.length);
    if (btns[0]) { btns[0].click(); await sleep(500); }
    const keys = Object.keys(state.segments[0].marks || {});
    const btns2 = [...document.querySelectorAll("#segList .chip")].filter((x) => x.textContent === "天文館");
    ok("押した方だけ色が変わる", keys.length === 1 && /^#\d+:天文館$/.test(keys[0]) && /c-blue/.test(btns2[0].className) && !/c-/.test(btns2[1].className), keys.join(",") + " / " + btns2.map((x) => x.className).join(","));
    const fl = highlightFlags(T1, state.segments[0].marks);
    const i1 = T1.indexOf("天文館"), i2 = T1.indexOf("天文館", i1 + 1);
    ok("字幕の色も押した所だけ", fl[i1] > 0 && fl[i2] === 0, fl.join(""));
  } catch (e) { ok("途中で止まった", false, e && e.message); }
  ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
  return R.join("\n");
})()
