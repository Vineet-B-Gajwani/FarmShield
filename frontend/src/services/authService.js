const API_BASE = "http://localhost:8011/api/auth";

const fetchOptions = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  credentials: "include", // send session cookie
  ...(body ? { body: JSON.stringify(body) } : {}),
});

export const authService = {
  // ------ Farmer Signup ------
  signupFarmer: async (data) => {
    const res = await fetch(`${API_BASE}/signup/farmer`, fetchOptions("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Farmer signup failed");
    return json;
  },

  // ------ Veterinarian Signup ------
  signupVeterinarian: async (data) => {
    const res = await fetch(`${API_BASE}/signup/veterinarian`, fetchOptions("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Vet signup failed");
    return json;
  },

  // ------ Login ------
  login: async ({ identifier, password, role }) => {
    const res = await fetch(`${API_BASE}/login`, fetchOptions("POST", { identifier, password, role }));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Login failed");
    return json;
  },

  // ------ Get Current User (session check on page load) ------
  getMe: async () => {
    const res = await fetch(`${API_BASE}/me`, {
      method: "GET",
      credentials: "include",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.user || null;
  },

  // ------ Logout ------
  logout: async () => {
    const res = await fetch(`${API_BASE}/logout`, fetchOptions("POST"));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Logout failed");
    return json;
  },
};
