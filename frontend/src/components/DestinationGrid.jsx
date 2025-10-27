
import React, { useState, useEffect } from "react";
import { destinationAPI } from "../services/api";

const DestinationGrid = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await destinationAPI.getPopular();
        setDestinations(response.data.destinations);
      } catch (error) {
        console.error("Error fetching destinations:", error);
        // Fallback data
        setDestinations([
          { name: "Paris", country: "France", rating: 4.8, description: "City of Lights and Love" },
          { name: "Bali", country: "Indonesia", rating: 4.7, description: "Tropical Paradise Island" },
          { name: "Tokyo", country: "Japan", rating: 4.6, description: "Modern Metropolis with Rich Culture" },
          { name: "New York", country: "USA", rating: 4.5, description: "The City That Never Sleeps" }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  if (loading) {
    return <div className="loading">Loading destinations...</div>;
  }

  return (
    <div className="destinations-section">
      <h3 className="section-title">🌎 Popular Destinations</h3>
      <div className="destinations-grid">
        {destinations.map((destination, index) => (
          <div key={index} className="destination-card card">
            <div className="destination-image">
              <div className="image-placeholder">
                {destination.name.charAt(0)}
              </div>
            </div>
            <div className="destination-content">
              <div className="destination-header">
                <h4 className="destination-name">{destination.name}</h4>
                <div className="destination-rating">
                  <span className="rating-star">⭐</span>
                  <span>{destination.rating}</span>
                </div>
              </div>
              <p className="destination-country">{destination.country}</p>
              <p className="destination-description">{destination.description}</p>
              <div className="destination-stats">
                <div className="stat">
                  <span className="stat-label">Budget</span>
                  <span className="stat-value">$$$</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Best Time</span>
                  <span className="stat-value">Spring</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationGrid;
