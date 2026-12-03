# 本物のiPhone（BrowserStack Automate）で検証ページを開き、タップが必要な時は本物のタップをして、結果を待つ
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
user, key = os.environ["BROWSERSTACK_USERNAME"], os.environ["BROWSERSTACK_ACCESS_KEY"]
def make_opts(device, osv):
  opts = ArgOptions()
  opts.set_capability("browserName", "safari")
  opts.set_capability("bstack:options", {
    "deviceName": device, "osVersion": osv, "realMobile": "true",
    "local": "true", "localIdentifier": os.environ.get("BS_LOCAL_ID", "svm"),
    "projectName": "みっちーClip工房", "buildName": os.environ.get("BS_BUILD", "preview"), "sessionName": tag,
    "idleTimeout": 300, "deviceOrientation": "portrait",
  })
  opts.set_capability("appium:nativeWebTap", True)
  return opts
t_start = time.time()
drv = None
for dv in devices.split("|"):
    device, osv = dv.split(":")
    for attempt in range(2):
        try:
            drv = webdriver.Remote(command_executor=f"https://{user}:{key}@hub-cloud.browserstack.com/wd/hub", options=make_opts(device, osv))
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
    drv.get(f"http://bs-local.com:8000/ios-test/harness.html?target={tag}&{q}&t={int(time.time())}")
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
