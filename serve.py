"""Máy chủ cục bộ cho bài trình chiếu và cửa sổ lời thoại riêng."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from functools import partial
from io import BytesIO
import sys

folder=Path(__file__).resolve().parent
class Presentation(SimpleHTTPRequestHandler):
    def send_head(self):
        if urlsplit(self.path).path != '/loi-thoai.html':
            return super().send_head()
        if self.headers.get('Host') not in {f'{h}:{self.server.server_port}' for h in ('127.0.0.1','localhost')}:
            return self.send_error(403)
        data=(folder/'content/loi-thoai.html').read_bytes()
        self.send_response(200)
        self.send_header('Content-Type','text/html; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        return BytesIO(data)

if __name__=='__main__':
    port=int(sys.argv[1]) if len(sys.argv)>1 else 8000
    with ThreadingHTTPServer(('127.0.0.1',port),partial(Presentation,directory=str(folder/'dist'))) as server:
        print(f'http://127.0.0.1:{port}/',flush=True)
        server.serve_forever()
