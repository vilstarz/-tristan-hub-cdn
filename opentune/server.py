"""Read-only OpenTune search service and official YouTube player component."""
import truststore
truststore.inject_into_ssl()

import json
import os
import re
import threading
import time
from collections import OrderedDict, deque
from pathlib import Path
from urllib.parse import urlsplit

from flask import Flask, Response, jsonify, request, send_from_directory
from catalog import search_music, search_provider

ROOT = Path(__file__).resolve().parent
app = Flask(__name__, static_folder=str(ROOT / "static"), static_url_path="/assets")
app.config["MAX_CONTENT_LENGTH"] = 4096
lock = threading.Lock()
inflight = threading.BoundedSemaphore(2)
cache = OrderedDict()
limits = OrderedDict()
SERVICE = "tristan-opentune-v1"


def public_origin(value):
    if value == "null":
        return value
    try:
        url = urlsplit(value)
        if url.scheme in ("https", "http") and url.netloc and not url.username and not url.password and url.path in ("", "/") and not url.query and not url.fragment:
            return f"{url.scheme}://{url.netloc}"
    except ValueError:
        pass
    return None


@app.after_request
def response_headers(response):
    # Read-only public metadata: no cookies, authorization headers or account routes.
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET, OPTIONS"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    if request.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/api/health")
def health():
    return jsonify(ok=True, service=SERVICE, accounts=False, audioProxy=False,
                   searchProvider=search_provider())


@app.route("/api/search", methods=["GET", "OPTIONS"])
def search():
    if request.method == "OPTIONS":
        return Response(status=204)
    query = request.args.get("q", "").strip()
    if not query:
        return jsonify(results=[])
    if len(query) > 160 or any(ord(char) < 32 for char in query):
        return jsonify(error="Use a music search of 160 characters or fewer."), 400
    provider = search_provider()
    key, now = (provider, query.casefold()), time.monotonic()
    with lock:
        item = cache.get(key)
        if item and item[0] > now:
            cache.move_to_end(key)
            return jsonify(results=item[1], cached=True, provider=provider)
        address = request.remote_addr or "unknown"
        if os.getenv("RENDER") == "true":
            forwarded = request.headers.get("X-Forwarded-For", "").split(",")[0].strip()
            address = forwarded or address
        recent = limits.setdefault(address, deque())
        while recent and recent[0] <= now - 60:
            recent.popleft()
        if len(recent) >= 20:
            response = jsonify(error="Too many searches at once. Please try again shortly.")
            response.status_code = 429
            response.headers["Retry-After"] = "10"
            return response
        recent.append(now)
        limits.move_to_end(address)
        while len(limits) > 1000:
            limits.popitem(last=False)
    if not inflight.acquire(blocking=False):
        return jsonify(error="The search server is busy. Try again in a moment."), 503
    try:
        results = search_music(query)
        with lock:
            cache[key] = (time.monotonic() + 600, results)
            cache.move_to_end(key)
            while len(cache) > 128:
                cache.popitem(last=False)
        return jsonify(results=results, provider=provider)
    except Exception:
        app.logger.warning("YouTube search unavailable; no credentials or query logged")
        return jsonify(error="YouTube search is unavailable right now. Please try again later."), 502
    finally:
        inflight.release()


@app.get("/player")
def player():
    channel = request.args.get("channel", "")
    origin = public_origin(request.args.get("parentOrigin", "null"))
    if not re.fullmatch(r"[-\w]{8,80}", channel) or origin is None:
        return jsonify(error="Invalid player session."), 400
    html = (ROOT / "static" / "player.html").read_text(encoding="utf8")
    config = json.dumps({"channel": channel, "parentOrigin": origin}).replace("<", "\\u003c")
    return Response(html.replace("__PLAYER_CONFIG__", config), mimetype="text/html")


@app.get("/")
def index():
    file = ROOT / "static" / "music.html"
    if not file.exists():
        return jsonify(service=SERVICE, ready=True, message="OpenTune search service. Use /api/health or /api/search?q=artist+song.")
    html = file.read_text(encoding="utf8").replace("<head>", '<head><meta name="opentune-self-backend" content="true">', 1)
    return Response(html, mimetype="text/html")


@app.get("/OPENTUNE-LICENSE.txt")
def license_file():
    return send_from_directory(ROOT, "OPENTUNE-LICENSE.txt", mimetype="text/plain")


@app.errorhandler(404)
def missing(_error):
    return jsonify(error="Not found"), 404


@app.errorhandler(405)
def method_not_allowed(_error):
    return jsonify(error="This service is read-only"), 405


if __name__ == "__main__":
    app.run(host=os.getenv("HOST", "127.0.0.1"), port=int(os.getenv("PORT", "8768")), debug=False, threaded=True)

