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
    pg.click("#loadBtn")
    for i in range(240):
        time.sleep(5); s=pg.inner_text("#loadStatus")
        if i%6==0: print(i*5, s)
        if "読み込めました" in s or "読み込めませんでした" in s: break
    print("LOAD:", pg.inner_text("#loadStatus"))
    if not pg.is_disabled("#speakBtn"):
        pg.click("#speakBtn")
        for i in range(120):
            time.sleep(5); s=pg.inner_text("#speakStatus")
            if "できました" in s or "うまく" in s: break
        print("SPEAK:", pg.inner_text("#speakStatus"))
    print("\n".join(logs[-30:])); b.close()
