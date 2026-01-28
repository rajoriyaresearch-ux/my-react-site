import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Auditorium = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">JUNIOR AUDITORIUM</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">JUNIOR AUDITORIUM</li>
          </ul>
        </div>
      </div>
      <div className="campus-tour pt-120 pb-80">
      <div className="container">
        <div className="row align-items-center">
          {/* Text Content */}
          <div className="col-lg-6">
            <div className="content-info wow fadeInUp" data-wow-delay=".25s">
              <div className="site-heading mb-3"></div>

              <p className="content-text">
                <strong>Multi-Purpose Junior Auditoriums at MVS</strong>
              </p>

              <p className="content-text">
                At Macro Vision School, our junior auditoriums enhance the educational experience for students and parents alike.
              </p>

              <ol className="content-list mt-2">
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Venues for Activities:</strong> These versatile spaces host performances, presentations, and competitions, equipped with modern audio-visual technology to elevate each event.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Parenting Workshops:</strong> We support strong school-parent partnerships by using our auditoriums for workshops led by experts, providing valuable insights for parents.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Comfortable Environment:</strong> Designed for accessibility and engagement, our auditoriums feature comfortable seating and optimal acoustics for an excellent experience for all attendees.
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>{' '}
                  <strong>Community Engagement:</strong> Integral to our community efforts, the auditoriums host events that unite students, parents, and faculty, fostering collaboration and belonging.
                </li>
              </ol>

              <p className="mt-20">
                At MVS, our junior auditoriums facilitate educational and extracurricular activities while strengthening the school-family bond. We invite everyone to join the vibrant events held in these spaces!
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="col-lg-6">
            <div className="content-img wow fadeInRight" data-wow-delay=".25s">
              <img src="assets/img/campus-tour/audi.jpg" alt="Junior Auditorium" />
            </div>
          </div>
        </div>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Auditorium;