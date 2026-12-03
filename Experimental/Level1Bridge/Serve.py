#!/usr/bin/env python3
"""HTTP server for Level 1 — 100% Procedural Giant Suspension Bridge."""
import http.server
import os
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8130
ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class ReuseServer(socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReuseServer(("0.0.0.0", PORT), Handler) as httpd:
        print(f"Serving Level 1 Procedural Suspension Bridge at http://0.0.0.0:{PORT}/", flush=True)
        httpd.serve_forever()
