import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Annualcalendar = () => {
  return (
    <>
      <Header />

      {/* Breadcrumb */}
      <div
        className="site-breadcrumb"
        style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}
      >
        <div className="container">
          <h2 className="breadcrumb-title">Contact Us</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Contact Us</li>
          </ul>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-area py-120">
        <div className="container">

          {/* Contact Info */}
          <div className="row mb-5">
            <div className="col-md-4">
              <div className="contact-info">
                <div className="contact-info-icon">
                  <i className="fal fa-map-location-dot"></i>
                </div>
                <div className="contact-info-content">
                  <h5>Office Address</h5>
                  <p>Macro Vision School, Indore Road, Khandwa (M.P.)</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-info">
                <div className="contact-info-icon">
                  <i className="fal fa-phone-volume"></i>
                </div>
                <div className="contact-info-content">
                  <h5>Call Us</h5>
                  <p>School: +91-95160-80444, 95160-80555</p>
                  <p>Accounts: +91-95160-80333</p>
                  <p>Transport: +91-95160-80333</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-info">
                <div className="contact-info-icon">
                  <i className="fal fa-envelopes"></i>
                </div>
                <div className="contact-info-content">
                  <h5>Email Us</h5>
                  <p>
                    <a href="mailto:macrovisionknw@gmail.com">
                      macrovisionknw@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-wrapper">
            <div className="contact-form">
              <div className="contact-form-header">
                <h2>Get In Touch</h2>
              </div>

              {/* IMPORTANT: prevent page reload */}
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                </div>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Your Contact"
                  required
                />

                <textarea
                  rows="5"
                  className="form-control mb-3"
                  placeholder="Write Your Message"
                ></textarea>

                <button type="submit" className="theme-btn">
                  Send Message <i className="far fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Google Map */}
      <div className="contact-map">
        <iframe
    src="https://www.google.com/maps?q=Macro%20Vision%20School%20Khandwa&output=embed"
    width="100%"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    title="Macro Vision School Location"
  ></iframe>
      </div>

      <Footer />
    </>
  );
};

export default Annualcalendar;
