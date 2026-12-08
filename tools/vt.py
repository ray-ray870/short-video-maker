import time, sys
from playwright.sync_api import sync_playwright
URL="https://ray-ray870.github.io/short-video-maker/voicetest/"
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome", headless=False, args=["--enable-unsafe-webgpu","--enable-features=Vulkan","--use-angle=swiftshader","--use-webgpu-adapter=swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(); logs=[]
    pg.on("console", lambda m: logs.append(m.type+": "+m.text[:300]))
    pg.on("pageerror", lambda e: logs.append("PAGEERR "+str(e)[:300]))
    pg.goto(URL); time.sleep(3)
    print("gpu:", pg.evaluate("async()=>{if(!navigator.gpu)return 'none';const a=await navigator.gpu.requestAdapter();return a?JSON.stringify({fb:a.isFallbackAdapter,info:a.info&&a.info.vendor+'/'+a.info.architecture}):'noadapter'}"))
    time.sleep(60); pg.reload(); time.sleep(3)
    pg.fill("#text","こんにちは。")
    pg.click("#iroLoadBtn")
    for i in range(240):
        time.sleep(5); s2=pg.inner_text("#iroLoadStatus")
        if i%6==0: print(i*5, s2)
        if "読み込めました" in s2 or "読み込めませんでした" in s2: break
    print("ILOAD:", pg.inner_text("#iroLoadStatus"))
    if not pg.is_disabled("#iroSpeakBtn"):
        pg.click("#iroSpeakBtn")
        for i in range(150):
            time.sleep(5); s2=pg.inner_text("#iroSpeakStatus")
            if "できました" in s2 or "うまく" in s2: break
        print("ISPEAK:", pg.inner_text("#iroSpeakStatus"))
    print("\n".join(logs[-30:])); b.close()
