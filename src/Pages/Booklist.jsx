import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Booklist = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Book List</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Book List</li>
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
                    Book List
                  </h4>
                </div>

                {/* PDF Preview Card */}
                <div className="pdf-preview-card">
                  <div className="pdf-embed-container">
                    <embed
                      src="/assets/BOOK LIST NURSERY TO GRADE 12 2025-2026.pdf#toolbar=0"
                      type="application/pdf"
                      width="100%"
                      height="600px"
                    />
                  </div>
                  <a
                    href="/assets/BOOK LIST NURSERY TO GRADE 12 2025-2026.pdf"
                    download="Macro_Vision_School_Book_List_2025-2026.pdf"
                    className="download-btn"
                  >
                    <i className="bi bi-download"></i> Download Book List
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
export default Booklist;