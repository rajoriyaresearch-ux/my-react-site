import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

const Library = () => {
  return (
    <>
      <Header />

      {/* ================= BREADCRUMB ================= */}
      <div
        className="site-breadcrumb"
        style={{ backgroundImage: "url(assets/img/library/hero.jpg)" }}
      >
        <div className="container">
          <h2 className="breadcrumb-title">Library</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Library</li>
          </ul>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <section className="campus-intro pt-80 pb-80">
        <div className="container text-center">
          <h2 className="section-title">A World of Knowledge & Imagination</h2>
          <p className="section-subtitle">
            The Macro Vision School Library is a vibrant learning space that
            nurtures reading habits, intellectual curiosity, and a lifelong
            love for books.
          </p>
        </div>
      </section>

      {/* ================= LIBRARY GALLERY ================= */}
      

      {/* ================= COLLECTION ================= */}
      <section className="campus-feature pt-80 pb-80 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="assets/DSC03623.jpg"
                className="campus-feature-img"
                alt="Library Collection"
              />
            </div>
            <div className="col-lg-6">
              <h3>Rich & Diverse Collection</h3>
              <p>
                Our library houses a wide range of books, magazines, reference
                materials, and age-appropriate reading resources that support
                academic learning and personal growth.
              </p>
              <ul className="campus-list">
                <li>✔ Fiction & non-fiction books</li>
                <li>✔ Subject reference materials</li>
                <li>✔ Magazines & periodicals</li>
                <li>✔ Encyclopedias & academic texts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DIGITAL RESOURCES ================= */}
      <section className="campus-feature pt-80 pb-80">
        <div className="container">
          <div className="row align-items-center g-5 flex-lg-row-reverse">
            <div className="col-lg-6">
              <img
                src="assets/DSC03632.jpg"
                className="campus-feature-img"
                alt="Digital Library"
              />
            </div>
            <div className="col-lg-6">
              <h3>Digital Resources & Research Support</h3>
              <p>
                Students have access to digital resources including e-books,
                online databases, and educational platforms that support modern
                research and learning.
              </p>
              <ul className="campus-list">
                <li>✔ E-books and online reading resources</li>
                <li>✔ Educational websites & databases</li>
                <li>✔ Anytime, anywhere access to learning</li>
                <li>✔ Encourages independent research skills</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="why-fit-section">
        <div className="container text-center">
          <h2 className="why-fit-title">
            Building Readers, Thinkers & Lifelong Learners
          </h2>
          <div className="why-fit-cta">
            <button className="cta-btn">
              EXPLORE OUR LIBRARY →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Library;
