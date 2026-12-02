# Android版Chromeに近い条件（Pixelの画面・UA）で、Google Chromeで検証ページを開いて結果を待つ
import sys, os, time, json
from playwright.sync_api import sync_playwright
tag, limit, q = sys.argv[1], int(sys.argv[2]), (sys.argv[3] if len(sys.argv) > 3 else "")
os.makedirs("results", exist_ok=True)
for ext in (".done", ".json"):
    try: os.remove(f"results/{tag}{ext}")
    except FileNotFoundError: pass
args = ["--enable-unsafe-webgpu", "--enable-features=Vulkan", "--use-vulkan=swiftshader", "--use-webgpu-adapter=swiftshader",
        "--disable-vulkan-surface", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required", "--enable-unsafe-swiftshader"]
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True, args=args)
    dev = p.devices["Pixel 7"]
    ctx = b.new_context(**dev)
    page = ctx.new_page()
    logs = []
    page.on("console", lambda m: logs.append(f"{m.type}: {m.text[:200]}") if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: logs.append(f"pageerror: {str(e)[:200]}"))
    page.goto(f"http://localhost:8000/ios-test/harness.html?target={tag}&{q}&t={int(time.time())}")
    t0 = time.time()
    while not os.path.exists(f"results/{tag}.done") and time.time() - t0 < limit:
        time.sleep(3)
    if not os.path.exists(f"results/{tag}.done"): print("TIMEOUT", tag)
    try: print(json.dumps(page.evaluate("navigator.userAgent")))
    except Exception: pass
    b.close()
print(f"==== {tag} ====")
try: print(open(f"results/{tag}.json").read())
except Exception: print("(結果なし)")
print("---- console ----"); print("\n".join(logs[-30:]))
