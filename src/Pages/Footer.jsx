import React, { useEffect } from 'react';

const Footer = () => {
  useEffect(() => {
  if (window.location.pathname === "/") {
    const modalElement = document.getElementById("pageLoadModal");
    if (modalElement && window.bootstrap) {
      const modal = new window.bootstrap.Modal(modalElement);
      modal.show();
    }
  }
}, []);
 const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  try {
    const res = await fetch(
      "https://macrovisionschool.com/admission-enquiry.php",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();

    if (data.status === "success") {
      alert("Enquiry submitted successfully");
      e.target.reset();
    } else {
      alert("Submission failed");
    }
  } catch (error) {
    console.error(error);
    alert("Server error");
  }
};


  return (
    <>
      <footer className="footer-area">
        <div className="footer-shape">
          <img src="/assets/img/shape/03.png" alt="" />
        </div>

        <div className="footer-widget">
          <div className="container">
            <div className="row footer-widget-wrapper pt-100 pb-70">
              <div className="col-md-6 col-lg-4">
                <div className="footer-widget-box about-us">
                  <a href="/" className="footer-logo">
                    <img src="/assets/img/logo/logo-light.png" alt="" />
                  </a>
                  <h3 className="mb-3" style={{ color: '#ffffff' }}>
                    Welcome to Macro Vision School, Khandwa!
                  </h3>
                  <ul className="footer-contact">
                    <li>
                      <a href="tel:+919516080444">
                        <i className="far fa-phone"></i>+91-95160-80444, 9516080555
                      </a>
                    </li>
                    <li>
                      <i className="far fa-map-marker-alt"></i>Macro Vision School Khandwa Indore Road, Khandwa (M.P.)
                    </li>
                    <li>
                      <a href="mailto:macrovisionknw@gmail.com">
                        <i className="far fa-envelope"></i>macrovisionknw@gmail.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-md-6 col-lg-2">
                <div className="footer-widget-box list">
                  <h4 className="footer-widget-title">Quick Links</h4>
                  <ul className="footer-list">
                    <li><a href="Processandguidelines"><i className="fas fa-caret-right"></i> Admissions</a></li>
                    <li><a href="Admissions"><i className="fas fa-caret-right"></i> Enquiry</a></li>
                    <li><a href="Schoolrules"><i className="fas fa-caret-right"></i> Academics</a></li>
                    <li><a href="About"><i className="fas fa-caret-right"></i> About</a></li>
                    <li><a href="Campus"><i className="fas fa-caret-right"></i> Campus</a></li>
                    <li><a href="Admissions"><i className="fas fa-caret-right"></i> Brochure</a></li>
                  </ul>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="footer-widget-box list">
                  <h4 className="footer-widget-title">Facilities</h4>
                  <ul className="footer-list">
                    <li><a href="Campus"><i className="fas fa-caret-right"></i> Campus</a></li>
                    <li><a href="Sportscomplex"><i className="fas fa-caret-right"></i> Sports Complex</a></li>
                    <li><a href="Transport"><i className="fas fa-caret-right"></i> Transport</a></li>
                    <li><a href="Library"><i className="fas fa-caret-right"></i> Library</a></li>
                    <li><a href="Smartclasses"><i className="fas fa-caret-right"></i> Smart Classes</a></li>
                    <li><a href="Dining"><i className="fas fa-caret-right"></i> Dining Hall</a></li>
                  </ul>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="footer-widget-box list">
                  <h4 className="footer-widget-title">Newsletter</h4>
                  <div className="footer-newsletter">
                    <p>Subscribe Our Newsletter To Get Latest Update And News</p>
                    <div className="subscribe-form">
                      <form action="#">
                        <input type="email" className="form-control" placeholder="Your Email" />
                        <button className="theme-btn" type="submit">
                          Subscribe Now <i className="far fa-paper-plane"></i>
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright">
          <div className="container">
            <div className="copyright-wrapper">
              <div className="row">
                <div className="col-md-6 align-self-center">
                  <p className="copyright-text">
                    &copy; Copyright <span>{new Date().getFullYear()}</span>{' '}
                    <a href="#">Macro Vision School Khandwa</a> All Rights Reserved.
                  </p>
                </div>
                <div className="col-md-6 align-self-center">
                  <ul className="footer-social">
                    <li><a href="https://www.instagram.com/macro_vision_khandwa/profilecard/?igsh=MXE3OWRzYnFneWMwbw%3D%3D"><i className="fab fa-instagram fa-2x"></i></a></li>
                    <li><a href="https://www.linkedin.com/company/macrovisionschool/"><i className="fab fa-linkedin-in fa-2x"></i></a></li>
                    <li><a href="https://www.facebook.com/sbpsknw?mibextid=LQQJ4d"><i className="fab fa-facebook fa-2x"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal Box */}
      {/* Modal Box */}
{/* Modal Box */}
<div
  className="modal fade"
  id="pageLoadModal"
  tabIndex="-1"
  aria-hidden="true"
>
  <div className="modal-dialog modal-xl modal-dialog-centered">

    <div
      className="modal-content border-0 shadow-lg"
      style={{
        borderRadius: "18px",
        overflow: "hidden",
        animation: "modalZoom 0.45s ease",
        background: "url('assets/img/gallery/webp/01.webp') center/cover no-repeat",
        position: "relative"
      }}
    >

      {/* Black Transparent Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(2px)"
        }}
      ></div>

      {/* CONTENT WRAPPER */}
      <div
        className="modal-body p-5 position-relative text-center"
        style={{ zIndex: 2 }}
      >
       <button
  type="button"
  className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
  onClick={() => {
    // Close all open modals
    document.querySelectorAll(".modal.show").forEach((modal) => {
      const instance = window.bootstrap.Modal.getInstance(modal);
      if (instance) instance.hide();
    });

    // Remove backdrop manually
    document.querySelectorAll(".modal-backdrop").forEach((bd) => bd.remove());

    // Restore body scroll
    document.body.classList.remove("modal-open");
    document.body.style.paddingRight = "";
  }}
></button>
        <div className="row justify-content-center">
          <div className="col-lg-10 text-white">

            {/* LOGO */}
            <div className="text-center mb-4">
              <img
                src="assets/img/logo/logo.png"
                alt="Macro Vision School Logo"
                style={{
                  width: "200px",
                  height: "auto",
                  objectFit: "contain"
                }}
              />
            </div>

            {/* HEADING */}
            <p className="mb-3" style={{ fontSize: "1.4rem" }}>
              Join our vibrant learning community for the 2026 academic year.
              Experience holistic education with world-class facilities,
              competitive entrance coaching, and a foundation to achieve your dreams.
            </p>

            {/* SUBTEXT */}
            <p className="mb-4" style={{ fontSize: "1.1rem" }}>
              Step into a world of growth, learning
and achievement with
Macro Vision School, Khandwa
            </p>

            {/* PROGRAM BADGES */}
            <div className="mb-4 text-center">
              {["IIT-JEE", "NEET", "NDA", "IPMAT", "CA Foundation"].map(
                (item, i) => (
                  <span
                    key={i}
                    className="badge bg-white text-dark me-2 mb-2"
                    style={{ fontSize: "0.9rem", padding: "8px 12px" }}
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            {/* CTA BUTTONS */}
            <div className="d-flex justify-content-center flex-wrap gap-3">
              <button className="btn btn-warning px-4 py-2 fw-semibold">
                Download Brochure
              </button>
             <button
  className="btn btn-primary"
  data-bs-dismiss="modal"
  data-bs-toggle="modal"
  data-bs-target="#admissionModal"
>
  Admission Enquiry
</button>
              
            </div>

            {/* CONTACT BAR */}
            <div
              className="mt-4 p-3 rounded mx-auto"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(6px)",
                maxWidth: "600px"
              }}
            >
              <p className="mb-1 text-white fw-semibold">
                <i className="bi bi-telephone-fill me-2"></i> +91-95160-80444, 95160-80555
              </p>
              <p className="mb-1 text-white">
                <i className="bi bi-geo-alt-fill me-2"></i>
                Macro Vision School, Khandwa Indore Road, Khandwa (M.P.)
              </p>
              <p className="mb-0 text-white">
                <i className="bi bi-envelope-fill me-2"></i>
                macrovisionknw@gmail.com
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  </div>

  {/* Animations */}
  <style>{`
    @keyframes modalZoom {
      0% { transform: scale(0.85); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
  `}</style>
</div>

<div
      className="modal fade"
      id="admissionModal"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 rounded-4 overflow-hidden">
        <button
  type="button"
  className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
  onClick={() => {
    // Close all open modals
    document.querySelectorAll(".modal.show").forEach((modal) => {
      const instance = window.bootstrap.Modal.getInstance(modal);
      if (instance) instance.hide();
    });

    // Remove backdrop manually
    document.querySelectorAll(".modal-backdrop").forEach((bd) => bd.remove());

    // Restore body scroll
    document.body.classList.remove("modal-open");
    document.body.style.paddingRight = "";
  }}
></button>

          {/* HEADER */}
          <div
            className="position-relative text-center py-4"
            
          >
            {/* Close Button */}
          

            {/* Logo */}
            <img
              src="assets/img/logo/logo.png"   // 👈 replace with your logo path
              alt="Macro Vision School"
              style={{ height: "118px" }}
              className="mb-2"
            />

            {/* Heading */}
            <h4 className="fw-bold  mb-0">
              Admission Enquiry
            </h4>
          </div>

          {/* BODY */}
          <div className="p-4" >
            <form className="text-white" method="post" action="https://macrovisionknw.com/admission-enquiry.php">

              <select name="academicYear" className="form-select mb-3">
                <option>2026–2027</option>
                
              </select>

              <input name="studentName"
                type="text"
                className="form-control mb-3"
                placeholder="Student Name*" required
              />

              <input name="parentName"
                type="text"
                className="form-control mb-3"
                placeholder="Parent Name*" required
              />

              <input name="mobile"
                type="tel"
                className="form-control mb-3"
                placeholder="Mobile" required
              />

              <input name="email"
                type="email"
                className="form-control mb-3"
                placeholder="Email Id" required
              />
               <input name="pschool"
                type="text"
                className="form-control mb-3"
                placeholder="Previous School" required
              />

              

              

              <select name="studentClass" className="form-select mb-3" required>
                <option>Select Class</option>
                <option>1st</option>
                <option>2nd</option>
                <option>3rd</option>
                <option>4th</option>
                <option>5th</option>
                <option>6th</option>
                <option>7th</option>
                <option>8th</option>
                <option>9th</option>
                <option>11th</option>
              </select>

                <textarea name="address" className="form-select mb-3"placeholder="Enter Address"></textarea>
              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultChecked
                />
                <label className="form-check-label small">
                  By clicking on Submit, I give consent for receiving marketing communications
                </label>
              </div>

              <button
                type="submit"
                className="btn w-100 fw-bold"
                style={{
                  background: "#f59b23",
                  color: "#fff",
                  borderRadius: "30px"
                }}
              >
                SUBMIT
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>

    </>
  );
};

export default Footer;
