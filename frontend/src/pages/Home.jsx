
import React, { useState } from "react";
import TripForm from "../components/TripForm";
import DestinationGrid from "../components/DestinationGrid";
import SmartRecommendations from "../components/SmartRecommendations";

const Home = () => {
  const [recommendations, setRecommendations] = useState(null);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Plan Your Perfect Trip with
              <span className="gradient-text"> AI Intelligence</span>
            </h1>
            <p className="hero-subtitle">
              Get personalized itineraries, smart route optimization, and budget planning 
              powered by machine learning and real-time data.
            </p>
            <div className="hero-features">
              <div className="feature">
                <span className="feature-icon">🤖</span>
                <span>AI-Powered Planning</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🗺️</span>
                <span>Smart Routes</span>
              </div>
              <div className="feature">
                <span className="feature-icon">💰</span>
                <span>Budget Optimization</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🌤️</span>
                <span>Live Weather</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container">
        <div className="home-content">
          <div className="form-section">
            <TripForm onRecommendationsChange={setRecommendations} />
            {recommendations && (
              <SmartRecommendations recommendations={recommendations} />
            )}
          </div>
          
          <div className="destinations-section">
            <DestinationGrid />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
