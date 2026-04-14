export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050"
).replace(/\/$/, "");

// Derive WebSocket URL from API_BASE_URL
// If API_BASE_URL is https://backend.com, WS_URL becomes wss://backend.com/chat/ws
export const WS_URL = API_BASE_URL.replace(/^http/, "ws") + "/chat/ws";


