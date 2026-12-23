# Hub 67 / Gothic Tristan Browser

Updates only Tristan Browser's interface: black glass, silver and crimson palette, moving crosshair texture, scanning line, logo reveal and sheen, smooth controls, a clock and a direct Google/DuckDuckGo/Brave selector. Optional motion honors reduced-motion settings and stops on hidden start pages. No artificial startup delay is added.

The Browser 66 transport/navigation core remains byte-identical. Scramjet 2.1.0 / Epoxy 3.0.2 still use the community Anura relay; the engine, relay limits, TLS verification, and provider configuration are not changed. This is not a clone of Opium or Cherri, nor a guarantee of access on a school network. Google and Brave can require human verification.

The browser runs on its own Fastly CDN origin and never receives the hub's AI keys. The other nine apps' HTML payloads remain byte-identical to the pinned v64 base. The original logo and source/license download are retained.

Build and testing follow the additive v66 release process. `tristan-browser67/check.mjs` verifies actual changing canvas pixels, motion pause, reduced motion, desktop/mobile layout, immediate input, and real in-app browsing. The visible hub URL remains short and on `cdn.jsdelivr.net`.
