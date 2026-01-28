import React from 'react';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import HeroSlider from './HeroSlider';
import Header from './Header';
import Footer from './Footer';
import TestimonialSlider from './TestimonialSlider';
import Gallery from './Gallery';



const Home = () => {
  return (
    <>
      <Header />

      <main className="main">
        <div>
      <HeroSlider />
    </div>
           <div className="about-area py-120">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="about-left wow fadeInLeft" data-wow-delay=".25s">
                <div className="about-img">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <img
                        className="img-1"
                        src="assets/IMG_4712.jpg"
                        alt="About Image"
                        width="266"
                        height="399"
                      />
                     
                    </div>
                    <div className="col-md-6">
                      <img className="img-2" src="assets/DSC09371.jpg" alt="About 2" />
                      <img className="img-3 mt-4" src="assets/DSC03558.jpg" alt="About 3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-right wow fadeInRight" data-wow-delay=".25s">
                <div className="site-heading mb-3">
                  <h2 className="site-title">
                    Welcome to <span>Macro Vision School</span> Khandwa
                  </h2>
                </div>
                <p className="about-text">
                  Welcome to Macro Vision School, Khandwa, where dreams come true. Our goal is to
                  be the premier educational institution in Khandwa, setting trends as one of the
                  first fully integrated schools in the region. Affiliated with the CBSE Board (Aff.
                  No. 1031207), the Late Risal Kaur Devi Educational and Charitable Society runs the
                  school.
                </p>
                <p className="about-text">
                  Spread over 12 acres, Macro Vision School offers a fresh, expansive environment for
                  holistic development, helping children become accomplished, confident individuals
                  ready to lead bright futures. We believe in nurturing each child's unique
                  potential, adopting a multi-intelligence approach to cater to their individuality.
                  Our mission is to shape responsible global citizens with strong values ready to
                  face life's challenges confidently.
                </p>

                <div className="about-bottom">
                  <a href="About" className="theme-btn">
                    Discover More<i className="fas fa-arrow-right-long"></i>
                  </a>
                  <div className="about-phone">
                    <div className="icon">
                      <i className="fal fa-headset"></i>
                    </div>
                    <div className="number">
                      <span>Call Now</span>
                      <h6>
                        <a href="#">95160-80444, 95160-80555</a>
                      </h6>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
       <div className="choose-area pt-80 pb-80">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="choose-content wow fadeInUp" data-wow-delay=".25s">
                            <div className="choose-content-info">
                                <div className="site-heading mb-0">
                                    <span className="site-title-tagline"><i className="far fa-book-open-reader"></i> Why Choose Us</span>
                                    <h2 className="site-title text-white mb-10">We Are Expert & <span>Do Our Best</span> For Your Goal</h2>

                                </div>
                                <div className="choose-content-wrap">
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <div className="choose-item">
                                                <div className="choose-item-icon">
                                                    <img src="assets/img/icon/teacher-2.svg" />
                                                </div>
                                                <div className="choose-item-info">
                                                    <h4>Academic Excellence</h4>
                                                    <p>Academic excellence comes in many variations, tailored to diverse paths of learning.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="choose-item">
                                                <div className="choose-item-icon">
                                                    <img src="assets/img/icon/course-material.svg" />
                                                </div>
                                                <div className="choose-item-info">
                                                    <h4>Qualified Educators</h4>
                                                    <p>Qualified educators inspire minds, nurture talents, and shape the leaders of tomorrow.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="choose-item">
                                                <div className="choose-item-icon">
                                                    <img src="assets/img/icon/online-course.svg" />
                                                </div>
                                                <div className="choose-item-info">
                                                    <h4>Environment-Friendly Infrastructure</h4>
                                                    <p>Environment-friendly infrastructure paves the way for a sustainable and greener future.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="choose-item">
                                                <div className="choose-item-icon">
                                                    <img src="assets/img/icon/money.svg" />
                                                </div>
                                                <div className="choose-item-info">
                                                    <h4>Techno-savvy Schooling</h4>
                                                    <p>Empowering students with futuristic tools, techno-savvy schooling redefines learning.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="choose-img wow fadeInRight" data-wow-delay=".25s">
                            <img src="assets/new.jpg" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
         <Gallery />
      <div className="cta-area-new">
  <div className="container">
    <div className="row align-items-center">

      {/* LEFT CONTENT */}
      <div className="col-lg-7">
        <div className="cta-content-new">
          <span className="cta-badge">Admissions Open 2026–27</span>

          <h1>
            Your Child’s <span>Journey to Excellence</span> Starts Here
          </h1>

          <p>
            At Macro Vision School, we combine strong academics, innovative
            teaching, eco-friendly infrastructure, and technology-enabled
            learning to nurture confident, future-ready learners.
          </p>

          <ul className="cta-points">
            <li>✔ CBSE Curriculum with Competitive Exam Focus</li>
            <li>✔ Smart Classrooms & Digital Learning</li>
            <li>✔ Sports, Arts & Holistic Development</li>
          </ul>

          <div className="cta-actions">
            <button
              className="btn btn-warning btn-lg"
              data-bs-toggle="modal"
              data-bs-target="#admissionModal"
            >
              Admission Enquiry
            </button>

            <a href="Admissions" className="btn btn-outline-light btn-lg">
              Download Brochure
            </a>
          </div>
        </div>
      </div>

      {/* RIGHT VISUAL */}
      <div className="col-lg-5 d-none d-lg-block">
        <div className="cta-image">
          <img
            src="assets/img/gallery/webp/01.webp"
            alt="Macro Vision School Campus"
          />
        </div>
      </div>

    </div>
  </div>
</div>


<TestimonialSlider />

 <Footer />
       
      </main>
    </>
  );
};

export default Home;
