# Direct SVG Entry

`index.svg` is a real SVG document with a standard `foreignObject` containing
an HTML iframe. The iframe gets its own HTML `srcdoc`, so the existing CDN
runtime runs in an HTML document instead of calling `document.write()` on XML.
This entry does not redirect to Cloudflare or load the Cloudflare page. It
loads the existing pinned hub.js and verified JSON payloads from jsDelivr.
No service worker, proxy, response-header rewriting or obfuscated loader is used.

Run `node build.mjs` and publish only `index.svg` plus documentation. The
Cloudflare link is an optional manual backup, not a runtime dependency.
The regular CDN per-file and package limits are unchanged.

Provider keys are not in the public SVG or GitHub repository. An optional `c`
URL-fragment parameter supplies the same client configuration as the private
W3Schools loader. Fragment configuration stays in the browser, not the HTTP
request. It is NOT encryption: anyone with a configured link can read or use
its client credentials. Share it only intentionally. The generated private
fragment and configured-link files must not be committed to the public repo.
The bare link has no embedded provider keys; other apps still open normally.

v64 keeps the entry and complete app bundle on jsDelivr. Live announcements,
broadcasts and the Global Chat relay use the separate Tristan Hub Cloudflare
backend. That connection is not needed to open the hub or use offline tools.
Network restrictions and service quotas can still interrupt online features.

The entry supports camera, microphone, screen capture, clipboard and fullscreen
features where the browser supports them and the user grants permission. It
does not remove provider quotas or defeat network restrictions. Different
browsers may treat a top-level SVG differently. Physical-device testing is
separate from desktop-browser mobile emulation.

Like other apps on a shared CDN origin, this is not the same origin-isolation
boundary as your dedicated Cloudflare host. The Cloudflare link remains the
preferred option for private local profiles. Do not grant untrusted CDN pages
access to your data or accounts.
