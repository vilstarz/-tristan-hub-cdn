# Hub 68 / Motion and Startup Recovery

Reproduced two v67 failures under reduced motion: Browser Resume never enabled motion, and the intro displayed its baked-in 32% poster indefinitely while waiting for app loading. Browser now offers System/On/Off with explicit override, canvas resize recovery and restoration handling. It still uses the unchanged Browser 66 navigation/relay core.

The boot video file is unchanged. Autoplay attributes are set consistently, and blocked/error/stalled/reduced-motion playback shows a real download status and an optional Play intro button rather than the 32% poster. The intro cannot hold the hub indefinitely. Completed playback also hands off to real loading status if downloads are not done.

Large payload decoding, decompression, integrity validation, upgrading and provider configuration run in a dedicated worker where available. A cooperative fallback handles browsers that disallow workers. Chunk requests have bounded stall handling, one retry for transient failures and no automatic retry for rate limits or integrity failures. Download progress is genuine; preparation uses an indeterminate state.

Existing app payloads, shared configuration, the original video and proxy relay are preserved. This does not guarantee access on school networks or remove provider/site limits. Source/license downloads and fresh short CDN entries remain available.

Browser includes a Galactic AI side panel using the hub's existing Study app and configuration, plus visible page-text preview, copy-link and text export. Ask about this page/search prepares a draft for review, never sends automatically or overwrites an existing draft. The original nine app HTML payloads remain byte-identical. AI credentials stay outside the separate-origin browsing engine. The companion only summarizes the text it actually receives; it does not claim to independently crawl a site.
