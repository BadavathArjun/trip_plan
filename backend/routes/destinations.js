
import express from "express";

const router = express.Router();

router.get("/popular", (req, res) => {
  const popularDestinations = [
    { name: "Paris", country: "France", image: "/images/paris.jpg", rating: 4.8, description: "City of Lights and Love" },
    { name: "Bali", country: "Indonesia", image: "/images/bali.jpg", rating: 4.7, description: "Tropical Paradise Island" },
    { name: "Tokyo", country: "Japan", image: "/images/tokyo.jpg", rating: 4.6, description: "Modern Metropolis with Rich Culture" },
    { name: "New York", country: "USA", image: "/images/newyork.jpg", rating: 4.5, description: "The City That Never Sleeps" },
    { name: "London", country: "UK", image: "/images/london.jpg", rating: 4.4, description: "Historic Royal Capital" },
    { name: "Dubai", country: "UAE", image: "/images/dubai.jpg", rating: 4.3, description: "Luxury Desert Metropolis" }
  ];

  res.json({
    success: true,
    destinations: popularDestinations
  });
});

export default router;
