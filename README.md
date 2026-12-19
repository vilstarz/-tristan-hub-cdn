# Tristan Hub CDN Package

This package builds the short W3Schools loader for the complete nine-app v64 hub, including the original game filenames and jsDelivr game-opening code. It does not open chatgpt.site, github.io or the separate hosted apps. Check `publication.json` for the last verified public release.

v64 adds locally calculated function graphs, KaTeX equations, a worker-based math lab, three user-uploaded launch clips, rotating anime-style effects and the uploaded hub boot movie. Horror footage is reserved for Horror-category games. Clips 2 and 3 retain their original audio. Browser autoplay permission may still require a tap.

Remote games are still fetched from the original jsDelivr URLs and opened in a new tab. A prepared HTML blob navigation preserves source base URLs and avoids parser-blocking `document.write` script stalls. Small fetch-wrapper games are resolved before opening; known broken optional portal scripts are removed. Publisher resources can still be unavailable.

Public broadcasts now have WebSocket delivery, periodic HTTP recovery and foreground wake-up. Global Chat uses the Tristan Hub public relay alongside existing peer connections. Text, reactions and supported media can arrive without WebRTC. Relay media is limited to 1.8 MB per file, up to 50 recent packets and eight attachments per room are retained for up to one hour, and relay readers do not have a reliable total online count. Larger files require a connected peer. Service allowances and network restrictions still apply. This separate Cloudflare backend is needed for live relay features, not for opening the CDN hub or its other apps. No plan upgrade is part of this release.

`build.mjs` creates `release/hub.js` and bounded JSON payloads. That JavaScript downloads and verifies the bundled HTML in the HTML runner. Study uses its existing direct Gemini/Puter code instead of calling a nonexistent W3Schools `/api` server. Original v35 and v36 files are not edited.

## Direct CDN Website

The root `index.svg` is a native SVG entry for opening the hub directly on
jsDelivr. It uses a standard foreignObject and an HTML srcdoc iframe, retaining
the existing verified hub.js and JSON payloads. It does not redirect to or load
the Cloudflare site; the visible backup link is optional and manual.

Open `https://cdn.jsdelivr.net/gh/vilstarz/-tristan-hub-cdn@main/index.svg`.
The bare entry contains no provider credentials. An optional configuration
fragment supplies the same client settings as the private W3Schools loader.
Configuration fragments are not sent in HTTP requests and are not in this
repository, but anyone holding a configured link can read its client settings.
Do not confuse this with encryption or server-side authentication.

All nine apps, mobile layout, game launching, fullscreen and invalid-link
handling have browser checks. Desktop Android/iPhone emulation does not imply
physical-phone or school-network testing. This is a shared CDN origin, not a
dedicated origin for private browser storage. See `SVG-ENTRY.md` for details.

## Version 63

Fixes sender-only announcements when viewers cannot maintain a live stream.
The previous sender confirmation was only a publishing acknowledgement, not
proof that another person received it. Announcements now retain relay cache
for a bounded HTTP JSON catch-up path, like the existing Live Broadcast feed.
Polling works when both WebSocket and SSE fail, baselines old cached messages,
deduplicates live/polled delivery, resumes after temporary outages, and respects
HTTP 429 backoff. SSE named open/keepalive events now calibrate device clocks.

Hidden open tabs keep a recent pending announcement for up to 90 seconds and
show it for four seconds on return. Old cached messages are not shown when a
new page first connects. The hub button now says Announce; the composer has
Reconnect and explains that all viewers need the updated code. A sender-only
popup is never presented as confirmed delivery to all viewers. Old pasted
versions cannot be remotely upgraded by this release. Closed tabs and external
websites are still out of scope. No new account or paid hosting is introduced.

## Version 62

The megaphone button on the hub and Broadcast app opens Tristan announcements.
The agreed HTML demo key unlocks text, up to three images, and a local preview.
Send publishes a full-screen four-second overlay to connected bundled apps
and game tabs, including fullscreen games and the game-launch transition.
It does not cover external websites or closed tabs. The HTML lock is bypassable,
not real server-side authorization. The public topic is not a secret channel.

Announcements use the existing ntfy service on a separate topic, native WebSocket
with fresh SSE fallback, and one subscription per browser origin where supported.
Duplicate, stale and cached-message replay are prevented. Images are resized,
metadata-stripped, uploaded only after Send and temporarily retained by the relay.
The overlay has dismiss and a four-second progress indicator; local mini-games
pause and resume. Relay outages and rate limits can still prevent delivery.
No delivery-to-every-viewer guarantee is made. All nine apps, previous connection
repairs, game filenames, launch video and uploaded music remain.

## Version 61

Side B recovers signaling/peer failures without discarding the room, preserves
identity and approved resume tokens, serializes media track changes and adapts
screen sharing with lower upload budgets and receiver latency targets where
supported. Global Chat keeps healthy channels alive, negotiates heartbeats,
continues backoff and restores after offline/foreground events. The Verdict
retries the same request ID once and preserves healthy channels and players.

Air Hockey, Meteor Volley, Lightcycle Duel and Reaction Duel are fully bundled
local two-player games inside Galactic Games, with real gameplay thumbnails.
They use bundled Phaser, not a new game service. The existing video/music
launch is unchanged. The five unrelated app payloads remain identical to v60.

Recovery tests use real local WebRTC with controlled signaling outages; a
separate private-room test reaches public PeerServer without mocking it.
Different physical networks, school Wi-Fi and guaranteed zero-lag video are
not claimed. No paid plan, new API key, proxy or replacement server is added.

## Version 60

Launch music now belongs to the active game tab and plays through a native
media element, without a parent/background AudioContext. The sound button
directly retries playback and recreates stalled/failed media. Playing status
reflects the actual song, not a running audio engine. Embedded MP3 playback
is primary; byte-identical uploaded excerpts on this CDN are the fallback
for browsers that reject embedded media. No third-party music player is used.

The 10-second video/flash sequence, random tracks, no narrator, same-tab game
handoff, original fetch URL and eight other app payloads are unchanged.
Native audio recovery is tested in Chrome and Windows WebKit, including the
live CDN files. Full intro/route tests use Chrome. A physical iPhone/speaker
test is still needed; browser policy and system audio routing are respected.

Only `release/` files, this README and four user-uploaded launch-audio excerpts
are public. Provider configuration stays in the existing private launcher.

## Version 59

Launch now lasts ten seconds: seven seconds of the embedded reference video
(0:20-0:27), then a single white-flash/fade arrival transition for three seconds.
The uploaded MP3 excerpts last ten seconds and play through the transition.
The spoken announcement and its audio payload are removed. Launch music still
uses no YouTube player, streaming service, API key or external audio request.

Each new launch defaults to sound on. Old saved mute settings no longer force
silence; muting one launch does not mute the next. A dedicated AudioContext
is resumed within the real launch click before popup preparation. Late resume
is observed rather than permanently muted after 250 ms. Browser-denied audio
still needs a tap, and no system/browser setting is changed. Contexts, music
sources and transition frames are cleaned up on handoff or cancellation.
Reduced motion skips the flash. The other eight apps are unchanged from v58.

## Version 58

Game launch is cut to 0:20-0:27. Four seven-second MP3 excerpts extracted from
the user's uploaded videos are embedded directly: Fishy on Me, London,
Janice STFU and Hotline Bling, with artists supplied by the user. A random
selection avoids the previous song, without a YouTube player, external music
request, or online music account. The earlier streaming prototype was not
published. These are uploaded excerpts, not complete third-party downloads.

Music is ducked under the announcement and controlled by the launch sound
icon/settings. Pause/resume follows the video offset. Music sources stop at
the seven-second cutoff and are disposed before the same-tab game handoff.
Other app payloads are unchanged from v57. See `launch-audio58-results.json`
and `game-launch58-results.json` in the seasonal package's QA directory for
actual decoded-audio/output, cleanup, mobile layout and navigation checks.
Autoplay permission is still determined by the browser.

## Version 57

Game launch embeds the user-selected 0:20-0:33 section of the uploaded
reference video, at normal speed. It shows the rift-to-island sequence in the
same new game tab, not an approximate 3D astronaut scene. The gameplay crop
fits without stretching and retains visible source credit. The original
upload is embedded; TikTok or a video hosting service is not contacted.

The existing prerecorded HeyGen announcement, default-on audio, mute control,
parallel original-filename game fetch, same-tab handoff/retry and cleanup
remain. Autoplay-denied video continues muted. Reduced-motion skips playback,
and media failure does not prevent a game from opening. All eight other app
payloads are unchanged from v56. See the source manifest and focused test in
`../tristan-hub-seasonal/assets/rift57-source.json` and
`../tristan-hub-seasonal/qa/game-launch57-results.json`.

## Version 56

Galactic Games opens each selected game in one new tab, with an original
Galactic Arrival banner, Three.js space pilot, infinity rifts, hyperspace
trails, artwork and an embedded prerecorded announcer. The game downloads in
parallel, then replaces the animation in that same tab. Includes same-tab
retry, cancellation, mute, launch settings, reduced motion, no-WebGL fallback
and GPU/audio cleanup. Remote filenames/CDN routes, included games, minigame
modes and fan-game credits remain. The 3.503-second HeyGen Voice clip is
embedded: no ElevenLabs key and no per-launch speech/AI API request. The
reference Fortnite clip is inspiration only; no footage, logo, game character
asset or soundtrack was copied. Three.js carries its embedded MIT license.
The AI intro and all eight non-games app payloads are unchanged from v55.

## Version 55

Galactic Games gains a console/storefront navigation rail, top search, featured
selector, portrait covers and responsive shelves. All original games, daily
picks, favorites, two-player filters and playtime tracking remain. It embeds
matched real artwork/icons for 1,036 entries (937 unique resized images).
Unmatched ports/ROM hacks have an honest missing-art tile, not a fake cover.
Artwork credits identify GN-Math, Seraph, UGS and Libretro sources; images
remain copyrighted by their respective creators. The full local manifest
records sources and validation results. No runtime artwork search is required.

The AI mission defaults to sound enabled in each fresh session, ignoring old
saved mute preferences. Browser autoplay limits still apply; optional unmute
never restarts the visuals. AI networking, chat voice, saves and workspace are
unchanged, as are the seven other apps.

## Version 54

The moon mission starts immediately. There is no sound-choice screen, and no
autoplay or decoder promise can stall the visual clock. Browser-permitted
sound is attempted automatically; optional unmute starts at the correct scene
offset. New countdown, warp rings, satellite flyby, landing target/telemetry,
terrain and astronaut keep the same ten-second length. No Skip button is
added. The other eight apps and AI network/voice/autosave/workspace modules
remain unchanged. Existing NASA media credits and rights notes still apply.

## Version 53

Galactic AI gains a complete ten-second moon mission with embedded lander art,
a NASA lunar image, descent, dust, footprints, a Galactic flag and animated
branding. It includes a genuine 8.85-second NASA Apollo 11 radio excerpt plus
local WebAudio effects and mute. No microphone or AI provider is used. If
autoplay is denied, Start with sound begins the full sequence after permission;
Watch silently also runs the full duration. There is no Skip button or Escape
shortcut. Browser/tab controls and Quick Exit remain available. Hidden playback
pauses both sound and visuals and releases resources on exit. The prior motion
skip repair is retained; v52 was prepared but not separately published.

Sources and rights notes are in the local intro53-assets.json, including the
NASA Historical Sounds page and NASA/JPL/USGS Moon-image credit. The custom
lander uses built-in imagegen; its saved prompt records provenance. No NASA
endorsement or commercial voice/publicity-rights clearance is claimed. The
other eight apps and AI request/voice/autosave modules remain unchanged.

## Version 52 (Prepared, Superseded)

Fixes the reproduced instant-skip bug: saved background motion OFF no longer
cancels the entire Galactic intro. System reduced motion keeps a visible still
intro with an explicit Play animation action. Replay can explicitly request
motion without changing background/system settings. A hidden-tab lifecycle
waits/pauses rather than spending the seven-second clock before the user sees
it. The intro displays v52 to distinguish older pinned copies. Other eight
apps and the AI request/voice/autosave modules remain unchanged.

## Version 51 (Previous)

Galactic AI replaces fake startup/loading steps with one seven-second branded
cinematic: starflight, a flying and assembling logo, animated Galactic lettering,
a personalized greeting and Tristan Bland credit. Hyperdrive adds a star burst.
Skip is immediate, and reduced motion bypasses the animation. This is an intro,
not a display of network or AI loading. It makes no provider requests and never
holds the page open waiting for browser storage. Existing profiles and drafts
are preserved. The eight other app payloads and AI request/voice/autosave modules
are unchanged from v50. Use the new v51 pinned loader to receive this change.

## Version 50 (Previous)

The hub adds Tristan Code Studio, a standalone vanilla HTML/CSS/JavaScript
runner with separate-file and single-HTML editing, opt-in live preview,
explicit Run/Stop, a console, import/export, local drafts and phone/desktop
framing. Source runs in a script-only iframe with restricted resources by
default. HTTPS resources can be permitted explicitly. Downloaded HTML has no
Studio restrictions; the preview is not a perfect malicious-code boundary.

Galactic AI adds a skippable startup, first-run local profile, interests,
personality, response preferences and a Tristan Bland welcome animation.
There is no new sign-in service. Profile preferences are included in provider
messages. Startup makes no AI requests, honors reduced motion, retains old
conversations and protects unfinished drafts. Existing recovery, voice,
autosave, titles, word reveal and v49 workspace modules are unchanged.

Galactic Games gains an original console-style dashboard with a game-art
spotlight, horizontal shelves, Continue Playing and the full catalog. Original
filename loading and included/community games remain. The other six existing
app payloads are retained. No Xbox affiliation or new provider is implied.
Use the new pinned v50 loader; older pinned releases do not self-update.

## Version 49 (Previous)

Galactic AI adds a code workspace with an editable single-file draft, copy,
download, HTML preview and desktop/phone framing. It is a side panel on large
screens and a full-width tool on phones. Previews start only on request and
are torn down when closed. Non-HTML source is not executed. The iframe uses a
script-only sandbox and a restrictive CSP; it cannot access the parent document
or storage. This is not a claim of perfect protection from malicious or slow
scripts, and external dependencies may not work inside the restricted preview.

Selected assistant text can be inserted into an editable quoted draft without
discarding existing typing or automatically sending it. Conversation branching
copies the chosen prefix into a separate saved thread, preserves the original
and its draft, inherits its title with a Branch suffix and provides a return
link. Temporary chats cannot be persisted through the branch action. Temporary
workspace contents remain visit-only even after changing back to a normal chat.

These three tools make no automatic AI requests. Existing AI-generated titles,
provider quotas, v48 recovery, progressive reveal, voice and the clock remain.
The other seven apps are byte-identical to v48. New controls stay in composer,
code-block and reply menus rather than adding toolbars to every conversation.
Browser tests cover actual UI actions, interactive previews, downloads, safe
quote rendering, saved branches, storage/privacy and responsive layouts.

## Version 48 (Previous)

Study now asks its AI provider for a concise conversation title after the first
substantive answer. Naming is enabled by default and runs separately from the
reply, with an eight-second budget and cancellation when the next question
starts. Manual names are retained. A local fallback is used only when naming
cannot complete; no local rule is claimed as an AI-generated title. This extra
request consumes provider allowance. The existing v47 browser database,
messages, images, drafts, temporary mode and chat management remain.

Direct chat recovery starts at most one second model after three seconds with
no answer text, while leaving the original request alive. The first model to
produce text wins. A blocked/denied backup cannot cancel a working original.
Nonresponsive attempts have bounded first-text deadlines and release Send.
Broken streams retain partial answers, Stop cancels both attempts, and a
network failure can use the existing standard Gemini JSON recovery once.
Authentication and quota errors are not retried in loops. Cancellation may
not prevent provider charges for a request already accepted by that provider.
No quota bypass or guarantee on restricted networks is claimed.

Legacy shared-Puter.js settings migrate once to the configured Direct API.
Unexpected setup failures display an error and release the composer. The
selected model is not permanently changed by an automatic fallback. Normal
word reveal, clock placement and the voice repair remain.

The title toolbar and floating Find row are gone from the conversation view.
Temporary chat, saved-chat actions, follow-ups and response timings are kept
in menus. User-message editing is a compact icon; mobile labels remain visible.
All seven other apps are byte-identical to v47. Controlled tests now click the
actual Send button through HTTP responses rather than only inserting messages.
Separate small live Gemini and Puter Direct checks returned answers and actual
generated titles on the local PC. School-network access was not verified.

## Version 47 (Previous)

Study autosaves each conversation from its first sent message and updates it
without duplicate manual saves. Concise topic titles skip generic greetings
and summarize the request instead of copying its first sentence. Local naming
is the default and makes no extra AI requests. An optional AI-title checkbox
uses one bounded background request per thread on the existing direct provider
connection, is cancelled when another normal request starts, and preserves the
local title on failure. It is off by default and can consume provider quota.

The sidebar groups chats by date, wraps long titles and supports pinning,
renaming, deletion and Markdown export. Saved-chat search covers message text.
Full visible threads, safe image attachments and independent per-chat drafts
reopen together; the existing provider context window is unchanged. Existing
manual saves migrate once while retaining their original legacy copies.
Concurrent edits from separate tabs save a copy instead of overwriting data.

Chats stay on this browser/origin, with IndexedDB, localStorage fallback and an
honestly labelled visit-only memory fallback. Write errors retain the previous
saved copy and report Not saved. Export before closing when storage fails.
Temporary conversations do not enter saved threads, legacy memory or drafts;
messages still reach the selected provider when sent. Clearing browser data,
private mode or changing runner origins can lose local chats. Saving at page
exit is best effort, not guaranteed after abrupt termination. No shared online
account system or unlimited browser storage is claimed.

Normal provider routing, word reveal and the v46 voice behavior are unchanged.
The other seven apps are byte-identical to v46. Controlled browser tests cover
autosave, meaningful titles, long threads, images, drafts, migration, partial
replies, concurrent tabs, temporary mode and storage errors. No paid/live AI
request is used; optional naming is checked with a fixture. Use the new pinned
v47 loader to receive these changes.

## Version 46 (Previous)

Repairs Study speech input without changing normal chat or the other seven
apps. Gemini Live uses HIGH start-of-speech sensitivity again, a shorter
speech-start padding, automatic microphone gain and the existing 16-kHz PCM
stream. NO_INTERRUPTION remains: noise activity cannot discard reply audio.

Browser speech-to-text and Dictate now share one recognition lifecycle.
Partial transcripts are retained and committed when the service ends or the
text settles. Silence retries twice instead of immediately closing voice
chat. Permission, network, device and language errors are distinct and are
not mislabeled as silence. Aborted recognizers detach callbacks and timers,
preventing stale events from canceling the next turn. Dictate preserves the
existing typed draft. No audio clips are recorded or saved.

Voice mode is visible outside advanced settings. A local Test microphone
button and input-level meter separate missing input from missing recognized
words. Live mode has an optional input-device selector; browser transcription
uses the browser/system default microphone. Expired selected-device IDs fall
back to the default. All test/capture resources close on stop, dialog close,
hidden tabs and page exit. Blocked editor permissions are detected in both
modes; this cannot bypass browser or network restrictions.

The regression suite exercises actual Chrome synthetic microphone capture
through the AudioWorklet, nonzero 16-kHz PCM packets and a controlled Live
socket, plus controlled SpeechRecognition events, silence, interim-only
results, duplicate/stale callbacks, denied permission and editor policy.
No physical microphone, real browser speech backend or paid AI request was
used. These limits are explicit in qa/voice46-results.json. The short loader
is commit-pinned: use the new v46 loader to receive the repair.

## Version 45 (Previous)

Galactic Games adds two playable, clearly credited community games from GitHub:
Ouro by CatanCats, displayed as Snake.io (fan-made), and Crash Test Hero by
NewKrok, an explicitly different Turbo-Dismount-style crash game. Neither is
represented as the official Kooapps or Secret Exit game. Both launch from game
cards into new blank tabs, with favorites, recent games, Quick Exit, actual
gameplay thumbnails and play-time tracking that starts only after readiness.
The original games, two-player category and jsDelivr fetch/open path remain.

Ouro's unmodified offline HTML is embedded. Its AGPL-3.0 license and complete
corresponding source ZIP are available in Source & credits. An optional Google
font may fail without preventing gameplay. Crash Test Hero's MIT-licensed
modules load from NewKrok/nape-js commit
76ab342568c24fbd37f12086775ed4bb2025337d, with the published nape-js 3.43.0
engine. No physics engine was reimplemented. Its separate launcher and touch
buttons are provided by the hub. Source links and the complete license are
included. Internet access to those CDNs is required for this game.

The Igu2012 Turbo Dismount WebGL port was tested but not shipped: its engine
initialized, then stalled on a visibly broken scene. A ready engine was not
treated as verified playable content. Original Turbo Dismount installation
links remain separate. This release does not claim to include that original.

Live Voice now uses low-sensitivity speech activity detection and
NO_INTERRUPTION, so background audio activity cannot discard queued reply
speech. Noise-only transcript annotations do not create AI requests. The
manual end control still stops playback and closes the microphone/socket.
Actual words still pass through the normal voice pipeline. This intentionally
disables automatic barge-in; it is not a promise of perfect speech detection.
Normal text requests, model routing and progressive reveal are unchanged.
Tests used mocked audio/socket/transcript events, not real microphone hardware
or billed AI requests.

Music retains YouTube as the default and adds an optional official Spotify
track/album/playlist embed with saved links, deletion, search links and clean
player teardown. Mainstream song metadata was checked in an actual Spotify
embed. Full-song playback was not verified: previews, account requirements,
region, browser permissions and service availability still apply. No Spotify
API key, new subscription, Audius default, hidden YouTube player, audio ripping
or proxy is introduced. YouTube owner embedding restrictions cannot be fixed
by this page. The visible YouTube player and local audio remain available.

Side A, Side B, Verdict, Global Chat and Broadcast are byte-identical to v44.
No Pocket Arcade app tile is restored. No plan was upgraded. Public CDN files
contain no Gemini, Puter or YouTube credentials; the user's configured local
launcher supplies the existing shared demo configuration.

## Version 44 (Previous)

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
