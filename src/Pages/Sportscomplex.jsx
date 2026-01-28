import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

const Sportscomplex = () => {
  return (
    <>
      <Header />

      {/* ================= BREADCRUMB ================= */}
      <div
        className="site-breadcrumb"
        style={{ backgroundImage: "url(assets/IMG_8220.JPG)" }}
      >
        <div className="container">
          <h2 className="breadcrumb-title">Sports Complex</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Sports Complex</li>
          </ul>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <section className="campus-intro pt-80 pb-80">
        <div className="container text-center">
          <h2 className="section-title">Where Champions Are Built</h2>
          <p className="section-subtitle">
            At Macro Vision School, sports are not just activities —
            they are a way of life. Our Sports Complex nurtures passion,
            discipline, fitness, and a winning mindset in every student.
          </p>
        </div>
      </section>

      {/* ================= SPORTS GALLERY ================= */}
      <section className="campus-gallery pb-80">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <img src="assets/DSC03489.jpg" className="campus-img" alt="" />
            </div>
            <div className="col-md-4">
              <img src="assets/IMG_6328.JPG" className="campus-img" alt="" />
            </div>
            <div className="col-md-4">
              <img src="assets/IMG_8228.JPG" className="campus-img" alt="" />
            </div>
            <div className="col-md-6">
              <img src="assets/IMG_8243.JPG" className="campus-img" alt="" />
            </div>
            <div className="col-md-6">
              <img src="assets/IMG_8223.JPG" className="campus-img" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <section className="campus-feature pt-80 pb-80 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="assets/IMG_8220.JPG"
                className="campus-feature-img"
                alt="Sports Facilities"
              />
            </div>
            <div className="col-lg-6">
              <h3>World-Class Sports Facilities</h3>
              <p>
                The Macro Vision School Sports Complex is designed to support
                both indoor and outdoor sports, allowing students to explore
                their interests and develop athletic excellence.
              </p>
              <ul className="campus-list">
                <li>✔ Multiple indoor & outdoor courts</li>
                <li>✔ Age-appropriate sports infrastructure</li>
                <li>✔ Professional coaching & guidance</li>
                <li>✔ Safe & well-maintained environment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="campus-feature pt-80 pb-80">
        <div className="container">
          <div className="row align-items-center g-5 flex-lg-row-reverse">
            <div className="col-lg-6">
              <img
                src="assets/IMG_8229.JPG"
                className="campus-feature-img"
                alt="Sports Training"
              />
            </div>
            <div className="col-lg-6">
              <h3>More Than Sports — A Champion Mindset</h3>
              <p>
                With structured training and expert mentorship, our sports
                program builds discipline, resilience, teamwork, and leadership.
              </p>
              <p>
                <strong>
                  We don’t just play sports — we ignite a fire within every
                  athlete.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="why-fit-section">
        <div className="container text-center">
          <h2 className="why-fit-title">
            Empowering Fitness, Focus & Future Champions
          </h2>
          <div className="why-fit-cta">
            <button className="cta-btn">
              EXPLORE SPORTS AT MVS →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Sportscomplex;
