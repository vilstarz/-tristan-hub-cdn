# Hub 66 / In-App Tristan Browser

Replaces only Tristan Browser, keeping the other nine app HTML payloads byte-for-byte unchanged. The browser uses the Scramjet/Epoxy engine on a separate Fastly CDN origin. It connects to the community Anura Wisp relay and does not receive the hub's AI credentials.

Website navigation and website popups stay in the browser. Google, DuckDuckGo and Brave are selectable. Websites may still fail, rate-limit or require human verification; school-network access is not guaranteed. There is no challenge-solving, certificate-validation change or relay rotation.

`build.mjs <gateway commit>` generates the incremental update and full HTML/TXT. `check-package.mjs` verifies the hub and the unchanged apps; the separate `tristan-browser66/check.mjs` checks actual proxied browsing. Source and license are available from the browser's Settings.

The previous v64 chunks remain pinned and unchanged. Browser, hub and entry are independently pinned releases. The visible hub URL remains a short `cdn.jsdelivr.net` SVG URL.
