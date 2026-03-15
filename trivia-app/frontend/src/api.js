import axios from "axios";

// Base URL for the backend API
const BASE = "http://localhost:5000";

// Function to fetch trivia questions with optional filters
export const getTrivia = (amount = 10, category = null, difficulty = null, type = null) => {
  const params = new URLSearchParams({ amount });
  if (category) params.append('category', category);
  if (difficulty) params.append('difficulty', difficulty);
  if (type) params.append('type', type);
  return axios.get(`${BASE}/api/trivia?${params.toString()}`);
};

// Function to save a question to favorites
export const saveFavorite = (q) =>
  axios.post(`${BASE}/favorites`, q);

// Function to get all favorite questions
export const getFavorites = () =>
  axios.get(`${BASE}/favorites`);
