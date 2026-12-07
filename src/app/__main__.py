"""Start CikguKit:  python -m app  [--reload] [--port 8000] [--no-browser]"""
import argparse
import threading
import webbrowser

import uvicorn


def main():
    parser = argparse.ArgumentParser(prog="python -m app")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--reload", action="store_true", help="restart on code changes (development)")
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()

    url = "http://localhost:" + str(args.port)
    if not args.no_browser and not args.reload:
        threading.Timer(1.2, lambda: webbrowser.open(url)).start()

    # 127.0.0.1 only: the app is never reachable from other machines (PRD DATA-3).
    uvicorn.run("app.main:app", host="127.0.0.1", port=args.port, reload=args.reload)


if __name__ == "__main__":
    main()
