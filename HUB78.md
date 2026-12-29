# Tristan Hub v78

Use Calendar for automatic holiday themes or Gothic for the illustrated night edition. Includes UnifrakturMaguntia under the SIL Open Font License (embedded in the stylesheet).

Squads now loads its complete interface from the CDN bundle rather than navigating to a workers.dev website. The shared database and real account system are retained. The browser uses signed bearer authentication to the existing service in background requests.

The authenticated UI runs in a sandboxed opaque-origin iframe without allow-same-origin. Account credentials, recovery codes, private messages and session tokens are not passed to the hub or games. Tokens live only in that iframe memory; closing or reloading requires sign-in again, but accounts and messages remain online. No ambient native cookies are accepted by the CDN API. Native cookie sign-in remains supported separately.

Room invites cross only a filtered public bridge. Other eleven app payloads and the original intro are byte-identical to v77. No provider keys or server secrets are added to this public addon. Background network availability is still required, and must be verified on the affected device. The connection report demonstrated health and signaling access, not sign-in.
