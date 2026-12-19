# Tristan Hub Relay

Small, public demo relay for the CDN hub. This is a separate Worker and SQLite-backed Durable Object class; it does not replace Study, Maps or the static hub entry. It stores only seven fixed topics. No API keys are required by clients. The announcement HTML lock is deliberately a bypassable demo, not secure owner authentication.

WebSocket subscribers receive committed messages; JSON polling recovers missed messages. At most 50 recent packets and eight uploaded attachments per topic are retained, for up to one hour. Files are limited to 1.8 MB. Posting is limited to 12 requests per minute per IP per topic and 120 per hour per topic. These safety limits are separate from AI provider quotas and Cloudflare quotas. Read receipts and an exact global online count are not claimed.

Use the existing Workers Free plan with SQLite storage. Do not upgrade a plan to deploy this. Free platform limits can stop service; hosting is not unlimited and network administrators can block the hostname.
