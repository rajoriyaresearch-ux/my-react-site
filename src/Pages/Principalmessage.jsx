import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Principalmessage = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Principal's Message</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Principal's Message</li>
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
                  <h4 className="widget-title">Principal's Message</h4>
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
                <div className="department-details">
                  <div className="text-center mb-4">
                    <img src="assets/img/p.png" alt="Principal" style={{ maxWidth: '100%', height: 'auto' }} />
                  </div>

                  <p className="mb-20">
                    The primary objective of education is to cultivate intensive and critical thinking skills, as well as to foster intelligence and character development. This holistic approach is considered the ultimate aim of true education. Education serves as the cornerstone of every nation, with the fundamental goal of preparing the youth to become self-educators. It is a lifelong process, with schools playing a vital role in this journey.
                  </p>

                  <p className="mb-20">
                    At Macro Vision School, we take on the responsibility of guiding students towards adulthood with the utmost dedication. Through carefully strategized and scientifically planned steps, we aim to ensure that both students and parents can enjoy and relax during this process of becoming lifelong learners.
                  </p>

                  <p className="mb-20">
                    Our focus lies in bridging the gap between knowledge acquired within school walls and its practical application in the outside world, thus encouraging a holistic development approach. In addition to traditional academic subjects, our curriculum encompasses life skills, critical thinking abilities, entrepreneurial skills, sports, as well as creative and performing arts. Our teaching methodology centres around the student, aimed at capturing their attention, interest, and concentration.
                  </p>

                  <p className="mb-20">
                    Each child is nurtured to recognize and embrace their unique potential, with the necessary support and guidance in place to empower them to make a significant impact. At Macro Vision School, we strive to instil self-confidence in our students, recognizing that it stems from skill development, appreciation, and accountability.
                  </p>

                  <p className="mb-20">
                    Our goal is to equip students with the capability to translate knowledge and attitudes into actionable outcomes. Emphasis is placed on language precision, refined etiquette, cultural appreciation, self-reflection, and performance efficiency.
                  </p>

                  <p className="mb-20">
                    Education encompasses a diverse range of ideas, practices, and behaviours. Schools are envisioned as environments that breathe life into these aspects, providing students with a meaningful sense of purpose. We remain committed to continually enhancing our educational practices to ensure progress and growth on a daily basis.
                  </p>

                  <p>
                    <em>
                      Yours sincerely,<br />
                      Payal Butola <br />Principal<br />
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
export default Principalmessage;