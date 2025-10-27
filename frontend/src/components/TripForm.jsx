
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { tripAPI } from "../services/api";

const TripForm = ({ onRecommendationsChange }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    destination: "",
    budget: "",
    days: 3,
    travelers: 2,
    travelType: "couple",
    interests: []
  });

  const interestsList = [
    "Nature", "Adventure", "Temples", "Beaches", "Shopping",
    "Museums", "Food", "Nightlife", "Historical", "Wildlife"
  ];

  const travelTypes = [
    { value: "solo", label: "👤 Solo", description: "Traveling alone" },
    { value: "couple", label: "💑 Couple", description: "Romantic getaway" },
    { value: "family", label: "👨‍👩‍👧‍👦 Family", description: "Family vacation" },
    { value: "friends", label: "👥 Friends", description: "Group trip with friends" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await tripAPI.generateItinerary(formData);
      navigate("/itinerary", { state: { itinerary: response.data.itinerary } });
    } catch (error) {
      console.error("Error generating itinerary:", error);
      alert("Error generating itinerary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRecommendations = async () => {
    if (formData.interests.length > 0) {
      try {
        const response = await tripAPI.getRecommendations({
          userInput: formData.interests.join(" "),
          destination: formData.destination,
          travelType: formData.travelType,
          travelers: formData.travelers,
          days: formData.days
        });
        onRecommendationsChange(response.data.recommendations);
      } catch (error) {
        console.error("Error getting recommendations:", error);
      }
    }
  };

  React.useEffect(() => {
    if (formData.interests.length > 0) {
      getRecommendations();
    }
  }, [formData.interests]);

  return (
    <div className="trip-form-card card">
      <div className="form-header">
        <h2>Plan Your Journey</h2>
        <p>Tell us about your dream trip and we'll create the perfect itinerary</p>
      </div>

      <form onSubmit={handleSubmit} className="trip-form">
        <div className="form-group">
          <label className="form-label">🌍 Destination</label>
          <input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
            placeholder="Where do you want to go?"
            className="form-input"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">💰 Total Budget (₹)</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              placeholder="2000"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">📅 Days</label>
            <input
              type="number"
              name="days"
              value={formData.days}
              onChange={handleInputChange}
              min="1"
              max="30"
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">👥 Travelers</label>
          <input
            type="number"
            name="travelers"
            value={formData.travelers}
            onChange={handleInputChange}
            min="1"
            max="20"
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">🎯 Travel Type</label>
          <div className="travel-type-grid">
            {travelTypes.map(type => (
              <div
                key={type.value}
                className={`travel-type-card ${
                  formData.travelType === type.value ? "active" : ""
                }`}
                onClick={() => setFormData(prev => ({ ...prev, travelType: type.value }))}
              >
                <div className="travel-type-icon">{type.label.split(" ")[0]}</div>
                <div className="travel-type-info">
                  <div className="travel-type-label">{type.label.split(" ")[1]}</div>
                  <div className="travel-type-desc">{type.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">🎨 Interests & Activities</label>
          <div className="interests-grid">
            {interestsList.map(interest => (
              <button
                key={interest}
                type="button"
                className={`interest-btn ${
                  formData.interests.includes(interest) ? "active" : ""
                }`}
                onClick={() => handleInterestToggle(interest)}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary generate-btn"
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="spinner-small"></div>
              Generating Itinerary...
            </>
          ) : (
            "✨ Generate Smart Itinerary"
          )}
        </button>
      </form>
    </div>
  );
};

export default TripForm;
