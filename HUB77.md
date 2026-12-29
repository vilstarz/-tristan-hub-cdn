# Tristan Hub v77

Adds Squads: real accounts, profiles, friend requests, private direct messages, groups, room invitations, plans, presence, appear offline, blocking and reporting. Account sessions live only on the separate Squads HTTPS origin in HttpOnly cookies. No passwords or auth tokens are shared with games, stored in the hub, or embedded in this CDN release. Native account service required. The existing eleven apps and original intro are byte-identical to v76. Party Room and Side B accept public room-code handoffs from Squads only; Side B camera/microphone still require the normal join flow.

Recovery uses a private single-use code. Email delivery and email verification are not configured. Messages are server-stored, not end-to-end encrypted. The private owner setup key is not part of this release. Connectivity still depends on the network allowing the account-service domain. No paid plan upgrade was performed.
