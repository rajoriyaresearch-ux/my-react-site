import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Directormessage = () => {
  return (
    <>
      <Header />
       <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Directors's Message</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Directors's Message</li>
          </ul>
        </div>
      </div>

      <div className="department-single-area py-120">
      <div className="container">
        <div className="department-single-wrapper">
          <div className="row">
            {/* Sidebar */}
            <div className="col-xl-4 col-lg-4">
              <div className="department-sidebar">
                <div className="widget category">
                  <h4 className="widget-title">Director's Message</h4>
                  <div className="category-list">
                    <a href="About" className="active"><i className="far fa-long-arrow-right"></i> About MVS</a>
                      <a href="Chairmendesk"><i className="far fa-long-arrow-right"></i> Chairman's Desk</a>
                      <a href="Directormessage"><i className="far fa-long-arrow-right"></i> Director's Message</a>
                      <a href="Principalmessage"><i className="far fa-long-arrow-right"></i> Principal's Message</a>
                      <a href="Academicmentordesk"><i className="far fa-long-arrow-right"></i> Academic Mentor's Desk</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-xl-8 col-lg-8">
              <div className="department-details">
                <div className="department-details">
                  <div className="text-center mb-4">
                    <img src="assets/img/1.png" alt="Director" style={{ maxWidth: '100%', height: 'auto' }} />
                  </div>

                  <blockquote>
                    “Regard man as a mine rich in gems of inestimable value. Education can, alone, cause it to reveal its treasure, and enable mankind to benefit from.”
                  </blockquote>

                  <p className="mb-20">
                    Our institution is dedicated to nurturing young minds and providing a ladder to success through student-centric education. Our esteemed faculty, a blend of experience and skill, ensures quality learning aligned with evolving economic trends. We aim to mold resilient individuals with strong academic foundations, equipped to navigate life's challenges. Offering diverse subjects and advanced technologies, we believe knowledge is paramount. Our mission is to empower society with competent professionals. As we shape tomorrow's leaders, I invite students and parents to join us on this transformative journey. Together, we'll forge a brighter future, and our pursuit of excellence will propel MACRO VISION SCHOOL to global recognition.
                  </p>

                  <p className="mb-20">
                    Remember, with MACRO, the possibilities are limitless.
                  </p>

                  <p>
                    <em>
                      Warmest Regards,<br />
                      Sachin Butola <br />Director<br />
                      Macro Vision School, Khandwa
                    </em>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Directormessage;