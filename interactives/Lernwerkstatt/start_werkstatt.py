"""Optional standalone starter: local-only server, no packages or internet required."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import webbrowser

def main():
    handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parent))
    server = None
    for port in range(8000, 8011):
        try:
            server = ThreadingHTTPServer(('127.0.0.1', port), handler)
            break
        except OSError:
            continue
    if server is None:
        print('Kein freier lokaler Port zwischen 8000 und 8010. Bitte andere Server schliessen.')
        return
    url = f'http://127.0.0.1:{server.server_port}/werkstatt/werkstatt.html'
    print(f'Werkstatt: {url}\nZum Beenden dieses Fenster schliessen oder Strg+C druecken.')
    Thread(target=webbrowser.open, args=(url,), daemon=True).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()

if __name__ == '__main__':
    main()
