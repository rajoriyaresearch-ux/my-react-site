import React from 'react';
import Header from './Header';
import Footer from './Footer';


function About() {
  return (
    <>
      <Header />

      {/* Breadcrumb Section */}
      <div
        className="site-breadcrumb"
        style={{ background: 'url(assets/img/breadcrumb/01.jpg)' }}
      >
        <div className="container">
          <h2 className="breadcrumb-title">About Us</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">About Us</li>
          </ul>
        </div>
      </div>

      {/* About Content Section */}
      <div className="department-single-area py-120">
        <div className="container">
          <div className="department-single-wrapper">
            <div className="row">
              {/* Sidebar */}
              <div className="col-xl-4 col-lg-4">
                <div className="department-sidebar">
                  <div className="widget category">
                    <h4 className="widget-title">About Us</h4>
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
                  <h3 className="mb-20">OUR VISION</h3>
                  <p>To be a centre of excellence that transforms young minds into confident, compassionate, and innovative leaders who shape a better world as exemplary global citizens.</p>

                  <br />
                  <h3 className="mb-3">OUR MISSION</h3>
                  <p className="mb-20">
                   We strive to shape ethical passionate and visionary individuals who, with confidence and dedication, transform society – empowered by modern technology and guided by expert mentors.
                  </p>

                  <h3 className="mb-20">OUR CORE VALUES:</h3>
                  <p className="mb-20"><b>Respect for Time :</b> Valuing Time
Actively Managing and honouring every moment</p>
                  <p className="mb-20"><b>Excellence & Refinement :</b> Striving for Excellence
Continuously improving and bringing out the best.</p>
                  <p className="mb-20"><b>Humility :</b> Practicing Humility
Leading with respect and a humble heart.</p>
                  <p className="mb-20"><b>Inclusiveness :</b> Fostering Inclusion
Creating space where everyone feels valued.</p>
                  <p className="mb-20"><b>Integrity :</b> Living with Integrity
Being honest, ethical, and true to values</p>

                  <h3 className="mb-3">OUR PHILOSOPHY</h3>
                  <p className="mb-20"><b>Academic Challenge:</b> MVS offers an education that emphasizes academic rigour, equipping students with the skills and knowledge necessary for success in university studies.</p>
                  <p className="mb-20"><b>Community Harmony:</b> MVS fosters a stable, nurturing environment that resembles a family setting, where students benefit from the mentorship and guidance of our dedicated faculty. Our educators are committed to ensuring a high-quality educational experience for all students.</p>
                  <p className="mb-20"><b>Balanced Program:</b> MVS provides a well-rounded curriculum that includes a mix of academic courses, sports, recreational activities, and cultural exploration.</p>
                  <p className="mb-20"><b>International Understanding:</b> MVS cultivates a dynamic learning environment that encourages students to develop into informed and engaged global citizens.</p>
                  <p className="mb-20"><b>Partnership with Parents:</b> MVS recognizes the crucial role that parental involvement plays in the success of our students. We actively encourage parents to engage in their children's educational journey.</p>

                  <h3 className="mb-3">CURRICULUM HIGHLIGHTS</h3>
                  <p className="mb-20">
                    Our School adheres closely to the syllabus established by the Central Board of Secondary Education (CBSE) and follows the guidelines provided by the National Council of Educational Research and Training (NCERT). The medium of instruction is English. To foster comprehensive personality development in our students, we incorporate games, sports, and various social and cultural programs as part of our regular school activities. Additionally, music, dance, arts, crafts, and other socially beneficial and productive endeavours, alongside work experience, are integral components of our school curriculum.
                  </p>
                  <p className="mb-20">
                    We are also an Apple Distinguished School. All our classes from Grade 3 use iPads in everyday classroom learning. All classes are equipped with Interactive Flat Panels for advanced and technologically sound learning.
                  </p>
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

export default About;
