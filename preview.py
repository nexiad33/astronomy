# Software created by Giorgos Kontos via Python
# Local preview: fetches the news, starts a small web server and opens the site in your browser.
# Usage: python preview.py   (stop with Ctrl+C)
import os, subprocess, sys, threading, webbrowser, http.server, socketserver
os.chdir(os.path.dirname(os.path.abspath(__file__)))
try:
    subprocess.run([sys.executable, "fetch_news.py"], check=True)
except Exception as e:
    print("News fetch failed, the site will show the fallback link:", e)
try:
    subprocess.run([sys.executable, "build_gallery.py"], check=True)
except Exception as e:
    print("Gallery build failed:", e)
PORT = 8000
threading.Timer(1, lambda: webbrowser.open(f"http://localhost:{PORT}/")).start()
with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as srv:
    print(f"Site running at http://localhost:{PORT}/  (Ctrl+C to stop)")
    srv.serve_forever()
