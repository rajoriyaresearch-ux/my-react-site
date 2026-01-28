import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Academicmentordesk = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Academic Mentor's Desk</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Academic Mentor's Desk</li>
          </ul>
        </div>
      </div>
       <div className="department-single-area py-120">
        <div className="container">
          <div className="department-single-wrapper">
            <div className="row">
              <div className="col-xl-4 col-lg-4">
                <div className="department-sidebar">
                  <div className="widget category">
                    <h4 className="widget-title">Academic Mentor's Desk</h4>
                    <div className="category-list">
                      <a href="About"><i className="far fa-long-arrow-right"></i> About MVS</a>
                      <a href="Chairmendesk"><i className="far fa-long-arrow-right"></i> Chairman's Desk</a>
                      <a href="Directormessage"><i className="far fa-long-arrow-right"></i> Director's Message</a>
                      <a href="Principalmessage"><i className="far fa-long-arrow-right"></i> Principal's Message</a>
                      <a href="Academicmentordesk" className="active"><i className="far fa-long-arrow-right"></i> Academic Mentor's Desk</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-xl-8 col-lg-8">
                <div className="department-details">
                  <div className="department-details">
                    <p className="text-center mb-20">
                      <img src="assets/img/v.jpeg" alt="Academic Mentor" />
                    </p>

                    <p className="mb-20"><h5>Dear Parents,</h5></p>

                    <p className="mb-20">
                      Children are not just our future, they are the essence of our existence, the very centre of the universe.
                    </p>

                    <p className="mb-20">
                      We have felt this need deeply, passionately, in our core. That is why we have established Macro Vision School.
                    </p>

                    <p className="mb-20">
                      At Macro Vision School, we have a legacy of excellence in education. But we are not content with just that.
                    </p>

                    <p className="mb-20">
                      We believe that every child has the potential to excel. And it is our mission to nurture that potential.
                    </p>

                    <p className="mb-20">
                      At Macro Vision School, we do not just aim for excellence, we demand it.
                    </p>

                    <p className="mb-20">
                      As Dr. Abdul Kalam once said, "I have three visions for India, Freedom, Development and Strength.".
                    </p>

                    <p>
                      <em>
                        Warmest Regards,<br />
                        Vandana Patel <br />Academic Mentor/Director<br />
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
export default Academicmentordesk;