"""Local companion for Shiri. Only serves this build on loopback."""
import os, json, secrets, webbrowser, threading
from pathlib import Path
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlsplit

HOST = '127.0.0.1'
PORT = 19836
ROOT = Path(__file__).resolve().parent / 'dist'
DATA = Path.home() / 'Library' / 'Application Support' / 'ShiriLocal'
LOCK = threading.Lock()
ORIGIN = f'http://{HOST}:{PORT}'


class App(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def reply(self, body, mime='application/json', code=200):
        self.send_response(code)
        self.send_header('Content-Type', mime + '; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def allowed(self):
        return (self.headers.get('Host') == f'{HOST}:{PORT}' and
                self.headers.get('Origin', ORIGIN) == ORIGIN)

    def do_GET(self):
        if not self.allowed():
            return self.reply(b'{}', code=403)
        path = urlsplit(self.path).path
        if path == '/key':
            return self.reply(json.dumps({'key': token}).encode())
        if path == '/data' and self.headers.get('X-Shiri') == token:
            return self.reply((DATA/'snapshot.json').read_bytes() if (DATA/'snapshot.json').exists() else b'{}')
        if path == '/calendar/'+token+'.ics' and (DATA/'shiri.ics').exists():
            return self.reply((DATA/'shiri.ics').read_bytes(), 'text/calendar')
        mime = {'/':'text/html','/index.html':'text/html','/app.js':'application/javascript','/style.css':'text/css'}
        if path in mime:
            return self.reply((ROOT/(path[1:] or 'index.html')).read_bytes(), mime[path])
        self.reply(b'{}', code=404)

    def do_POST(self):
        if not self.allowed() or self.path != '/sync' or self.headers.get('X-Shiri') != token:
            return self.reply(b'{}', code=403)
        try:
            size = int(self.headers.get('Content-Length','0'))
            if not 0 < size < 16000000:
                raise ValueError()
            payload = json.loads(self.rfile.read(size))
            if payload['state']['v'] != 1 or not payload['ics'].startswith('BEGIN:VCALENDAR'):
                raise ValueError()
            with LOCK:
                for name, value in [('snapshot.json',json.dumps(payload['state'],ensure_ascii=False)),('shiri.ics',payload['ics'])]:
                    tmp = DATA/(name+'.tmp')
                    tmp.write_text(value, encoding='utf-8')
                    tmp.replace(DATA/name)
            self.reply(b'{}')
        except (ValueError, KeyError, TypeError, AttributeError):
            self.reply(b'{}', code=400)


if __name__ == '__main__':
    os.umask(0o077)
    DATA.mkdir(parents=True, exist_ok=True)
    secret = DATA/'subscription.key'
    if not secret.exists():
        secret.write_text(secrets.token_urlsafe(32))
    token = secret.read_text().strip()
    with ThreadingHTTPServer((HOST,PORT),App) as server:
        print('拾日已启动。请保留此窗口，退出请按 Control+C。', ORIGIN)
        threading.Timer(.5, lambda:webbrowser.open(ORIGIN)).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
