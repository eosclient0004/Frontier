#!/usr/bin/env python3
"""Preview server for the redesigned Frontier Texture Studio UI prototype."""
import http.server
import os
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8125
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
        print(f"Serving Texture Studio UI Redesign at http://0.0.0.0:{PORT}/", flush=True)
        httpd.serve_forever()
