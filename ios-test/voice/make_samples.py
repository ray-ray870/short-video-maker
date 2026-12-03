# Kokoroの日本語の声を、いくつかの組み合わせで読み上げてサンプルを作る（声えらび用）
import base64, json, subprocess, sys, time
import numpy as np, wave
from playwright.sync_api import sync_playwright
TEXT = "みっちー財政カルテで、佐世保市のお財布を見てみよう。人口は、およそ24万人です。借金が減って、貯金が増えています。最後まで見てくれて、ありがとうございました。"
CANDS = [
  ("old_female", "female", 1.0, "_old_pro"), ("new_female", "female", 1.0, "pro"),
  ("old_high", "high", 1.15, "_old_pro"),    ("new_high", "high", 1.15, "pro"),
  ("old_male", "male", 1.0, "_old_pro"),     ("new_male", "male", 1.0, "pro"),
]
VB = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/"
def patch(html):
    a = 'packT = new Float32Array(tb); packK = new Float32Array(kb);'
    if html.count(a) != 1: return html
    html = html.replace(a, a + ' self.PACKS = {}; for (const nm of ["jf_nezumi","jf_tebukuro","jm_kumo","am_puck","am_liam","am_echo"]) self.PACKS[nm] = new Float32Array(await fetchBuf("' + VB + '" + nm + ".bin", "voice"));')
    b = '  if (voice === "male") {'
    html = html.replace(b, '  if (voice && typeof voice === "object") { style = new Float32Array(256); for (const nm in voice.mix) { const w = voice.mix[nm]; for (let i = 0; i < 256; i++) style[i] += w * self.PACKS[nm][off + i]; } }\n  else if (voice === "male") {')
    c = 'speed: new ort.Tensor("float32", new Float32Array([voice === "high" ? HIGH_SLOW : (voice === "male" ? MALE_SPEED : 1.0)]), [1]),'
    html = html.replace(c, 'speed: new ort.Tensor("float32", new Float32Array([(voice && typeof voice === "object" && voice.speed) || (voice === "high" ? HIGH_SLOW : (voice === "male" ? MALE_SPEED : 1.0))]), [1]),')
    return html
def f0med(path):
    w = wave.open(path); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; sr = w.getframerate()
    fr = int(0.04 * sr); hop = int(0.01 * sr); f = []
    for i in range(0, len(x) - fr, hop):
        s = x[i:i + fr]
        if np.sqrt((s ** 2).mean()) < 0.02: continue
        s = s - s.mean(); ac = np.correlate(s, s, 'full')[fr - 1:]; lo, hi = int(sr / 450), int(sr / 70)
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] > 0.4 * ac[0]: f.append(sr / k)
    return float(np.median(f)) if f else 0
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    out = {}
    pages = {}
    def page_for(name):
        if name in pages: return pages[name]
        pg = b.new_page()
        pg.on("console", lambda m: print("console:", m.text[:200]))
        pg.goto(f"http://localhost:8000/preview/{name}.html"); time.sleep(2)
        pg.evaluate("() => ttsInit(() => {})")
        pages[name] = pg
        return pg
    for name, v, pitch, pname in CANDS:
        pg = page_for(pname)
        t0 = time.time()
        b64 = pg.evaluate("""async ([text, v, pitch]) => {
          let pcm = await ttsGen(text, v);
          if (pitch !== 1) pcm = pitchShiftPcm(pcm, pitch);
          const blob = pcmToWavBlob(pcm, 24000);
          const buf = new Uint8Array(await blob.arrayBuffer()); let s = ""; for (let i = 0; i < buf.length; i++) s += String.fromCharCode(buf[i]); return btoa(s);
        }""", [TEXT, v, pitch])
        wav = f"out/{name}.wav"; open(wav, "wb").write(base64.b64decode(b64))
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-b:a", "48k", f"out/{name}.mp3"], check=True)
        out[name] = round(f0med(wav))
        mp3 = base64.b64encode(open(f"out/{name}.mp3", "rb").read()).decode()
        for j in range(0, len(mp3), 3000): print("B64|" + name + "|" + str(j // 3000) + "|" + mp3[j:j + 3000])
        print(name, "f0", out[name], "Hz", round(time.time() - t0, 1), "s")
    json.dump(out, open("out/f0.json", "w"), ensure_ascii=False, indent=1)
    b.close()
