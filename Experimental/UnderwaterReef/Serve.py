#!/usr/bin/env python3
"""Serve the offline Underwater Reef preview from the repository root."""

import argparse
import functools
import mimetypes
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

RepositoryRoot = Path(__file__).resolve().parents[2]
Landing = '/Experimental/UnderwaterReef/index.html'
mimetypes.add_type('text/javascript', '.js')


class ReefHandler(SimpleHTTPRequestHandler):
    def __init__(self, *Arguments, **Keywords):
        super().__init__(*Arguments, directory=str(RepositoryRoot), **Keywords)

    def do_GET(self):
        if self.path in ('/', '/index.html'):
            self.send_response(302)
            self.send_header('Location', Landing)
            self.end_headers()
            return
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def log_message(self, Format, *Arguments):
        Message = Format % Arguments
        if ' 200 ' not in Message and ' 302 ' not in Message:
            print('  %s' % Message)


def Main():
    Parser = argparse.ArgumentParser(description='Serve the underwater reef preview.')
    Parser.add_argument('--host', default='0.0.0.0')
    Parser.add_argument('--port', type=int, default=8080)
    Options = Parser.parse_args()
    Server = ThreadingHTTPServer((Options.host, Options.port), ReefHandler)
    print('Underwater Reef preview at http://%s:%d%s' % (Options.host, Options.port, Landing))
    Server.serve_forever()


if __name__ == '__main__':
    Main()
