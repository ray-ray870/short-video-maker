# 試し版（preview/）を本番（ルート）に写す。
# 使い方：python3 tools/release.py   （リポジトリのいちばん上で実行）
# ・preview/index.html・easy.html・pro.html・stamp.html（とスタンプの絵）をルートに写し、画像やBGMの場所（../）を本番用に直す
# ・「プレビュー版 v123」を「v123」に、タイトルの「（プレビュー版）」を外す
# ・sw.js のキャッシュ名を版の番号に合わせる（新しい版が全員に届くように）
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
pv = root / "preview"
ver = None
for name in ["index.html", "easy.html", "pro.html", "stamp.html"]:
    s = (pv / name).read_text(encoding="utf-8")
    m = re.search(r"プレビュー版 v(\d+)", s)
    if m: ver = m.group(1)
    s = s.replace("../", "")               # 画像・BGM・素材は本番ではすぐ隣にある
    s = re.sub(r"プレビュー版 v(\d+)", r"v\1", s)
    s = s.replace("（プレビュー版）", "")
    (root / name).write_text(s, encoding="utf-8")
    print("写しました:", name)
if not ver: sys.exit("版の番号が見つかりませんでした")
# スタンプの絵（みっちー）も本番の隣に写す
import shutil
if (pv / "stamps").is_dir():
    (root / "stamps").mkdir(exist_ok=True)
    for f in (pv / "stamps").glob("*.png"):
        shutil.copy2(f, root / "stamps" / f.name)
    print("写しました: stamps/")
# アナウンサーの声を動かす部品
if (pv / "irodori.bundle.js").exists():
    shutil.copy2(pv / "irodori.bundle.js", root / "irodori.bundle.js")
    print("写しました: irodori.bundle.js")
sw = (root / "sw.js").read_text(encoding="utf-8")
sw = re.sub(r'const CACHE = "svm-v[^"]*";', 'const CACHE = "svm-v' + ver + '";', sw)
# 古い版のキャッシュだけ消す（アナウンサーの声の部品・辞書のキャッシュは消さない）
sw = sw.replace('ks.filter((k) => k !== CACHE)', 'ks.filter((k) => k.startsWith("svm-") && k !== CACHE)')
(root / "sw.js").write_text(sw, encoding="utf-8")
print("本番の版: v" + ver)
