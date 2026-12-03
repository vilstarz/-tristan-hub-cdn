"""Search mapping adapted from OpenTune, MIT, copyright 2026 Harshit Ethic.

Upstream: harshitethic/OpenTune, e1c3d9ae9269662cc571b3a6a54b165cdb5569d5.
Only public music metadata is requested. Audio is never extracted or relayed.
"""
import re
import requests
from ytmusicapi import YTMusic

VIDEO_ID = re.compile(r"^[A-Za-z0-9_-]{11}$")


class SearchSession(requests.Session):
    def request(self, method, url, **kwargs):
        kwargs["timeout"] = (4, 10)
        return super().request(method, url, **kwargs)


def search_music(query):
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

