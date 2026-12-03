# 本物のiPhone（TestMu AI＝旧LambdaTest）で検証ページを開き、タップが必要な時は本物のタップをして、結果を待つ
import sys, os, time, json
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.options import ArgOptions

# 端末は「機種:iOS」を | で区切って並べる（先頭から順に試す）
tag, limit, devices, q = sys.argv[1], int(sys.argv[2]), sys.argv[3], (sys.argv[4] if len(sys.argv) > 4 else "")
os.makedirs("results", exist_ok=True)
for ext in (".done", ".json", ".ready"):
    try: os.remove(f"results/{tag}{ext}")
    except FileNotFoundError: pass
user, key = os.environ["LT_USERNAME"], os.environ["LT_ACCESS_KEY"]
def make_opts(device, osv):
  opts = ArgOptions()
  opts.set_capability("browserName", "Safari")
  opts.set_capability("platformName", "ios")
  opts.set_capability("LT:Options", {
    "deviceName": device, "platformVersion": osv, "isRealMobile": True,
    "tunnel": True, "tunnelName": os.environ.get("LT_TUNNEL", "svm"),
    "project": "みっちーClip工房", "build": os.environ.get("BS_BUILD", "preview"), "name": tag,
    "idleTimeout": 300, "w3c": True,
  })
  return opts
t_start = time.time()
drv = None
for dv in devices.split("|"):
    device, osv = dv.split(":")
    for attempt in range(2):
        try:
            drv = webdriver.Remote(command_executor=f"https://{user}:{key}@mobile-hub.lambdatest.com/wd/hub", options=make_opts(device, osv))
            print("使う端末:", device, "iOS", osv)
            break
        except Exception as e:
            print("端末に接続できませんでした（" + device + " iOS " + osv + "）:", str(e)[:300])
            if "not supported" in str(e).lower() or "invalid" in str(e).lower(): break
            time.sleep(20)
    if drv: break
if not drv:
    print(f"==== {tag} ====\n(端末に接続できず)"); sys.exit(0)
print("接続まで", round(time.time() - t_start), "秒")
try:
    # 手元のテスト用サーバーへの入口：まず localhost、だめなら localhost.lambdatest.com
    opened = False
    for host in ["localhost", "localhost.lambdatest.com"]:
        try:
            drv.get(f"http://{host}:8000/ios-test/harness.html?target={tag}&{q}&t={int(time.time())}")
            for _ in range(20):
                time.sleep(1.5)
                try:
                    if drv.execute_script("return !!document.getElementById('f')"): opened = True; break
                except Exception: pass
            if opened: print("開けた入口:", host); break
            print("開けなかった入口:", host, (drv.current_url or "")[:120])
        except Exception as e:
            print("入口エラー:", host, str(e)[:200])
    if not opened: print("テスト用のページを開けませんでした")
    t0 = time.time()
    while not os.path.exists(f"results/{tag}.done") and time.time() - t0 < limit:
        if os.path.exists(f"results/{tag}.ready"):
            btn = open(f"results/{tag}.ready").read().strip() or "transcribeBtn"
            os.remove(f"results/{tag}.ready")
            time.sleep(1.5)
            try:
                drv.switch_to.default_content()
                drv.switch_to.frame(drv.find_element(By.TAG_NAME, "iframe"))
                drv.find_element(By.ID, btn).click()
                print("タップした:", btn, round(time.time() - t0), "秒")
            except Exception as e:
                print("タップ失敗:", btn, str(e)[:200])
            finally:
                try: drv.switch_to.default_content()
                except Exception: pass
        # 端末との接続が切れないように、ときどき軽い問い合わせをする
        try: drv.title
        except Exception: pass
        time.sleep(3)
    if not os.path.exists(f"results/{tag}.done"): print("TIMEOUT", tag)
    try: print(json.dumps(drv.execute_script("return navigator.userAgent")))
    except Exception: pass
finally:
    try: drv.quit()
    except Exception: pass
print(f"==== {tag} ====")
try: print(open(f"results/{tag}.json").read())
except Exception: print("(結果なし)")
print("かかった時間", round(time.time() - t_start), "秒")
