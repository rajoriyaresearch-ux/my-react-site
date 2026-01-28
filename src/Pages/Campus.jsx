import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Campus = () => {
  const facilities = [
    {
      icon: "bi-wifi",
      title: "Wi-Fi Enabled Campus",
      description: "Uninterrupted internet connectivity for seamless digital learning and research",
      color: "blue"
    },
    {
      icon: "bi-camera-video",
      title: "24/7 CCTV Surveillance",
      description: "Complete campus security with round-the-clock monitoring system",
      color: "pink"
    },
    {
      icon: "bi-fire",
      title: "Fire Safety Systems",
      description: "Advanced fire safety measures and emergency protocols in place",
      color: "orange"
    },
    {
      icon: "bi-tree",
      title: "Green Campus",
      description: "Abundant greenery, well-maintained lawns and eco-friendly environment",
      color: "green"
    },
    {
      icon: "bi-building",
      title: "Ergonomic Design",
      description: "Child-friendly spaces with proper ventilation and natural lighting",
      color: "purple"
    },
    {
      icon: "bi-shield-check",
      title: "Security Personnel",
      description: "Trained security staff monitoring premises around the clock",
      color: "blue"
    }
  ];

  return (
    <>
      <Header />

      {/* BREADCRUMB */}
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Our Campus</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Campus</li>
          </ul>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="campus-hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="campus-hero-content">
                <span className="campus-badge">
                  <i className="bi bi-building"></i> STATE-OF-THE-ART CAMPUS
                </span>
                <h1 className="campus-hero-title">
                  A Safe, Modern & Inspiring Learning Environment
                </h1>
                <p className="campus-hero-text">
                  The MVS campus is thoughtfully designed to provide students with a secure,
                  stimulating, and eco-friendly environment. From advanced infrastructure to
                  green spaces, every element supports holistic development.
                </p>
                <div className="campus-stats">
                  <div className="stat-item">
                    <h3>24/7</h3>
                    <p>Security & Surveillance</p>
                  </div>
                  <div className="stat-item">
                    <h3>100%</h3>
                    <p>Wi-Fi Coverage</p>
                  </div>
                  <div className="stat-item">
                    <h3>Eco</h3>
                    <p>Friendly Design</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="campus-hero-img">
                <img src="assets/img/campus-tour/01.jpg" alt="Campus" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES GRID */}
      <section className="campus-facilities-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Campus Facilities & Features</h2>
            <p className="section-subtitle">
              World-class infrastructure designed for safety, comfort, and learning excellence
            </p>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility, index) => (
              <div className={`facility-card ${facility.color}`} key={index}>
                <div className="facility-icon">
                  <i className={`bi ${facility.icon}`}></i>
                </div>
                <h4>{facility.title}</h4>
                <p>{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED DESCRIPTION */}
      <section className="campus-details-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="detail-card">
                <div className="detail-icon">
                  <i className="bi bi-lightbulb"></i>
                </div>
                <h3>Thoughtful Infrastructure</h3>
                <p>
                  The MVS building is ergonomically designed to suit children's needs for space,
                  light, and facilities tailored to their size and capabilities. Broad staircases,
                  wide corridors, and spacious classrooms ensure safe and easy access.
                </p>
                <ul className="detail-list">
                  <li><i className="bi bi-check-circle-fill"></i> Proper ventilation in every classroom</li>
                  <li><i className="bi bi-check-circle-fill"></i> Natural lighting throughout the building</li>
                  <li><i className="bi bi-check-circle-fill"></i> Wide corridors and broad staircases</li>
                  <li><i className="bi bi-check-circle-fill"></i> Adequate toilets and drinking water on each floor</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="detail-card">
                <div className="detail-icon">
                  <i className="bi bi-globe"></i>
                </div>
                <h3>Digital Learning Environment</h3>
                <p>
                  Our Wi-Fi enabled campus provides uninterrupted and seamless internet connectivity,
                  enabling students to access online resources and participate in virtual learning experiences.
                </p>
                <ul className="detail-list">
                  <li><i className="bi bi-check-circle-fill"></i> The Power of Connectivity: Wi-Fi Campus at MVS</li>
                  <li><i className="bi bi-check-circle-fill"></i> Learning without Limits: Wi-Fi Campus</li>
                  <li><i className="bi bi-check-circle-fill"></i> Staying Connected: Wi-Fi at MVS</li>
                  <li><i className="bi bi-check-circle-fill"></i> Digital resources accessible anywhere on campus</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GREEN CAMPUS HIGHLIGHT */}
      <section className="campus-green-section">
        <div className="container">
          <div className="green-content text-center">
            <i className="bi bi-tree green-icon"></i>
            <h2>Surrounded by Nature</h2>
            <p>
              The campus is surrounded by abundant greenery, featuring a well-maintained lawn
              and a central courtyard for relaxation and outdoor activities. The school property
              incorporates environmentally friendly systems, creating a peaceful and inspiring
              atmosphere for learning.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
export default Campus;