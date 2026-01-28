import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

const DiningHall = () => {
  return (
    <>
      <Header />

      {/* ================= BREADCRUMB ================= */}
      <div
        className="site-breadcrumb"
        style={{ backgroundImage: "url(assets/img/dining/hero.jpg)" }}
      >
        <div className="container">
          <h2 className="breadcrumb-title">Dining Hall</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Dining Hall</li>
          </ul>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <section className="campus-intro pt-80 pb-80">
        <div className="container text-center">
          <h2 className="section-title">Healthy, Hygienic & Wholesome Meals</h2>
          <p className="section-subtitle">
            At Macro Vision School, we believe nutritious food plays a vital role
            in a child’s growth, energy, and learning ability. Our Dining Hall
            provides balanced, fresh, and hygienic meals in a warm and welcoming
            environment.
          </p>
        </div>
      </section>

      {/* ================= DINING GALLERY ================= */}
      <section className="campus-gallery pb-80">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <img
                src="assets/DSC03462.jpg"
                className="campus-img"
                alt="Dining Hall"
              />
            </div>
            <div className="col-md-4">
              <img
                src="assets/DSC03473.jpg"
                className="campus-img"
                alt="Students Dining"
              />
            </div>
            <div className="col-md-4">
              <img
                src="assets/DSC03480.jpg"
                className="campus-img"
                alt="Healthy Meals"
              />
            </div>
           
          </div>
        </div>
      </section>

      {/* ================= NUTRITION & QUALITY ================= */}
      <section className="campus-feature pt-80 pb-80 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="assets/DSC08691.jpg"
                className="campus-feature-img"
                alt="Nutritious Meals"
              />
            </div>
            <div className="col-lg-6">
              <h3>Nutritious Meals, Prepared with Care</h3>
              <p>
                Our thoughtfully designed menu ensures a balanced diet that
                supports students’ physical growth and mental alertness.
                Fresh ingredients and careful preparation guarantee quality
                in every meal.
              </p>
              <ul className="campus-list">
                <li>✔ Balanced and nutritious menu</li>
                <li>✔ Fresh, warm meals served daily</li>
                <li>✔ Strict hygiene and food safety standards</li>
                <li>✔ Variety to suit different tastes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRANSPARENCY & CARE ================= */}
      <section className="campus-feature pt-80 pb-80">
        <div className="container">
          <div className="row align-items-center g-5 flex-lg-row-reverse">
            <div className="col-lg-6">
              <img
                src="assets/DSC03474.jpg"
                className="campus-feature-img"
                alt="Menu Notification"
              />
            </div>
            <div className="col-lg-6">
              <h3>Transparency for Parents, Comfort for Students</h3>
              <p>
                To keep parents informed, the weekly breakfast and lunch menu
                is shared in advance through the school app. This promotes
                transparency, trust, and peace of mind.
              </p>
              <ul className="campus-list">
                <li>✔ Advance menu notifications</li>
                <li>✔ Parental awareness of daily meals</li>
                <li>✔ Feedback-driven improvements</li>
                <li>✔ Community-focused dining experience</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="why-fit-section">
        <div className="container text-center">
          <h2 className="why-fit-title">
            Nourishing Bodies. Energizing Minds.
          </h2>
          <div className="why-fit-cta">
            <button className="cta-btn">
              LEARN MORE ABOUT OUR DINING →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DiningHall;
