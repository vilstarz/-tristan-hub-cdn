"""Search mapping adapted from OpenTune, MIT, copyright 2026 Harshit Ethic.

Upstream: harshitethic/OpenTune, e1c3d9ae9269662cc571b3a6a54b165cdb5569d5.
Only public music metadata is requested. Audio is never extracted or relayed.
"""
import html
import os
import re
import requests
from ytmusicapi import YTMusic

VIDEO_ID = re.compile(r"^[A-Za-z0-9_-]{11}$")
YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search"


class SearchUnavailable(RuntimeError):
    """A public-safe upstream error with no request or credential details."""


def search_provider():
    return "YouTube Data API" if os.getenv("YOUTUBE_API_KEY", "").strip() else "OpenTune / ytmusicapi"


class SearchSession(requests.Session):
    def request(self, method, url, **kwargs):
        kwargs["timeout"] = (4, 10)
        return super().request(method, url, **kwargs)


def search_music(query):
    api_key = os.getenv("YOUTUBE_API_KEY", "").strip()
    if api_key:
        return _search_youtube(query, api_key)
    return _search_open_tune(query)


def _search_youtube(query, api_key):
    try:
        with SearchSession() as session:
            response = session.get(
                YOUTUBE_SEARCH_URL,
                headers={"X-Goog-Api-Key": api_key},
                params={
                    "part": "snippet",
                    "q": query,
                    "type": "video",
                    "videoCategoryId": "10",
                    "videoEmbeddable": "true",
                    "videoSyndicated": "true",
                    "safeSearch": "moderate",
                    "maxResults": 25,
                    "fields": "items(id/videoId,snippet(title,channelTitle,thumbnails))",
                },
            )
            response.raise_for_status()
            payload = response.json()
        if not isinstance(payload, dict) or "error" in payload:
            raise ValueError("Invalid search response")
        rows = payload.get("items", [])
        if not isinstance(rows, list):
            raise ValueError("Invalid search results")
    except (requests.RequestException, ValueError):
        # Request exceptions can carry response bodies, URLs and credentials.
        # Nothing from the upstream error is exposed to the caller or logger.
        raise SearchUnavailable("YouTube search is unavailable right now.") from None

    results, seen = [], set()
    for row in rows:
        if not isinstance(row, dict):
            continue
        identity, snippet = row.get("id"), row.get("snippet")
        if not isinstance(identity, dict) or not isinstance(snippet, dict):
            continue
        video_id = identity.get("videoId")
        if not isinstance(video_id, str) or not VIDEO_ID.fullmatch(video_id) or video_id in seen:
            continue
        seen.add(video_id)
        thumbnails = snippet.get("thumbnails")
        thumbnail = ""
        if isinstance(thumbnails, dict):
            for size in ("high", "medium", "default"):
                item = thumbnails.get(size)
                if isinstance(item, dict) and isinstance(item.get("url"), str):
                    thumbnail = item["url"][:2048]
                    break
        results.append({
            "videoId": video_id,
            "title": html.unescape(str(snippet.get("title") or "Unknown"))[:180],
            "artist": html.unescape(str(snippet.get("channelTitle") or ""))[:180],
            "duration": "",
            "thumbnail": thumbnail,
        })
        if len(results) == 25:
            break
    return results


def _search_open_tune(query):
    with SearchSession() as session:
        ytm = YTMusic(requests_session=session)
        rows = ytm.search(query, filter="songs", limit=25)
    results = []
    seen = set()
    for row in rows:
        video_id = row.get("videoId")
        if not isinstance(video_id, str) or not VIDEO_ID.fullmatch(video_id) or video_id in seen:
            continue
        seen.add(video_id)
        artists = row.get("artists") or []
        thumbnails = row.get("thumbnails") or []
        results.append({
            "videoId": video_id,
            "title": str(row.get("title") or "Unknown")[:180],
            "artist": ", ".join(str(artist.get("name", "")) for artist in artists if isinstance(artist, dict))[:180],
            "duration": str(row.get("duration") or "")[:20],
            "thumbnail": str(thumbnails[-1].get("url", ""))[:2048] if thumbnails else "",
        })
    return results[:25]

