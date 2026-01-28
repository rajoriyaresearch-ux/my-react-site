import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

/* ---------------- ACADEMIC DOMAINS ---------------- */
const domains = [
  {
    title: "Board Exam Excellence",
    icon: "bi-journal-text",
    points: [
      "Deep conceptual clarity",
      "Strong analytical & writing skills",
      "Confident CBSE Board preparation",
    ],
    color: "blue",
  },
  {
    title: "Competitive Exam Readiness",
    icon: "bi-trophy",
    points: [
      "IIT-JEE & NEET integrated preparation",
      "CA Foundation readiness",
      "Regular mock tests & mentoring",
    ],
    color: "green",
  },
  {
    title: "Science & Logical Learning",
    icon: "bi-beaker",
    points: [
      "Advanced Science & Mathematics",
      "Logical reasoning & problem solving",
      "Continuation of VMAT & AI learning",
    ],
    color: "pink",
  },
  {
    title: "Current Affairs & Communication",
    icon: "bi-newspaper",
    points: [
      "Daily newspaper reading",
      "National & global issue discussions",
      "Vocabulary & critical thinking growth",
    ],
    color: "purple",
  },
  {
    title: "Holistic Student Development",
    icon: "bi-person-check",
    points: [
      "Confidence & discipline",
      "Digital wisdom & AI readiness",
      "Physical fitness & balance",
    ],
    color: "orange",
  },
];

const Holidaylist = () => {
  return (
    <>
      <Header />

      {/* ================= HERO SECTION ================= */}
      <section className="playgroup-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="left-content">
              <h1 className="title">Secondary & Senior Secondary Programme</h1>
              <p className="subtitle">
                Grades 9–12 | Boards + Competitive Exams, Together
                <br /><br />
                At Macro Vision School, students do not need external coaching.
                We integrate Board preparation and Competitive Exam training
                within school hours, saving time and reducing stress.
              </p>

              <div className="info-icons">
                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-book"></i>
                  </div>
                  <p className="iconame">Grades<br />9–12</p>
                </div>

                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-mortarboard"></i>
                  </div>
                  <p className="iconame">Boards +<br />Competitive</p>
                </div>

                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-clock"></i>
                  </div>
                  <p className="iconame">No Extra<br />Coaching</p>
                </div>
              </div>
            </div>

            <div className="form-card">
              <img src="assets/1000133186_164df87ba54ea661ab10d06e9eb62ef2-27_10_2024, 16_12_35.jpg" alt="Secondary School" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= GRADES 9–10 ================= */}
      <section className="why-fit-section">
        <div className="container">
          <h2 className="why-fit-title">
            📚 Grades 9–10 (CBSE Board Foundation)
          </h2>

          <div className="why-fit-content">
            <p>✔ Deep conceptual clarity in all subjects</p>
            <p>✔ Strong analytical & structured writing skills</p>
            <p>✔ Confident preparation for CBSE Board exams</p>
            <p>✔ Continued learning through VMAT, AI & logical reasoning</p>
          </div>
        </div>
      </section>

      {/* ================= GRADES 11–12 ================= */}
      <section className="holistic-section">
        <div className="container">
          <h2 className="holistic-title">
            🎓 Grades 11–12 – Integrated Competitive Exam Preparation
          </h2>
          <p className="holistic-subtitle">
            Board excellence with focused competitive exam training
          </p>

          <div className="holistic-grid">
            <div className="holistic-card blue">
              <div className="icon-wrap">
                <i className="bi bi-calculator"></i>
              </div>
              <h4>Science – Mathematics Stream</h4>
              <ul>
                <li>IIT-JEE focused preparation</li>
                <li>Advanced Mathematics & Physics</li>
                <li>Problem-solving mastery</li>
              </ul>
            </div>

            <div className="holistic-card green">
              <div className="icon-wrap">
                <i className="bi bi-heart-pulse"></i>
              </div>
              <h4>Science – Biology Stream</h4>
              <ul>
                <li>NEET focused preparation</li>
                <li>Strong Biology & Chemistry concepts</li>
                <li>Exam-oriented practice</li>
              </ul>
            </div>

            <div className="holistic-card purple">
              <div className="icon-wrap">
                <i className="bi bi-briefcase"></i>
              </div>
              <h4>Commerce Stream</h4>
              <ul>
                <li>CA Foundation preparation</li>
                <li>Accounts, Economics & Business Studies</li>
                <li>Strong financial literacy</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= KEY FEATURES ================= */}
      <section className="dev360-alt">
        <div className="container">
          <h2 className="dev360-alt-title">🚀 Key Features</h2>

          <div className="dev360-alt-layout">
            

            <div className="dev360-alt-items">
              <div className="dev360-box">
                <i className="bi bi-check-circle"></i>
                <h4>Integrated Coaching</h4>
                <p>Competitive exam prep within school hours</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-x-circle"></i>
                <h4>No Extra Coaching</h4>
                <p>Saves time, energy & family resources</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-book-half"></i>
                <h4>NCERT-Based Learning</h4>
                <p>Blended teaching with exam focus</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-clipboard-check"></i>
                <h4>Tests & Mentoring</h4>
                <p>Regular tests, mock exams & guidance</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-arrow-repeat"></i>
                <h4>Balanced Approach</h4>
                <p>Boards + Competitive exams together</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LEARNING OUTCOMES ================= */}
      <section className="holistic-section">
        <div className="container">
          <h2 className="holistic-title">⭐ Outcomes by Grade 12</h2>

          <div className="holistic-grid">
            {domains.map((item, index) => (
              <div className={`holistic-card ${item.color}`} key={index}>
                <div className="icon-wrap">
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <h4>{item.title}</h4>
                <ul>
                  {item.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="why-fit-section">
        <div className="container">
          <h2 className="why-fit-title">
            Prepare for Boards & Competitive Exams — Together
          </h2>

          <div className="why-fit-content">
            <p>✔ Board-ready and competition-ready students</p>
            <p>✔ Logical, analytical & confident learners</p>
            <p>✔ Digitally wise and AI-ready graduates</p>
            <p>✔ Physically fit and disciplined individuals</p>
          </div>

          <div className="why-fit-cta">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScLQSljj326-HTgK4cUpWvuU2dBtFFnxat8_32Kdo8FqP2gNg/viewform"><button className="cta-btn">
              APPLY FOR ADMISSION – GRADES 9–12 →
            </button></a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Holidaylist;
