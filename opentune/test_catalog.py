import os
import unittest
from unittest.mock import MagicMock, patch

import requests
import catalog


class YouTubeSearchTests(unittest.TestCase):
    def setUp(self):
        self.environment = patch.dict(os.environ, {"YOUTUBE_API_KEY": "test-private-key"})
        self.environment.start()
        self.addCleanup(self.environment.stop)

    def session(self, payload):
        session = MagicMock()
        session.__enter__.return_value = session
        session.get.return_value.json.return_value = payload
        return session

    def test_official_search_normalizes_and_deduplicates_embeddable_music(self):
        session = self.session({"items": [
            {"id": {"videoId": "V9PVRfjEBTI"}, "snippet": {
                "title": "Song &amp; artist", "channelTitle": "Artist &#39;Official&#39;",
                "thumbnails": {"default": {"url": "https://example.com/small.jpg"},
                               "high": {"url": "https://example.com/large.jpg"}},
            }},
            {"id": {"videoId": "V9PVRfjEBTI"}, "snippet": {"title": "Duplicate"}},
            {"id": {"videoId": "invalid"}, "snippet": {}},
            {"id": {"channelId": "channel"}, "snippet": {}},
            {"id": {"videoId": "dQw4w9WgXcQ"}, "snippet": {}},
            None,
        ]})
        with patch.object(catalog, "SearchSession", return_value=session), patch.object(catalog, "YTMusic") as unofficial:
            results = catalog.search_music("artist song")
        unofficial.assert_not_called()
        self.assertEqual(results, [
            {"videoId": "V9PVRfjEBTI", "title": "Song & artist", "artist": "Artist 'Official'",
             "duration": "", "thumbnail": "https://example.com/large.jpg"},
            {"videoId": "dQw4w9WgXcQ", "title": "Unknown", "artist": "", "duration": "", "thumbnail": ""},
        ])
        args, kwargs = session.get.call_args
        self.assertEqual(args, (catalog.YOUTUBE_SEARCH_URL,))
        self.assertEqual(kwargs["headers"], {"X-Goog-Api-Key": "test-private-key"})
        self.assertNotIn("key", kwargs["params"])
        self.assertNotIn("test-private-key", str(kwargs["params"]))
        self.assertEqual(kwargs["params"]["q"], "artist song")
        self.assertEqual(kwargs["params"]["type"], "video")
        self.assertEqual(kwargs["params"]["videoCategoryId"], "10")
        self.assertEqual(kwargs["params"]["videoEmbeddable"], "true")
        self.assertEqual(kwargs["params"]["videoSyndicated"], "true")
        self.assertEqual(kwargs["params"]["safeSearch"], "moderate")

    def test_provider_tracks_server_configuration(self):
        self.assertEqual(catalog.search_provider(), "YouTube Data API")
        with patch.dict(os.environ, {"YOUTUBE_API_KEY": "  "}):
            self.assertEqual(catalog.search_provider(), "OpenTune / ytmusicapi")

    def test_no_key_uses_existing_open_tune_search(self):
        session = self.session({})
        with patch.dict(os.environ, {"YOUTUBE_API_KEY": ""}), patch.object(catalog, "SearchSession", return_value=session), patch.object(catalog, "YTMusic") as unofficial:
            unofficial.return_value.search.return_value = [{
                "videoId": "V9PVRfjEBTI", "title": "Song", "artists": [{"name": "Artist"}],
                "duration": "3:00", "thumbnails": [{"url": "https://example.com/cover.jpg"}],
            }]
            results = catalog.search_music("song")
        unofficial.return_value.search.assert_called_once_with("song", filter="songs", limit=25)
        session.get.assert_not_called()
        self.assertEqual(results[0]["artist"], "Artist")
        self.assertEqual(results[0]["duration"], "3:00")

    def test_upstream_http_error_is_sanitized_without_fallback(self):
        session = self.session({})
        session.get.return_value.raise_for_status.side_effect = requests.HTTPError(
            "403 key=test-private-key private provider response"
        )
        with patch.object(catalog, "SearchSession", return_value=session), patch.object(catalog, "YTMusic") as unofficial:
            with self.assertRaises(catalog.SearchUnavailable) as error:
                catalog.search_music("song")
        self.assertEqual(str(error.exception), "YouTube search is unavailable right now.")
        self.assertTrue(error.exception.__suppress_context__)
        unofficial.assert_not_called()

    def test_malformed_or_error_json_is_sanitized(self):
        for payload in (None, [], {"items": {}}, {"error": {"message": "test-private-key"}}):
            with self.subTest(payload=payload):
                session = self.session(payload)
                with patch.object(catalog, "SearchSession", return_value=session):
                    with self.assertRaises(catalog.SearchUnavailable) as error:
                        catalog.search_music("song")
                self.assertNotIn("test-private-key", str(error.exception))

    def test_request_timeout_is_bounded(self):
        with catalog.SearchSession() as session, patch.object(requests.Session, "request") as request:
            session.get(catalog.YOUTUBE_SEARCH_URL)
        self.assertEqual(request.call_args.kwargs["timeout"], (4, 10))


if __name__ == "__main__":
    unittest.main()
