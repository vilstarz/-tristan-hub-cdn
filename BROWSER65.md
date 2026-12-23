# Tristan Browser / Hub v65

Adds Tristan Browser as the first, full-width app card, using Tristan's supplied JPG unchanged. The previous nine app HTML payloads are byte-identical. The release reuses the pinned v64 CDN chunks and adds one integrity-checked Browser payload.

The chosen browser mode is a basic web app, not the Python project, a Chrome engine, VPN or proxy. HTTP(S) sites may be embedded when permitted by the site and browser. Google searches and known non-embeddable sites open in normal tabs. Other blocked frames retain an external-opening button. Frame headers, network rules and browser permissions are not removed.

Tabs, bookmarks, locally saved address history, light/dark/system themes, fullscreen, the existing quick exit and announcement receiver are included. History and back/forward cover addresses opened with the app controls; cross-origin page titles, internal site navigation and browsing data in external tabs cannot be inspected or controlled.

`build.mjs` generates the full v65 HTML/TXT plus the small public update. `check-browser.mjs` tests the browser; `check-package.mjs` restores the actual base CDN payload and checks all ten apps. Credentials remain outside public GitHub assets.
