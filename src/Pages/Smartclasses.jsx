import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Smartclasses = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">SMART CLASSES</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">SMART CLASSES</li>
          </ul>
        </div>
      </div>
       <div className="campus-tour pt-120 pb-80">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content Section */}
          <div className="col-lg-6">
            <div className="content-info wow fadeInUp" data-wow-delay=".25s">
              <div className="site-heading mb-3"></div>

              <p className="content-text">
                <strong>Interactive Flat Panels at MVS</strong>
              </p>

              <p className="content-text">
                A cutting-edge technology that enhances classroom interaction, engagement, and learning outcomes, creating a dynamic and immersive learning environment.
              </p>

              <ol className="content-list mt-2">
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Interactive Learning</strong>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Empowering Learning with Interactive Flat Panels</strong>
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>A New Dimension to Learning: Flat Panels at MVS</strong>
                </li>
              </ol>

              <p className="mt-20">
                Macro Vision School is committed to providing an engaging and modern learning environment for all our students. To enhance understanding and foster interactive learning, we have updated our classrooms with state-of-the-art Interactive Flat Panels from Nursery to Class 12.
              </p>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="col-lg-6">
            <div className="content-img wow fadeInRight" data-wow-delay=".25s">
              <img src="assets/img/campus-tour/smart.jpg" alt="Interactive Flat Panel at MVS" />
            </div>
          </div>
        </div>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Smartclasses;