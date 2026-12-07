const API_BASE = "http://localhost:8011/api/farmer";

const fetchOpts = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  ...(body ? { body: JSON.stringify(body) } : {}),
});

export const dashboardService = {
  getDashboard: async () => {
    const res = await fetch(`${API_BASE}/dashboard`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load dashboard");
    return json;
  },
};

export const profileService = {
  getProfile: async () => {
    const res = await fetch(`${API_BASE}/profile`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load profile");
    return json.profile;
  },
  updateProfile: async (data) => {
    const res = await fetch(`${API_BASE}/profile`, fetchOpts("PUT", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to update profile");
    return json;
  },
  changePassword: async (currentPassword, newPassword) => {
    const res = await fetch(`${API_BASE}/password`, fetchOpts("PUT", { currentPassword, newPassword }));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to change password");
    return json;
  },
};

export const riskAssessmentService = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/risk-assessments`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load assessments");
    return json.assessments;
  },
  create: async (data) => {
    const res = await fetch(`${API_BASE}/risk-assessments`, fetchOpts("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to create assessment");
    return json.assessment;
  },
  remove: async (id) => {
    const res = await fetch(`${API_BASE}/risk-assessments/${id}`, fetchOpts("DELETE"));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to delete assessment");
    return json;
  },
};

export const antibioticService = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/antibiotics`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load antibiotics");
    return json.antibiotics;
  },
  create: async (data) => {
    const res = await fetch(`${API_BASE}/antibiotics`, fetchOpts("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to log treatment");
    return json.antibiotic;
  },
  update: async (id, data) => {
    const res = await fetch(`${API_BASE}/antibiotics/${id}`, fetchOpts("PUT", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to update treatment");
    return json.antibiotic;
  },
  remove: async (id) => {
    const res = await fetch(`${API_BASE}/antibiotics/${id}`, fetchOpts("DELETE"));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to delete treatment");
    return json;
  },
};
