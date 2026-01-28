import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Artisticarea = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Artistic Area</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Artistic Area</li>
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
                <strong>Nurturing Creativity at MVS: Dance, Music, Art & Craft, Drama</strong>
              </p>

              <p className="content-text">
                At Macro Vision School, we believe in the holistic development of students, and the arts play a vital role in fostering creativity, expression, and cultural understanding. Our comprehensive arts programs, including dance, music, and art & craft, provide students with a platform to explore their artistic talents and grow emotionally, socially, and intellectually.
              </p>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="col-lg-6">
            <div className="content-img wow fadeInRight" data-wow-delay=".25s">
              <img src="assets/img/campus-tour/area.jpg" alt="Creative Activities at MVS" />
            </div>
          </div>
        </div>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Artisticarea;