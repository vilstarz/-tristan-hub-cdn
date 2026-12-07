# Tristan Hub CDN Package

This package builds the short W3Schools loader for the complete eight-app v44 hub, including the original game filenames and jsDelivr game-opening code. It does not open chatgpt.site, github.io or the separate hosted apps. Check `publication.json` for the last verified public release.

`build.mjs` creates `release/hub.js` and bounded JSON payloads. That JavaScript downloads and verifies the bundled HTML in the HTML runner. Study uses its existing direct Gemini/Puter code instead of calling a nonexistent W3Schools `/api` server. Original v35 and v36 files are not edited.

## Version 44

Galactic Games now has an official Snake.io entry that opens https://snake.io/
in a separate tab. It is Kooapps' actual online site, not Snake Arena renamed,
not a copied GitHub mirror and not an offline game bundle. The card explicitly
labels its online destination and uses the publisher's official application
artwork. Search, favorites and recent entries work. Active playtime is not
invented for this cross-origin game, and no frame restriction is removed. Hub
utilities remain in the hub tab; no code is injected into the official site.

Turbo Dismount is not bundled as a working original browser game. Matching
searches show clearly labeled installation links for the actual Secret Exit
release on Steam and Google Play, not a Play button or a renamed substitute.
The legacy Y8 listing required Unity Web Player in the actual browser check;
the checked GitHub browser project identified itself as a fan-made clone.

The existing game filenames, seven included HTML loaders, four custom mini
games and original jsDelivr fetch/open system remain. The other seven apps
are byte-for-byte unchanged from v43. This is a partial fulfillment of the
request for both original games, not a claim that Turbo Dismount's original
code was found or that the external Snake.io game works offline.

## Version 43 (Previous)

YouTube is restored as Music's default catalog and playback source, as requested.
An official, visible 200-by-200 player stays beside the library on desktop and
under the search bar on phones. It remains visible while scrolling and is not
covered by seasonal particles. No player loads or autoplays before selection.
Background tabs pause YouTube playback; closing the player stops it. No audio
extraction, hidden iframe, proxy or bypass of embedding restrictions is used.

The existing shared key is supplied automatically through the configured
launcher. Saved YouTube likes and playlists become playable again. Known
nonembeddable results stay official links instead of entering the queue. Player
errors offer another-recording search and an official link, without retry loops
or an automatic Audius switch. Native local audio imports, seeking, queue,
shuffle, repeat, sleep and playlist controls remain. Provider availability,
quotas, ads, browser autoplay rules and recording restrictions still apply.

The other seven apps, including Study's request and reveal code, are unchanged.
See qa/youtube43-results.json for controlled-player checks and separately
recorded actual YouTube search/playback evidence.

## Version 42 (Previous)

Music is audio-only. Available, ungated Audius streams and imported local files
play through the native audio element. No YouTube player, hidden video or audio
extraction is used. The shared YouTube key now supplies official-link catalog
metadata only. Saved YouTube likes and playlists remain links, but they are
removed from the playable queue. Native seeking, playlists, shuffle, repeat,
sleep timer, local IndexedDB files and lock-screen controls remain available.
The catalog does not include every recording; official-link results do not
promise an in-app stream. A live Audius stream played in the browser test.

Study has a compact composer, a response-style menu, collapsible desktop
navigation, a phone drawer and readable, uncut assistant replies with icon
actions. The original Gemini request function, progressive word reveal, stop
behavior and clock font were compared against v41 and remain unchanged. No
live AI request was used in testing. Provider quotas and network limits remain.

Galactic Games and the other six apps are retained. Research did not verify
authorized original browser source for Snake.io or Turbo Dismount; no fan-made
clone is newly bundled or presented as either original game.

## Version 41 (Previous)

Pocket Arcade is no longer a hub app. Its four original mini games are normal
cards inside Galactic Games, with the existing favorites, recent games, search,
two-player category and play-time tracking. Seven additional original-game HTML
loaders are included in Galactic Games rather than downloaded at launch. Their
original filenames remain unchanged; required assets still load from their
original CDNs. Basket Random and Boxing Random use public GameDistribution
players advertised by their publisher. Other games retain the existing
jsDelivr fetch path. No imitation is labeled as the official Snake.io or Turbo
Dismount, and no framing restriction is bypassed.

Announcements now use ntfy's public HTTPS relay instead of a sleeping visitor's
browser. SSE falls back to bounded HTTP polling, with timeouts, retry backoff,
acknowledged posting and honest offline states. The announcement connection
does not use PeerJS or delay other apps. Public nicknames are unverified; posts
may be cached by the service and should never contain private information.
The external service's own availability, rate limits and network reachability
still apply. Global Chat now generates guest IDs locally, as Side B does, instead
of depending on an extra HTTP ID-allocation request. The existing shared music
connection and AI configurations are retained.

## Version 40 (Previous)

Two apps join the collection: Broadcast and Pocket Arcade. Broadcast accepts a
nickname and short public message, shown in the front-page live ticker. It uses
the same PeerJS approach as Side B, with recent text posts held by connected
visitors. It is not a permanent server, an authenticated account system or a
guarantee of delivery through blocked networks. Public nicknames are unverified.

Quick exit appears across all apps, modal dialogs and the bundled offline games.
It navigates to IXL or i-Ready, with a destination selector. Downloaded game tabs
receive a compact control without changing their document layout. Exit does not
erase browser history or bypass network rules.

Game Maker mode asks the existing AI provider for a complete HTML game. HTML
replies offer copy, download and an isolated, sandboxed preview. The AI's voice
screen is redesigned, while existing microphone consent and provider behavior
remain. The app credits Tristan Bland without misrepresenting who developed the
underlying model. No real AI requests are made by the release test suite.

Global Chat handles already-open connections and signaling reconnection without
discarding its roster. Recent text messages are sent to new visitors. Verdict
v5 splits large snapshots into bounded frames and reconnects guest signaling;
both host and guest must use this version. Neither change supplies a TURN relay
or guarantees operation on networks that block WebRTC.

Pocket Arcade embeds Phaser 3.90 under its MIT license. Snake Arena runs with
offline bots; Twin Snakes and Paddle Duel are local two-player games; Crash Lab
uses Matter physics. These are original mini games, not the official Snake.io
or Turbo Dismount. The latter is linked to its official store page, not copied
or falsely advertised as bundled. The Games hub has local-game search and a
two-player category, preserving every original filename and CDN fetch path.

Music supports direct YouTube links through metadata lookup, avoiding a search
request for known video IDs. Existing playlists, local files and settings remain.
The full downloadable hub and its configured short launcher now supply the
owner's shared YouTube connection automatically, including in a fresh browser.
No visitor key entry is needed. A personal browser key can override the shared
default; "Use shared connection" removes that override. Everyone using the
shared key consumes the same YouTube project allowance. Keys in shared HTML are
readable, not hidden. Public CDN assets still contain no provider credentials;
the configured launcher restores them locally after integrity verification.
YouTube quotas and embedding restrictions still apply.

## Version 39

Tristan Music searches public music-video metadata directly through the official
YouTube Data API and plays recordings with YouTube's visible IFrame Player API.
The OpenTune Python service is not required by this edition. Search requests
filter for embeddable music videos and verify video status; regional, age,
network and playback restrictions can still prevent individual videos playing.
Normal YouTube controls and ads remain visible, and playback pauses when the
app is hidden. The player is never covered by the seasonal particle canvas.

The unconfigured public launcher can still use a personal YouTube key through
Music's settings. It is stored locally, can be removed, and is never included in
the public CDN files. This is not secret storage from other scripts on the same
origin: apply appropriate API and website restrictions in Google Cloud. Keys
are sent only to Google's API in the request header, not in URLs. Repeat search
results are cached for 30 minutes to reduce quota use. Google API allowances
still apply, and quota errors do not cause automatic retry loops.

Likes, playlists, the queue, daily discovery, local audio imports, theme settings
and the other six apps are retained. There is no shared online music account or
promise of every song. v37 and v38 artifacts are preserved. v38's optional
OpenTune Free-hosting source remains separate and does not replace this edition.

## Version 37

Tristan Music is the seventh bundled app. It streams available, ungated Audius tracks using the public API; supports search, genre shortcuts, daily discovery, likes, playlists, a reorderable queue, shuffle, repeat, seeking, volume, a sleep timer and supported lock-screen controls. Local audio files are stored in browser IndexedDB and can play without an internet connection.

The separate song finder uses public iTunes catalog metadata and official listening links only. It does not use Apple preview audio or artwork as an entertainment stream. Catalog links are labeled and are not inserted into the audio queue. No app can guarantee a free stream of every song; provider catalog, licensing, regional availability and network access still apply. Music is not copied to the GitHub repository, and the app requires no extra API key or subscription.

The v36 Global Chat protocol namespace remains unchanged, so v36 and v37 guests can share the same live rooms.

## Version 36

Global Chat now connects in read-only mode before a nickname is chosen. Its online list counts named participants, not anonymous viewers, and reports unavailable connections honestly. Choosing a nickname promotes that same connection; the host rejects unnamed message, typing and reaction packets. Version 36 rooms use a new protocol namespace and do not connect to v35 rooms, so everyone should use the new loader together.

Messages support quoted replies, copy actions and search of messages already received in this browser. The original 1,000 online GIFs and eight offline GIFs remain. A separate 38-item collection uses verified animated Tenor uploads dated in 2026, with original-upload credits. Upload year is not a claim that the underlying meme originated in 2026 or has a particular popularity ranking.

Study adds conversation search, edit-and-resend drafts, code-copy buttons, and reviewable prompts for practice quizzes, worked examples and accuracy checks. Existing provider selection, conversation memory, streaming, word reveal and request timeouts are preserved. Follow-up drafts are not sent until the user sends them. An accuracy prompt does not perform web verification automatically.

## Publishing Status

Publication is recorded in `publication.json` only after the exact pushed files are verified on the CDN. GitHub Pages is not required. No fake CDN URL or placeholder launcher is provided.

The public release contains no provider credentials. A configured launcher supplies the existing AI credentials and shared YouTube key through script data attributes. The runtime adds them to Study and Music only in the visitor's browser; they are not sent to the CDN in the URL or fetch request. Anyone who receives the configured launcher can still read and use those credentials. They are not hidden or encrypted. Never upload that launcher to a public repository. CDN caches can retain published files after upstream deletion.

After publishing only the manifest's `releaseFiles`, use the full commit-pinned jsDelivr runtime URL with `make-launcher.mjs`. It verifies every actual CDN file before writing public and private configured HTML/TXT launchers. Subresource integrity pins the runtime; SHA-256 verifies each payload and the restored template. No live AI request is made by the test suite or publication verifier.

Network access is still required. Reachability of existing game URLs does not guarantee every CDN path, AI provider, media endpoint or WebRTC connection is allowed. This package does not bypass provider quotas or school network controls.
