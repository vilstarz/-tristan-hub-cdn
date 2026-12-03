# Tristan Music / OpenTune Service

A read-only Python search service for Tristan Hub's OpenTune edition.
Adapted from [OpenTune](https://github.com/harshitethic/OpenTune) under its MIT
license. Search metadata comes from `ytmusicapi`. Audio is **not** downloaded,
extracted, proxied, or stored: playback uses YouTube's official visible player.

## Free Hosting

[Deploy the prepared Free service on Render](https://render.com/deploy?repo=https://github.com/vilstarz/-tristan-hub-cdn).

The repository root `render.yaml` creates one Free Python web service, with no
database or persistent disk. Review the Free plan before approving. Do not add
a payment method or upgrade if you want to avoid usage charges. If a card is
required, stop. Automatic redeploys are off; use Manual Deploy for later changes.

Render's Free service sleeps after 15 minutes of inactivity; resuming can take
about a minute. Monthly usage limits apply. Without a payment method, exhausted
bandwidth suspends Free services and exhausted build minutes disable new builds.
This is hobby hosting, not an unlimited always-on service.
[Read Render's current Free limits](https://render.com/docs/free).

After deployment, open the real HTTPS service URL. It serves the standalone
Music app, automatically connected to this backend. In the prepared v38 hub,
open Music's server settings and enter this origin. The setting is local to that
browser. A public backend URL must be verified before becoming the CDN default;
the existing v37 CDN runtime is not changed by this server preparation.

## Endpoints

- `GET /`: standalone Tristan Music app.
- `GET /api/health`: public service identity; no secrets.
- `GET /api/search?q=artist+song`: normalized song metadata.
- `GET /player?channel=...&parentOrigin=...`: visible official YouTube component.
- `GET /OPENTUNE-LICENSE.txt`: original MIT license.

Search has a 160-character query bound, a 10-minute in-memory cache, 20 uncached
searches/minute per address and two simultaneous upstream requests. These
protect the small Free service, not YouTube playback. Public GET endpoints allow
cross-origin access without cookies or authorization. There are no auth routes,
uploads, stream extraction endpoints, account database, API keys, or paid APIs.
Flask is behind Gunicorn in the Render deployment. HTTPS certificate verification
stays enabled using system trust roots through `truststore`.

## Local Development

Requires Python 3.10+:

```sh
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python server.py
```

On Windows use `.venv\Scripts\python.exe` instead. Default URL:
`http://127.0.0.1:8768`. Run `python -m unittest -v test_server` for backend tests.
Run the local server only on loopback; use the production command in the
Blueprint for hosting. No database or environment secrets are required.

## Availability

YouTube's network, embedding, autoplay, regional and age restrictions still apply.
The app shows actual player errors and a link to the recording on YouTube; it
does not bypass restrictions. The visible player must remain unobstructed, at
least 200 by 200 pixels, with normal YouTube controls and ads. It pauses when
the app is hidden. Song availability is not guaranteed. Search is an unofficial
YouTube Music metadata integration and may need updates if upstream changes.

Playlists and local files live in the browser, not this service, and do not sync
between devices. See `UPSTREAM.json` and `OPENTUNE-LICENSE.txt` for attribution.
