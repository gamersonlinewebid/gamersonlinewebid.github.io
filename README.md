# Game room Worker

This Cloudflare Worker provides WebSocket rooms for the Tic Tac Toe game.

## Deployment

- Workers Builds repository root: `cf-worker`
- Deploy command: `npx wrangler deploy`
- Wrangler config: `wrangler.jsonc`
- Durable Object binding: `GAME_ROOM` → `GameRoomDO` (SQLite-backed migration `v1`)
- The custom route must target `gamersonline.web.id/ws*` only; do not route all site traffic through this Worker.

## Endpoints and behavior

- `GET /health` returns a small readiness JSON response on the Worker hostname.
- `GET /ws?room=<room>&name=<name>&mode=play|watch` requires a WebSocket upgrade.
- Only the site's HTTPS origins are accepted; room names and player names are constrained, chat messages are length-limited, link-filtered, rate-limited, and checked against a basic profanity list.
- A room supports two players and up to 100 spectators. The Durable Object validates Tic Tac Toe moves and broadcasts game state and room chat.

The chat filter is a basic abuse deterrent, not comprehensive human moderation. Report and block controls are not provided by this initial version; do not send personal or sensitive information in chat.
