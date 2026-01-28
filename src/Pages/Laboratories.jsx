import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Laboratories = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">LABORATORIES</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">LABORATORIES</li>
          </ul>
        </div>
      </div>
      <div className="campus-tour pt-120 pb-80">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Column - Content */}
          <div className="col-lg-6">
            <div className="content-info wow fadeInUp" data-wow-delay=".25s">
              <div className="site-heading mb-3"></div>

              <p className="content-text">
                <strong>Laboratories at Macro Vision School (MVS)</strong>
              </p>

              <p className="content-text">
                At Macro Vision School, we prioritize hands-on learning and practical experiences in our science and mathematics labs, adhering to CBSE guidelines. Our labs foster curiosity, creativity, and a deeper understanding of concepts through experiential learning.
              </p>

              <ol className="content-list mt-2">
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Composite Lab:</strong> The Composite Lab at MVS integrates various scientific disciplines, providing an interdisciplinary approach to learning.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Maths Lab:</strong> The Maths Lab provides a dedicated space for students to explore mathematical concepts through interactive activities and experiments.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Chemistry Lab:</strong> Our Chemistry Lab is designed to provide a safe environment for students to conduct experiments and explore chemical principles.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Physics Lab:</strong> The Physics Lab allows students to explore fundamental principles of physics through practical experimentation.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Biology Lab:</strong> Our Biology Lab serves as a space for exploration and discovery, focusing on living organisms and biological processes.
                </li>
              </ol>
            </div>
          </div>

          {/* Right Column - Images */}
          <div className="col-lg-6">
            <div className="content-img wow fadeInRight" data-wow-delay=".25s">
              <img src="assets/img/campus-tour/lab.jpg" alt="Lab 1" />
            </div>
            <div className="content-img wow fadeInRight" data-wow-delay=".25s">
              <img src="assets/img/campus-tour/lab1.jpg" alt="Lab 2" />
            </div>
          </div>
        </div>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Laboratories;