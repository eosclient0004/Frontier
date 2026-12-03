#!/usr/bin/env python3
"""Static HTTP server for Level 8 — The Automated Mega-Factory (0.0.0.0:8140)."""

import http.server
import os
import socketserver

PORT = 8140
DIRECTORY = os.path.dirname(os.path.abspath(__file__))


class MegaFactoryHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def log_message(self, format, *args):
        pass


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("0.0.0.0", PORT), MegaFactoryHandler) as httpd:
        print(f"Level 8 Automated Mega-Factory serving at http://0.0.0.0:{PORT}", flush=True)
        httpd.serve_forever()
