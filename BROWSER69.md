# Hub 69 / Full Intro After Loading

Browser animations now default to On. Automatic OS reduced-motion detection and the System option are removed; a manual Pause control remains. The Browser 66 navigation/relay core remains unchanged.

The original 8.46-second boot video is unchanged. The CDN hub downloads and prepares all apps first, then starts the intro and waits for the real ended event before showing the app grid. Calling finish early cannot cut it short. Device motion preferences do not skip playback. Actual browser autoplay denial shows a tap-to-play action and waits instead of skipping. Genuine codec errors or stalled media retain bounded recovery. The full HTML version starts its intro after DOM readiness and also waits for its completion.

Large payload decoding, decompression, integrity validation, upgrading and provider configuration run in a dedicated worker where available. A cooperative fallback handles browsers that disallow workers. Chunk requests have bounded stall handling, one retry for transient failures and no automatic retry for rate limits or integrity failures. Download progress is genuine; preparation uses an indeterminate state.

Existing app payloads, shared configuration, the original video and proxy relay are preserved. This does not guarantee access on school networks or remove provider/site limits. Source/license downloads and fresh short CDN entries remain available.

Browser includes a Galactic AI side panel using the hub's existing Study app and configuration, plus visible page-text preview, copy-link and text export. Ask about this page/search prepares a draft for review, never sends automatically or overwrites an existing draft. The original nine app HTML payloads remain byte-identical. AI credentials stay outside the separate-origin browsing engine. The companion only summarizes the text it actually receives; it does not claim to independently crawl a site.
