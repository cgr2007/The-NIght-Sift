#!/usr/bin/env python3
"""Serve only the study app's public files to devices on the local network."""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import argparse
import mimetypes


ROOT = Path(__file__).resolve().parent
PUBLIC_FILES = {
    "/": "index.html",
    "/index.html": "index.html",
    "/app.js": "app.js",
    "/styles.css": "styles.css",
}


class StudyHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self._serve_file(send_body=True)

    def do_HEAD(self):
        self._serve_file(send_body=False)

    def _serve_file(self, send_body):
        filename = PUBLIC_FILES.get(urlsplit(self.path).path)
        if filename is None:
            self.send_error(404)
            return

        try:
            contents = (ROOT / filename).read_bytes()
        except OSError:
            self.send_error(500, "Study app file could not be read.")
            return

        content_type = mimetypes.guess_type(filename)[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", f"{content_type}; charset=utf-8")
        self.send_header("Content-Length", str(len(contents)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if send_body:
            self.wfile.write(contents)

    def log_message(self, format_string, *args):
        print(f"{self.client_address[0]} - {format_string % args}")


def main():
    parser = argparse.ArgumentParser(description="Serve the Applied Health study app on a local network.")
    parser.add_argument("--bind", default="0.0.0.0", help="Network interface address to bind to.")
    parser.add_argument("--port", type=int, default=8765, help="Local web server port.")
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.bind, args.port), StudyHandler)
    print(f"Serving The Night Shift on {args.bind}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
