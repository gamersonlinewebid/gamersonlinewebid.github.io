import { DurableObject } from "cloudflare:workers";

const MAX_NAME = 20;
const MAX_CHAT = 120;
const MAX_SPECTATORS = 100;
const CHAT_COOLDOWN_MS = 2000;
const NO_LINKS = /(?:https?:\/\/|www\.|\b(?:bit\.ly|tinyurl\.com|discord\.gg|wa\.me|t\.me)\b)/i;
const BLOCKED_WORDS = [
  "anjing", "babi", "bangsat", "brengsek", "kontol", "memek", "ngentot",
  "bajingan", "goblok", "tolol", "fuck", "shit", "bitch", "asshole"
];
const WIN_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function cleanName(value) {
  return String(value || "").replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, MAX_NAME);
}

function cleanChat(value) {
  return String(value || "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return json({ ok: true, service: "game-room" });
    if (url.pathname !== "/ws") return new Response("Not found", { status: 404 });
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("WebSocket upgrade required", { status: 426 });
    }
    const origin = request.headers.get("Origin");
    const allowedOrigins = new Set(["https://gamersonline.web.id", "https://www.gamersonline.web.id", "https://gamersonline-site.pages.dev", "https://game-room.imvtd7d59.workers.dev"]);
    if (!origin || !allowedOrigins.has(origin)) return new Response("Origin not allowed", { status: 403 });
    const room = (url.searchParams.get("room") || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24);
    const mode = url.searchParams.get("mode") === "watch" ? "watch" : "play";
    const name = cleanName(url.searchParams.get("name"));
    if (!room) return json({ error: "Kode room tidak valid." }, 400);
    if (!name) return json({ error: "Nama pemain harus 1-20 karakter." }, 400);
    // v2 prefix: ruang penyimpanan chat baru yang bersih (riwayat lama tidak terbawa).
    const id = env.GAME_ROOM.idFromName("v2:" + room);
    return env.GAME_ROOM.get(id).fetch(request);
  }
};

export class GameRoomDO extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
  }

  async readGame() {
    return await this.ctx.storage.get("game") || { board: Array(9).fill(null), turn: "X", over: false, winner: "" };
  }

  async fetch(request) {
    const params = new URL(request.url).searchParams;
    const name = cleanName(params.get("name"));
    const mode = params.get("mode") === "watch" ? "watch" : "play";
    if (!name) return new Response("Invalid name", { status: 400 });
    const sockets = this.ctx.getWebSockets("room");
    const attached = sockets.map((ws) => ({ ws, meta: ws.deserializeAttachment() || {} }));
    const players = attached.filter((x) => x.meta.mode === "play");
    const spectators = attached.filter((x) => x.meta.mode === "watch");
    if (mode === "play" && players.length >= 2) return new Response("Room sudah penuh untuk pemain. Coba Tonton.", { status: 409 });
    if (mode === "watch" && spectators.length >= MAX_SPECTATORS) return new Response("Room penonton penuh.", { status: 429 });

    const symbol = mode === "play" ? (players.some((x) => x.meta.symbol === "X") ? "O" : "X") : "";
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    const meta = { name, mode, symbol, lastChatAt: 0 };
    this.ctx.acceptWebSocket(server, ["room"]);
    server.serializeAttachment(meta);

    const state = await this.readGame();
    const history = await this.ctx.storage.get("chat") || [];
    history.forEach((entry) => this.send(server, { type: "chat", ...entry }));
    const currentPlayers = players.map((x) => ({ name: x.meta.name, symbol: x.meta.symbol })).concat(mode === "play" ? [{ name, symbol }] : []);
    const roomEvent = { type: "room", players: currentPlayers, spectators: spectators.length + (mode === "watch" ? 1 : 0) };
    this.send(server, { ...roomEvent, you: mode === "play" ? name : null, youSymbol: symbol });
    this.send(server, { type: "state", ...state });
    this.broadcast(roomEvent, server);
    this.broadcast({ type: "system", message: name + (mode === "watch" ? " bergabung sebagai penonton." : " bergabung sebagai pemain.") }, server);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    if (typeof message !== "string" || message.length > 2048) return;
    let event;
    try { event = JSON.parse(message); } catch { return; }
    const meta = ws.deserializeAttachment() || {};
    if (event?.type === "chat") return this.handleChat(ws, meta, event.text);
    if (event?.type === "move") return this.handleMove(ws, meta, event.index);
  }

  async handleChat(ws, meta, rawText) {
    const now = Date.now();
    if (now - (meta.lastChatAt || 0) < CHAT_COOLDOWN_MS) return;
    const text = cleanChat(rawText);
    if (!text || text.length > MAX_CHAT || NO_LINKS.test(text)) return;
    const normalized = text.toLocaleLowerCase("id");
    if (BLOCKED_WORDS.some((word) => normalized.split(/[^\p{L}\p{N}]+/u).includes(word))) return;
    meta.lastChatAt = now;
    ws.serializeAttachment(meta);
    const entry = { from: meta.name, text, ts: now };
    this.broadcast({ type: "chat", ...entry });
    const history = await this.ctx.storage.get("chat") || [];
    history.push(entry);
    await this.ctx.storage.put("chat", history.slice(-40));
  }

  async handleMove(ws, meta, index) {
    if (meta.mode !== "play" || !["X", "O"].includes(meta.symbol)) return;
    if (!Number.isInteger(index) || index < 0 || index > 8) return;
    const game = await this.readGame();
    if (game.over || game.turn !== meta.symbol || game.board[index] !== null) return;
    game.board[index] = meta.symbol;
    const line = WIN_LINES.find((row) => row.every((i) => game.board[i] === meta.symbol));
    if (line) {
      game.over = true;
      game.winner = meta.symbol;
    } else if (game.board.every((cell) => cell !== null)) {
      game.over = true;
      game.winner = "D";
    } else {
      game.turn = meta.symbol === "X" ? "O" : "X";
    }
    await this.ctx.storage.put("game", game);
    this.broadcast({ type: "state", ...game });
    if (game.over) this.broadcast({ type: "system", message: game.winner === "D" ? "Permainan seri." : meta.name + " menang!" });
  }

  async webSocketClose(ws) {
    const meta = ws.deserializeAttachment() || {};
    try { ws.close(); } catch {}
    const remaining = this.ctx.getWebSockets("room").filter((socket) => socket !== ws);
    if (!remaining.some((socket) => (socket.deserializeAttachment() || {}).mode === "play")) {
      await this.ctx.storage.put("game", { board: Array(9).fill(null), turn: "X", over: false, winner: "" });
    }
    const players = remaining.map((socket) => ({ meta: socket.deserializeAttachment() || {} })).filter((x) => x.meta.mode === "play").map((x) => ({ name: x.meta.name, symbol: x.meta.symbol }));
    const spectators = remaining.filter((socket) => (socket.deserializeAttachment() || {}).mode === "watch").length;
    this.broadcast({ type: "room", players, spectators, you: null });
    if (meta.name) this.broadcast({ type: "system", message: meta.name + " keluar dari room." });
  }

  async webSocketError(ws) {
    try { ws.close(1011, "connection error"); } catch {}
  }

  send(ws, data) {
    try { ws.send(JSON.stringify(data)); } catch {}
  }

  broadcast(data, except = null) {
    const serialized = JSON.stringify(data);
    for (const ws of this.ctx.getWebSockets("room")) {
      if (ws === except) continue;
      try { ws.send(serialized); } catch {}
    }
  }
}
