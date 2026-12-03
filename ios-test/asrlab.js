// 文字起こしの部品の組み合わせを、いくつか試して比べる（iOS 17/18 で失敗する原因を調べる）
(async (note, send) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // 話し声（gTTS）を16kHzモノラルにする
  const ab = await (await fetch("/ios-test/v/part.mp3")).arrayBuffer();
  const AC = window.AudioContext || window.webkitAudioContext; const ac = new AC();
  const buf = await new Promise((res, rej) => { const p = ac.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
  const len = Math.ceil(buf.duration * 16000);
  const oc = new OfflineAudioContext(1, len, 16000);
  const src = oc.createBufferSource(); src.buffer = buf; src.connect(oc.destination); src.start();
  const rendered = await oc.startRendering();
  const audio = rendered.getChannelData(0).slice(0, 16000 * 8);
  note("音声 " + (audio.length / 16000).toFixed(1) + "秒");
  const V2 = "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js";
  const V4 = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
  const variants = [
    { name: "今の作り（v2・base・軽量版）", lib: V2, model: "Xenova/whisper-base", opts: { quantized: true }, pre: "" },
    { name: "v2・base・軽量版・SIMDなし", lib: V2, model: "Xenova/whisper-base", opts: { quantized: true }, pre: "env.backends.onnx.wasm.simd = false;" },
    { name: "v2・base・通常版", lib: V2, model: "Xenova/whisper-base", opts: { quantized: false }, pre: "" },
    { name: "v2・tiny・軽量版", lib: V2, model: "Xenova/whisper-tiny", opts: { quantized: true }, pre: "" },
    { name: "v4・base・q8（CPU）", lib: V4, model: "onnx-community/whisper-base", opts: { device: "wasm", dtype: "q8" }, pre: "" },
    { name: "v4・base・fp32（CPU）", lib: V4, model: "onnx-community/whisper-base", opts: { device: "wasm", dtype: "fp32" }, pre: "" },
    { name: "v4・base・エンコーダfp32＋デコーダq8（CPU）", lib: V4, model: "onnx-community/whisper-base", opts: { device: "wasm", dtype: { encoder_model: "fp32", decoder_model_merged: "q8" } }, pre: "" },
  ];
  const only = (new URLSearchParams(location.search).get("variants") || "").split(",").filter(Boolean).map(Number);
  for (let vi = 0; vi < variants.length; vi++) {
    if (only.length && only.indexOf(vi) < 0) continue;
    const v = variants[vi];
    const code = [
      'import { pipeline, env } from "' + v.lib + '";',
      "env.allowLocalModels = false;", v.pre,
      "self.onmessage = async (e) => {",
      "  const t0 = Date.now();",
      "  try {",
      "    const tr = await pipeline('automatic-speech-recognition', e.data.model, e.data.opts);",
      "    const t1 = Date.now();",
      '    const out = await tr(e.data.audio, { language: "japanese", task: "transcribe", return_timestamps: true, chunk_length_s: 30, stride_length_s: 5 });',
      "    self.postMessage({ ok: true, load: (t1 - t0) / 1000, run: (Date.now() - t1) / 1000, text: out.text });",
      "  } catch (err) { self.postMessage({ ok: false, sec: (Date.now() - t0) / 1000, err: String((err && err.message) || err) }); }",
      "};",
    ].join("\n");
    const w = new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })), { type: "module" });
    const res = await new Promise((resolve) => {
      const to = setTimeout(() => resolve({ ok: false, err: "時間切れ（6分）" }), 360000);
      w.onmessage = (e) => { clearTimeout(to); resolve(e.data); };
      w.onerror = (e) => { clearTimeout(to); resolve({ ok: false, err: "worker error: " + (e.message || e) }); };
      w.postMessage({ audio, model: v.model, opts: v.opts });
    });
    w.terminate();
    note("【" + v.name + "】" + (res.ok ? "成功 読み込み" + res.load.toFixed(1) + "秒 文字起こし" + res.run.toFixed(1) + "秒 「" + String(res.text).slice(0, 40) + "」" : "失敗 " + res.err));
    await send(false);
    await sleep(1000);
  }
})
