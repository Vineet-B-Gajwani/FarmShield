const API_BASE = "http://localhost:8011/api/chat";

const fetchOpts = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  ...(body ? { body: JSON.stringify(body) } : {}),
});

export const chatService = {
  sendMessage: async (data) => {
    const res = await fetch(API_BASE, fetchOpts("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to send message");
    return json;
  },
  getHistory: async () => {
    const res = await fetch(`${API_BASE}/history`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load chat history");
    return json.history;
  },
  clearHistory: async () => {
    const res = await fetch(`${API_BASE}/history`, fetchOpts("DELETE"));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to clear chat history");
    return json;
  },
};
