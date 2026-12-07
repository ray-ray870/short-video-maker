// 8つ目：スタンプ（早送りの保存と、再生しながらの保存をくらべる）
(async () => {
  const R = [];
  const ok = (name, cond, detail) => { R.push((cond ? "OK " : "NG ") + name + (detail !== undefined ? "（" + String(detail).slice(0, 300) + "）" : "")); return cond; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  try {
    const fr = document.createElement("iframe");
    fr.style.cssText = "position:fixed;left:0;top:0;width:393px;height:852px;z-index:99999;background:#fff;border:0";
    fr.src = "/preview/stamp.html?t=" + Date.now();
    document.body.appendChild(fr);
    await new Promise((r) => { fr.onload = r; setTimeout(r, 15000); });
    const S = fr.contentWindow, errs = [];
    const ST = () => S.eval("st");
    S.addEventListener("error", (e) => errs.push(e.message || String(e)));
    const wait = async (fn, ms) => { const t = Date.now() + (ms || 10000); while (Date.now() < t) { try { if (fn()) return true; } catch (e) {} await sleep(300); } return false; };
    for (const name of ["plain.mp4"]) {
      const blob = await (await fetch("/ios-test/v/" + name, { cache: "no-store" })).blob();
      await S.openVideo(blob, name);
      ok("動画を読み込める（" + name + "）", await wait(() => ST().dur > 0, 15000), ST().dur + "秒 " + ST().W + "x" + ST().H);
      S.addStamp("emoji", "✨"); ST().sel.anim = "pop";
      S.addStamp("img", "stamps/mitchie-mitchie.png"); ST().sel.anim = "float"; ST().sel.time = "range"; ST().sel.t0 = 1; ST().sel.t1 = 4;
      S.addStamp("mosaic", "", { shape: "rect" }); ST().sel.w = 300; ST().sel.h = 150;
      await sleep(800);
      ok("スタンプを3つ置ける", ST().stamps.length === 3, ST().stamps.map((s) => s.kind).join(","));
      const run = async (label) => {
        S.__stampResult = null;
        const t0 = Date.now();
        S.document.getElementById("saveBtn").click();
        const done = await wait(() => S.__stampResult || /うまく/.test(S.document.getElementById("saveStatus").textContent), 600000);
        const r = S.__stampResult;
        const secs = ((Date.now() - t0) / 1000).toFixed(1);
        let dur = 0, wh = "";
        if (r) {
          const vv = S.document.createElement("video"); vv.muted = true; vv.src = URL.createObjectURL(r.blob);
          await new Promise((q) => { vv.onloadedmetadata = q; vv.onerror = q; setTimeout(q, 8000); });
          dur = vv.duration; wh = vv.videoWidth + "x" + vv.videoHeight;
        }
        ok(label + "で保存できる", !!r && Math.abs(dur - ST().dur) < 1, secs + "秒 / 動画" + ST().dur.toFixed(1) + "秒 / 出来上がり" + (dur ? dur.toFixed(1) : "-") + "秒 " + wh + " / コマ" + (r ? r.frames : "-") + " / 音" + (r ? r.audio : "-") + " / やり方=" + (r ? r.mode : "-") + " / " + (S.__stampFastNote || "") + " / " + S.document.getElementById("saveStatus").textContent.slice(0, 60));
        return r;
      };
      const a = await run("早送り");
      ok("早送りのやり方で作れた", a && a.mode === "fast", a ? a.mode + " " + (S.__stampFastNote || "") : "-");
      // くらべるために、早送りの部品をわざと使えなくする
      const keep = S.VideoDecoder; try { S.VideoDecoder = undefined; } catch (e) {}
      S.__stampFastNote = "";
      const b = await run("再生しながら");
      try { S.VideoDecoder = keep; } catch (e) {}
      ok("再生しながらのやり方で作れた", b && b.mode === "realtime", b ? b.mode : "-");
    }
    ok("画面のエラーなし", errs.length === 0, errs.slice(0, 3).join(" / "));
    fr.remove();
  } catch (e) { ok("途中で止まった", false, e && e.message); }
  return R.join("\n");
})()
