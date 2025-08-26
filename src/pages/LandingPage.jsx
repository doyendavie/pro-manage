import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">ProManage</div>
        <ul className="nav-links">
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => navigate("/features")}>Features</li>
          <li onClick={() => navigate("/login")}>Login</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <video className="hero-video" autoPlay loop muted>
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Manage Your Projects Smarter</h1>
          <p>Organize, track, and complete projects efficiently.</p>
          <button className="cta-btn" onClick={() => navigate("/login")}>
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
