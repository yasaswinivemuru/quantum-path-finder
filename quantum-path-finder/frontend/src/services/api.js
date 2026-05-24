import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 60000,
});

async function retryRequest(fn, attempts = 1) {
  let lastError;

  for (let i = 0; i <= attempts; i += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
  }

  throw lastError;
}

export const Api = {
  health: () => retryRequest(() => api.get("/health").then((r) => r.data)),
  vehicles: () => retryRequest(() => api.get("/vehicles").then((r) => r.data)),
  createVehicle: (data) =>
    retryRequest(() => api.post("/vehicles", data).then((r) => r.data)),
  points: () =>
    retryRequest(() => api.get("/delivery-points").then((r) => r.data)),
  createPoint: (data) =>
    retryRequest(() => api.post("/delivery-points", data).then((r) => r.data)),
  trafficZones: () =>
    retryRequest(() => api.get("/traffic-zones").then((r) => r.data)),
  createTrafficZone: (data) =>
    retryRequest(() => api.post("/traffic-zones", data).then((r) => r.data)),
  optimize: (data) =>
    retryRequest(() => api.post("/optimize-route", data).then((r) => r.data)),
  history: () =>
    retryRequest(() => api.get("/routes/history").then((r) => r.data)),
};