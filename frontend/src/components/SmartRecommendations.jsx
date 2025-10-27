
import React from "react";

const SmartRecommendations = ({ recommendations }) => {
  if (!recommendations) return null;

  return (
    <div className="recommendations-card card">
      <div className="recommendations-header">
        <h3>🤖 Smart Recommendations</h3>
        <div className="ai-badge">AI Powered</div>
      </div>
      
      <div className="recommendations-content">
        <div className="recommendation-section">
          <h4>Suggested Interests</h4>
          <div className="interests-tags">
            {recommendations.interests.map((interest, index) => (
              <span key={index} className="interest-tag">
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="recommendation-section">
          <h4>Budget Guidance</h4>
          <div className="budget-levels">
            <div className="budget-level budget">
              <div className="budget-label">
                <span className="budget-icon">💰</span>
                Budget
              </div>
              <div className="budget-amount">₹{recommendations.budget.budget}</div>
            </div>
            <div className="budget-level midrange">
              <div className="budget-label">
                <span className="budget-icon">🏨</span>
                Comfort
              </div>
              <div className="budget-amount">₹{recommendations.budget.midrange}</div>
            </div>
            <div className="budget-level luxury">
              <div className="budget-label">
                <span className="budget-icon">🌟</span>
                Luxury
              </div>
              <div className="budget-amount">₹{recommendations.budget.luxury}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartRecommendations;
