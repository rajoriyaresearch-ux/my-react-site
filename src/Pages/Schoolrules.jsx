import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Schoolrules = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">SCHOOL RULE</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">SCHOOL RULE</li>
          </ul>
        </div>
      </div>
      <div className="campus-tour pt-120 pb-80">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="content-info wow fadeInUp" data-wow-delay=".25s">
                <div className="site-heading mb-3">
                  <h4 className="text-center">
                    MACRO VISION SCHOOL<br />
                    SCHOOL RULES
                  </h4>
                </div>

                {/* PDF Preview Card */}
                <div className="pdf-preview-card">
                  <div className="pdf-embed-container">
                    <embed
                      src="/assets/School Rules.pdf#toolbar=0"
                      type="application/pdf"
                      width="100%"
                      height="600px"
                    />
                  </div>
                  <a
                    href="/assets/School Rules.pdf"
                    download="Macro_Vision_School_Rules.pdf"
                    className="download-btn"
                  >
                    <i className="bi bi-download"></i> Download PDF
                  </a>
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
export default Schoolrules;