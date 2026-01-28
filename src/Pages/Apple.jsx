import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Apple = () => {
  const features = [
    {
      icon: "bi-tablet",
      number: "1000+",
      title: "iPads",
      description: "Devices empowering students with cutting-edge learning tools"
    },
    {
      icon: "bi-display",
      number: "100+",
      title: "iMacs",
      description: "Powerful workstations in our state-of-the-art lab"
    },
    {
      icon: "bi-wifi",
      number: "100 Mbps",
      title: "Wi-Fi Speed",
      description: "Ultra-fast connectivity enabling seamless digital learning"
    },
    {
      icon: "bi-award",
      title: "Apple Distinguished",
      description: "One of the few schools in India with this prestigious recognition"
    }
  ];

  const benefits = [
    {
      icon: "bi-mortarboard",
      title: "Competitive Exam Success",
      description: "Enhanced preparation for IIT, NEET, and medical entrance exams through technology-enabled learning"
    },
    {
      icon: "bi-lightbulb",
      title: "Creative Innovation",
      description: "Sparking creativity and critical thinking through interactive digital tools and applications"
    },
    {
      icon: "bi-people",
      title: "Collaborative Learning",
      description: "Fostering teamwork and collaboration with shared digital workspaces and projects"
    },
    {
      icon: "bi-graph-up",
      title: "Future-Ready Skills",
      description: "Preparing students for the technological revolution with hands-on digital literacy"
    }
  ];

  return (
    <>
      <Header />

      {/* BREADCRUMB */}
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">Apple Distinguished School</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Apple Distinguished School</li>
          </ul>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="apple-hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="apple-hero-content">
                <div className="apple-badge">
                  <i className="bi bi-apple"></i> APPLE DISTINGUISHED SCHOOL
                </div>
                <h1 className="apple-hero-title">
                  Pioneering <span>Digital Education</span> in India
                </h1>
                <p className="apple-hero-text">
                  Since 2022, Macro Vision School has been at the forefront of educational innovation,
                  integrating Apple technology to create an unparalleled learning experience. We're proud
                  to be one of the select few schools in India recognized as an Apple Distinguished School.
                </p>
                <div className="apple-year-badge">
                  <span className="year">2022</span>
                  <span className="label">Year of Integration</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="apple-hero-img">
                <img src="assets/img/campus-tour/apple.jpg" alt="Apple Technology at MVS" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section className="apple-stats-section">
        <div className="container">
          <div className="stats-grid">
            {features.map((feature, index) => (
              <div className="stat-card" key={index}>
                <div className="stat-icon">
                  <i className={`bi ${feature.icon}`}></i>
                </div>
                {feature.number && <h2 className="stat-number">{feature.number}</h2>}
                <h4 className="stat-title">{feature.title}</h4>
                <p className="stat-desc">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* iPAD INTEGRATION SECTION */}
      <section className="apple-ipad-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 order-lg-2">
              <div className="ipad-content">
                <span className="section-badge">
                  <i className="bi bi-tablet"></i> iPAD INTEGRATION
                </span>
                <h2 className="section-heading">
                  Empowering 1000+ Students with iPads
                </h2>
                <p className="section-text">
                  Our decision to introduce Apple iPads to our students in 2022 marked a defining
                  moment in our institution's history. With over 1000 iPads in our arsenal, we have
                  empowered our students with efficient learning tools that prepare them for the
                  technological revolution.
                </p>
                <div className="highlight-box">
                  <i className="bi bi-star-fill"></i>
                  <p>
                    Macro Vision School is proud to be one of the few schools in India implementing
                    Apple iPads as a core component of our educational approach, significantly boosting
                    students' prospects for success in competitive exams.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div className="section-img">
                <img src="assets/img/campus-tour/apple.jpg" alt="iPad Learning" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* iMAC LAB SECTION */}
      <section className="apple-imac-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="imac-content">
                <span className="section-badge">
                  <i className="bi bi-display"></i> iMAC LAB
                </span>
                <h2 className="section-heading">
                  Visionary Learning with Apple Technology
                </h2>
                <p className="section-text">
                  Our Apple iMac Lab, fully equipped with super-fast 100 Mbps Wi-Fi and over 100 iMacs,
                  creates a vibrant learning environment. This infusion of technology sparks creativity,
                  collaboration, and critical thinking among our students.
                </p>
                <p className="section-text">
                  Our educators utilize these powerful tools to deliver interactive and engaging lessons
                  that cater to the diverse learning styles of our students, making education more
                  personalized and effective.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="section-img">
                <img src="assets/img/campus-tour/apple1.jpg" alt="iMac Lab" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="apple-benefits-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="benefits-title">Transforming Education Through Technology</h2>
            <p className="benefits-subtitle">
              Discover how Apple technology enhances every aspect of learning at MVS
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div className="benefit-card" key={index}>
                <div className="benefit-icon">
                  <i className={`bi ${benefit.icon}`}></i>
                </div>
                <h4>{benefit.title}</h4>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
export default Apple;