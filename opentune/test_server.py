import os
import unittest
from unittest.mock import patch
import server


class OpenTuneTests(unittest.TestCase):
    def setUp(self):
        self.client = server.app.test_client()
        server.cache.clear()
        server.limits.clear()

    def test_health_has_no_accounts_or_audio_proxy(self):
        response = self.client.get('/api/health')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json['service'], 'tristan-opentune-v1')
        self.assertFalse(response.json['accounts'])
        self.assertFalse(response.json['audioProxy'])
        self.assertEqual(response.headers['Access-Control-Allow-Origin'], '*')

    def test_search_reuses_successful_public_metadata(self):
        with patch.object(server, 'search_music', return_value=[{'videoId': 'V9PVRfjEBTI', 'title': 'BIRDS OF A FEATHER', 'artist': 'Billie Eilish'}]) as lookup:
            first = self.client.get('/api/search?q=Billie+Eilish')
            second = self.client.get('/api/search?q=billie+eilish')
        self.assertEqual(first.status_code, 200)
        self.assertEqual(first.json['results'][0]['artist'], 'Billie Eilish')
        self.assertTrue(second.json['cached'])
        self.assertEqual(lookup.call_count, 1)

    def test_provider_configuration_partitions_cache_without_exposing_key(self):
        with patch.object(server, 'search_music', return_value=[]) as lookup:
            with patch.dict(os.environ, {'YOUTUBE_API_KEY': ''}):
                self.client.get('/api/search?q=song')
            with patch.dict(os.environ, {'YOUTUBE_API_KEY': 'private-test-key'}):
                health = self.client.get('/api/health')
                first = self.client.get('/api/search?q=song')
                cached = self.client.get('/api/search?q=song')
                pages = [self.client.get('/'), self.client.get('/player?channel=test-channel')]
        self.assertEqual(lookup.call_count, 2)
        self.assertEqual(health.json['searchProvider'], 'YouTube Data API')
        self.assertEqual(first.json['provider'], 'YouTube Data API')
        self.assertTrue(cached.json['cached'])
        self.assertEqual(cached.json['provider'], 'YouTube Data API')
        for response in [health, first, cached, *pages]:
            self.assertNotIn('private-test-key', response.text)

    def test_empty_and_invalid_query(self):
        self.assertEqual(self.client.get('/api/search').json, {'results': []})
        self.assertEqual(self.client.get('/api/search', query_string={'q': 'a' * 161}).status_code, 400)
        self.assertEqual(self.client.get('/api/search', query_string={'q': 'a\x00b'}).status_code, 400)

    def test_upstream_failure_does_not_expose_exceptions(self):
        with patch.object(server, 'search_music', side_effect=RuntimeError('private diagnostic')):
            response = self.client.get('/api/search?q=artist')
        self.assertEqual(response.status_code, 502)
        self.assertNotIn('private diagnostic', response.text)

    def test_readonly_and_no_extraction_endpoint(self):
        self.assertEqual(self.client.post('/api/search').status_code, 405)
        self.assertEqual(self.client.get('/api/auth/me').status_code, 404)
        self.assertEqual(self.client.get('/api/stream?url=http://127.0.0.1').status_code, 404)

    def test_player_validates_identity_and_escapes_config(self):
        self.assertEqual(self.client.get('/player?channel=x').status_code, 400)
        self.assertEqual(self.client.get('/player?channel=valid-channel&parentOrigin=javascript:alert(1)').status_code, 400)
        response = self.client.get('/player', query_string={'channel': 'valid-channel', 'parentOrigin': 'https://www.w3schools.com'})
        self.assertEqual(response.status_code, 200)
        self.assertIn('https://www.youtube.com/iframe_api', response.text)
        self.assertIn('event.source!==parent', response.text)
        self.assertEqual(response.headers['Referrer-Policy'], 'strict-origin-when-cross-origin')

    def test_rate_and_capacity_have_bounded_errors(self):
        with patch.object(server, 'search_music', return_value=[]):
            for i in range(20):
                self.assertEqual(self.client.get('/api/search?q=q'+str(i)).status_code, 200)
            self.assertEqual(self.client.get('/api/search?q=another').status_code, 429)
        self.assertEqual(self.client.options('/api/search').status_code, 204)


if __name__ == '__main__':
    unittest.main()
