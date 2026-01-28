import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Annualcalendar = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Brochure</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Brochure</li>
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
                  <h4 className="widget-title">Brochure</h4>
                  <div className="category-list">
                    <a href="/Processandguidelines" className="active">
                      <i className="far fa-long-arrow-right"></i>Process &amp; Guidelines
                    </a>
                    <a href="https://forms.gle/2ufgKjdJKGz25Xi89">
                      <i className="far fa-long-arrow-right"></i>Enquiry Form
                    </a>
                    <a href="/Admissions">
                      <i className="far fa-long-arrow-right"></i>Brochure
                    </a>
                    <a href="/TC">
                      <i className="far fa-long-arrow-right"></i>Transfer Certificate
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-xl-8 col-lg-8">
              <div className="department-details">
                <iframe
                  src="assets/MVS  Khandwa Brochure.pdf"
                  width="100%"
                  height="500px"
                  title="MVS Brochure"
                ></iframe>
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
export default Annualcalendar;