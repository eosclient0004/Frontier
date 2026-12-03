#!/usr/bin/env python3
"""Minimal HTTP preview server for Frontier ToolDeck + embedded Particle Workspace UI."""
import http.server
import os
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8100
ROOT = os.path.dirname(os.path.abspath(__file__))


class ToolDeckHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        if self.path in ("/", "", "/index.html"):
            self.path = "/ToolDeck.html"
        return super().do_GET()

    def do_HEAD(self):
        if self.path in ("/", "", "/index.html"):
            self.path = "/ToolDeck.html"
        return super().do_HEAD()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class ReuseServer(socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReuseServer(("0.0.0.0", PORT), ToolDeckHandler) as httpd:
        print(f"Serving ToolDeck at http://0.0.0.0:{PORT}/ (root -> ToolDeck.html)", flush=True)
        httpd.serve_forever()
