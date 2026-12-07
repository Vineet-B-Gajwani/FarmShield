const API_BASE = "http://localhost:8011/api/vet";

const fetchOpts = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  ...(body ? { body: JSON.stringify(body) } : {}),
});

export const vetService = {
  getDashboard: async () => {
    const res = await fetch(`${API_BASE}/dashboard`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load dashboard");
    return json;
  },

  getPatients: async () => {
    const res = await fetch(`${API_BASE}/pets`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load patients");
    return json;
  },
  
  addPatient: async (data) => {
    const res = await fetch(`${API_BASE}/pets`, fetchOpts("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to add patient");
    return json;
  },

  updatePatient: async (id, data) => {
    const res = await fetch(`${API_BASE}/pets/${id}`, fetchOpts("PATCH", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to update patient");
    return json;
  },

  getAppointments: async () => {
    const res = await fetch(`${API_BASE}/appointments`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load appointments");
    return json;
  },

  updateAppointmentStatus: async (id, status) => {
    const res = await fetch(`${API_BASE}/appointments/${id}/status`, fetchOpts("PATCH", { status }));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to update appointment status");
    return json;
  },

  getDiseaseAlerts: async () => {
    const res = await fetch(`${API_BASE}/disease-alerts`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load disease alerts");
    return json;
  },

  getMedicines: async () => {
    const res = await fetch(`${API_BASE}/medicines`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load medicines");
    return json;
  },

  addMedicine: async (data) => {
    const res = await fetch(`${API_BASE}/medicines`, fetchOpts("POST", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to add medicine");
    return json;
  },

  getReports: async () => {
    const res = await fetch(`${API_BASE}/reports/vaccinations`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load reports");
    return json;
  },

  getRiskAssessments: async () => {
    const res = await fetch(`${API_BASE}/risk-assessments`, { credentials: "include" });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load risk assessments");
    return json;
  },

  updateProfile: async (data) => {
    const res = await fetch(`${API_BASE}/profile`, fetchOpts("PUT", data));
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to update profile");
    return json;
  }
};
