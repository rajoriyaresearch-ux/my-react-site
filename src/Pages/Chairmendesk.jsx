import React from 'react';
import Header from './Header';
import Footer from './Footer';


const Chairmendesk = () => {
  return (
    <>
      <Header />

      {/* Breadcrumb */}
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Chairman's Desk</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Chairman's Desk</li>
          </ul>
        </div>
      </div>

      {/* Chairman Section */}
      <div className="department-single-area py-120">
        <div className="container">
          <div className="department-single-wrapper">
            <div className="row">
              {/* Sidebar */}
              <div className="col-xl-4 col-lg-4">
                <div className="department-sidebar">
                  <div className="widget category">
                    <h4 className="widget-title">Chairman's Desk</h4>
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
                  <div className="text-center mb-4">
                    <img src="assets/img/dir.jpeg" alt="Chairman" style={{ maxWidth: '100%', height: 'auto' }} />
                  </div>
                  <p className="mb-20">
                    Macro Vision School, Khandwa, is guided by a philosophy that places human values, responsibility, and purposeful education at its core. The institution believes that meaningful learning occurs in an environment where relationships are built on trust, respect, and a shared commitment. The school community functions as an extended family, where educators and staff work collectively, supporting one another with the same care and accountability that underpin strong families.
                  </p>
                  <p className="mb-20">
                    A defining principle of the school is deep respect for time. Time is regarded as one of the most precious forces in existence—almost sacred in its importance—because every moment shapes thought, character, and direction. The school honours the time entrusted by students, parents, and staff by ensuring that learning, guidance, and engagement are carried out with intention, discipline, and sincerity.
                  </p>
                  <p className="mb-20">
                   Education at Macro Vision School is viewed as a long-term journey rather than a race. Growth is nurtured through patience, consistency, and meaningful experiences. Students are encouraged to develop awareness, responsibility, and purpose, while educators collaborate closely to ensure continuity, care, and balance in every learner’s development.
                  </p>
                  <p className="mb-20">
                    The school provides a safe, inclusive, and values-driven environment where intellectual growth, creativity, emotional well-being, and ethical understanding are given equal importance. Collaboration is prioritised over competition, respect over comparison, and integrity over short-term achievement. The focus remains on shaping individuals who value time, relationships, and responsibility in their personal and social lives.
                  </p>
                  <p>Families are invited to experience the ethos of Macro Vision School, Khandwa—an institution rooted in respect for time, unity in purpose, and education grounded in humanity. Through collective effort and shared values, the school continues its journey of nurturing thoughtful, balanced, and responsible individuals for the future.</p>
                  <p><em>With warmest regards,<br />
                    Mr. Anand Prakash Chouksey <br />Chairman<br />
                    Macro Vision School, Khandwa</em></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Chairmendesk;
