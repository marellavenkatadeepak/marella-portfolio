"""Serve the static export under its deployment prefix for the test run."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import subprocess
import sys
import threading
from urllib.parse import urlsplit

prefix = os.getenv("NEXT_PUBLIC_BASE_PATH", "").rstrip("/")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="out", **kwargs)

    def do_GET(self):
        if not urlsplit(self.path).path.startswith(prefix + "/"):
            return self.send_error(404)
        self.path = self.path[len(prefix):]
        super().do_GET()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        os.environ["PORTFOLIO_TEST_PORT"] = str(server.server_port)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        cli = Path("node_modules/@playwright/test/cli.js")
        sys.exit(subprocess.call(["node", str(cli), "test", *sys.argv[1:]]))
