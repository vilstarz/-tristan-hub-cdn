# Hub 71 / Host Screen Movie Rooms

Replaces the direct-video-link Movie Room with a host screen broadcast. The host explicitly chooses a screen, window or movie tab using the browser's native capture chooser. The selected screen and any audio supplied by that chooser are sent to admitted viewers through one-way PeerJS media calls. The app never requests camera or microphone access in Movie Rooms, and viewers answer without supplying a media stream. There are no movie URL inputs or file-link requirements.

The existing host-approved room channel carries screen-sharing state and per-viewer repair requests. Media is accepted only from the admitted host with the existing pair token and current capture ID. Late arrivals receive the current screen; reconnecting one viewer does not restart healthy viewers. The existing Side B adaptive media tuner is reused for movie capture, audio priority and per-viewer bandwidth adaptation. Sharing can be stopped, changed or ended using the native browser controls or the app, and leaving releases capture tracks.

Host preview is muted to avoid feedback. Viewers have local volume, tap-to-play recovery, fullscreen and reconnect controls. Screen/audio capture support depends on the browser, OS and chosen surface; some protected media refuses capture. This app does not remove capture or DRM restrictions. Phone layouts can receive broadcasts, but starting capture requires a browser that supports getDisplayMedia.

Only Side B changes. Browser 69, the full post-loading intro, the other eight original apps, provider configuration and the classic Side B export remain untouched. No plans were upgraded and no provider secrets are published in release files.
