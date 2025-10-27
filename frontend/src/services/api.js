
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const tripAPI = {
  generateItinerary: (tripData) => api.post("/trips/generate", tripData),
  getRecommendations: (data) => api.post("/trips/recommendations", data),
};

export const destinationAPI = {
  getPopular: () => api.get("/destinations/popular"),
};

export default api;
