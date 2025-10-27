
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Itinerary = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const itinerary = location.state?.itinerary;

  if (!itinerary) {
    return (
      <div className="itinerary">
        <div className="no-itinerary">
          <div className="no-itinerary-content">
            <h2>No Itinerary Found</h2>
            <p>Please generate a trip plan first to view your itinerary.</p>
            <button 
              onClick={() => navigate("/")} 
              className="btn btn-primary"
            >
              Plan a Trip
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="itinerary">
      <div className="container">
        <div className="itinerary-header">
          <div className="itinerary-hero">
            <h1>Your {itinerary.destination} Adventure</h1>
            <p>{itinerary.days.length} days of unforgettable experiences</p>
          </div>
          
          <div className="itinerary-summary">
            <div className="summary-card">
              <div className="summary-icon">💰</div>
              <div className="summary-content">
                <div className="summary-label">Total Budget</div>
                <div className="summary-value">₹{itinerary.budget}</div>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">👥</div>
              <div className="summary-content">
                <div className="summary-label">Travelers</div>
                <div className="summary-value">{itinerary.travelers}</div>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">📅</div>
              <div className="summary-content">
                <div className="summary-label">Duration</div>
                <div className="summary-value">{itinerary.days.length} days</div>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">🎯</div>
              <div className="summary-content">
                <div className="summary-label">Travel Type</div>
                <div className="summary-value">{itinerary.travelType}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="itinerary-days">
          {itinerary.days.map((day, index) => (
            <div key={index} className="day-card card">
              <div className="day-header">
                <h3>Day {day.dayNumber}</h3>
                <div className="weather-info">
                  <span className="weather-icon">🌤️</span>
                  <span>{day.weather.condition}, {day.weather.temperature}°C</span>
                </div>
              </div>
              
              <div className="activities-section">
                <h4>Today's Activities</h4>
                <div className="activities-list">
                  {day.activities.map((activity, activityIndex) => (
                    <div key={activityIndex} className="activity-item">
                      <div className="activity-time">{activity.time}</div>
                      <div className="activity-details">
                        <h5>{activity.name}</h5>
                        <p>{activity.description}</p>
                        <div className="activity-meta">
                          <span className="activity-cost">₹{activity.cost}</span>
                          <span className="activity-duration">{activity.duration}h</span>
                          <span className="activity-rating">⭐ {activity.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="accommodation-section">
                <h4>🏨 Accommodation</h4>
                <div className="accommodation-card">
                  <h5>{day.accommodation.name}</h5>
                  <p>Type: {day.accommodation.type}</p>
                  <div className="accommodation-meta">
                    <span className="accommodation-price">₹{day.accommodation.price}/night</span>
                    <span className="accommodation-rating">⭐ {day.accommodation.rating}</span>
                  </div>
                  <div className="accommodation-amenities">
                    {day.accommodation.amenities.map((amenity, amenityIndex) => (
                      <span key={amenityIndex} className="amenity-tag">{amenity}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="day-summary">
                <div className="daily-budget">
                  Daily Budget: <strong>₹{day.dailyBudget}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="itinerary-footer">
          <div className="total-cost-card card">
            <h3>Total Estimated Cost: ₹{itinerary.totalCost}</h3>
            <p>This includes accommodation, activities, food, and transportation</p>
          </div>
          <button 
            onClick={() => navigate("/")} 
            className="btn btn-secondary plan-new-trip"
          >
            🗺️ Plan Another Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default Itinerary;
