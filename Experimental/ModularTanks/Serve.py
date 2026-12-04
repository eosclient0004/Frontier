#!/usr/bin/env python3
"""Static preview server for the Modular Sci-Fi Tanks WebGPU Studio."""

import http.server
import os
import socketserver

PORT = 8160
ROOT = os.path.dirname(os.path.abspath(__file__))


class TankStudioHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("0.0.0.0", PORT), TankStudioHandler) as httpd:
        print(f"Modular Sci-Fi Tanks (WebGPU) serving {ROOT} at http://0.0.0.0:{PORT}", flush=True)
        httpd.serve_forever()
