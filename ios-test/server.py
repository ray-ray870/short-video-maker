#!/usr/bin/env python3
"""テスト用ローカルサーバー：リポジトリを配信し、検証ページの結果(POST)を results/ に保存する。"""
import http.server, os, sys, urllib.parse

os.makedirs("results", exist_ok=True)


class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".mov": "video/quicktime", ".mp4": "video/mp4", ".webm": "video/webm",
                      ".mjs": "text/javascript", ".js": "text/javascript", ".webmanifest": "application/manifest+json"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_POST(self):
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        if u.path == "/ready":
            os.makedirs("results", exist_ok=True)
            t = q.get("target", ["x"])[0].replace("/", "")
            with open(f"results/{t}.ready", "w") as fp: fp.write(q.get("btn", [""])[0])
            self.send_response(204); self.end_headers(); return
        if u.path != "/result":
            self.send_error(404); return
        t = q.get("target", ["x"])[0].replace("/", "")
        body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        os.makedirs("results", exist_ok=True)
        with open(f"results/{t}.json", "wb") as fp:
            fp.write(body)
        if q.get("done"):
            open(f"results/{t}.done", "w").close()
        self.send_response(204); self.end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
http.server.ThreadingHTTPServer(("0.0.0.0", port), H).serve_forever()
