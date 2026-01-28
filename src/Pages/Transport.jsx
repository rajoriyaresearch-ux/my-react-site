import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

const Transport = () => {
  return (
    <>
      <Header />

      {/* ================= BREADCRUMB ================= */}
      <div
        className="site-breadcrumb"
        style={{ backgroundImage: "url(assets/img/transport/hero.jpg)" }}
      >
        <div className="container">
          <h2 className="breadcrumb-title">Transport Facility</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Transport</li>
          </ul>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <section className="campus-intro pt-80 pb-80">
        <div className="container text-center">
          <h2 className="section-title">Safe, Reliable & Smart School Transport</h2>
          <p className="section-subtitle">
            Macro Vision School provides a well-organized transport system that
            ensures safe, punctual, and stress-free travel for students and
            peace of mind for parents.
          </p>
        </div>
      </section>

      {/* ================= TRANSPORT GALLERY ================= */}
     

      {/* ================= FEATURES ================= */}
      <section className="campus-feature pt-80 pb-80 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="assets/DSC09177.jpg"
                className="campus-feature-img"
                alt="Bus Fleet"
              />
            </div>
            <div className="col-lg-6">
              <h3>Efficient & Technology-Enabled Bus Fleet</h3>
              <p>
                Macro Vision School operates a fleet of 15+ well-maintained buses,
                each equipped with advanced GPS tracking systems to ensure timely
                and secure transportation.
              </p>
              <ul className="campus-list">
                <li>✔ GPS-enabled buses for real-time tracking</li>
                <li>✔ Trained drivers and support staff</li>
                <li>✔ Optimized routes to reduce travel time</li>
                <li>✔ Regular vehicle safety checks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="campus-feature pt-80 pb-80">
        <div className="container">
          <div className="row align-items-center g-5 flex-lg-row-reverse">
            <div className="col-lg-6">
              <img
                src="assets/IMG_4212.jpg"
                className="campus-feature-img"
                alt="Student Safety"
              />
            </div>
            <div className="col-lg-6">
              <h3>Designed for Safety & Convenience</h3>
              <ul className="campus-list">
                <li>✔ Timely arrival for a smooth school routine</li>
                <li>✔ Enhanced student safety through GPS monitoring</li>
                <li>✔ Reduced waiting time for parents</li>
                <li>✔ Cost-effective and reliable transport system</li>
              </ul>
              <p>
                Our transport system is designed to support students and families
                with a dependable, secure, and efficient travel experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="why-fit-section">
        <div className="container text-center">
          <h2 className="why-fit-title">
            Safe Journeys. Happy Parents. Confident Students.
          </h2>
          <div className="why-fit-cta">
            <button className="cta-btn">
              KNOW MORE ABOUT TRANSPORT →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Transport;
