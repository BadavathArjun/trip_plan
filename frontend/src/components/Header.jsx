
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">✈️</span>
            TravelPlanner
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
            >
              Home
            </Link>
            <Link 
              to="/itinerary" 
              className={`nav-link ${location.pathname === "/itinerary" ? "active" : ""}`}
            >
              My Trips
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
