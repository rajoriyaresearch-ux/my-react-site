import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

/* ---------------- IMAGE GALLERY ---------------- */
const images = [
  "assets/IMG_2984.JPG",
  "assets/IMG_2936.JPG",
  "assets/IMG_4710.jpg",
  "assets/IMG_3009.JPG",
];

/* ---------------- LEARNING DOMAINS ---------------- */
const domains = [
  {
    title: "Languages (Hindi & English)",
    icon: "bi-chat-dots",
    points: [
      "Reading, writing, listening & speaking",
      "Logical expression of ideas",
      "Critical thinking through discussions & debates",
    ],
    color: "blue",
  },
  {
    title: "Mathematics",
    icon: "bi-calculator",
    points: [
      "Number sense & logical reasoning",
      "Real-life problem solving",
      "Confidence in mathematical thinking",
    ],
    color: "green",
  },
  {
    title: "Science & EVS",
    icon: "bi-beaker",
    points: [
      "EVS: environment & community (Grades 1–2)",
      "Science: inquiry & experiments (Grades 3–8)",
      "Application-based learning",
    ],
    color: "pink",
  },
  {
    title: "Technology & Digital Skills",
    icon: "bi-laptop",
    points: [
      "iPads from Grade 3 onwards",
      "Presentations & digital projects",
      "Digital safety & ethical usage",
    ],
    color: "purple",
  },
  {
    title: "IT & AI",
    icon: "bi-cpu",
    points: [
      "Coding logic & AI basics",
      "Digital tools & creative projects",
      "Responsible technology usage",
    ],
    color: "orange",
  },
];

/* ---------------- PROGRAM LEVELS ---------------- */
const programs = [
  {
    title: "Primary School",
    age: "Grades 1 to 5",
    img: "assets/IMG_6345.JPG",
    desc: "Strong foundations in literacy, numeracy, science, and reasoning with creativity and curiosity at the core.",
  },
  {
    title: "Middle School",
    age: "Grades 6 to 8",
    img: "assets/DSC03623.jpg",
    desc: "Concept clarity, analytical thinking, early AI exposure, and preparation for higher academic challenges.",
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
              <h1 className="title">Primary & Middle School Programme</h1>
              <p className="subtitle">
                Grades 1–8 | Thinking, Creativity & Concept Clarity
                <br /><br />
                Our Primary and Middle School Programme builds strong academics,
                logical thinking, creativity, and digital wisdom, preparing
                students for advanced learning and future-ready skills.
              </p>

              <div className="info-icons">
                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-book"></i>
                  </div>
                  <p className="iconame">Grades<br />1–8</p>
                </div>

                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-lightbulb"></i>
                  </div>
                  <p className="iconame">Thinking &<br />Reasoning</p>
                </div>

                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-laptop"></i>
                  </div>
                  <p className="iconame">Technology &<br />AI Ready</p>
                </div>
              </div>
            </div>

            <div className="form-card">
              <img src="assets/IMG_2995.JPG" alt="Primary School" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMAGE GALLERY ================= */}
      <section className="about-playgroup">
        <div className="container">
          <h2 className="heading">Life at Macro Vision – Primary & Middle School</h2>
          <p className="description">
            Learning through exploration, experiments, creativity, and technology.
          </p>

          <Swiper
            modules={[Pagination]}
            spaceBetween={30}
            slidesPerView={4}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1 },
              576: { slidesPerView: 2 },
              992: { slidesPerView: 4 },
            }}
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card">
                  <img src={img} alt="School Activities" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ================= 360 DEVELOPMENT ================= */}
      <section className="dev360-alt">
        <div className="container">
          <h2 className="dev360-alt-title">360° Student Development</h2>
          <p className="dev360-alt-subtitle">
            Academics, reasoning, creativity, technology, and values — balanced growth.
          </p>

          <div className="dev360-alt-layout">
           

            <div className="dev360-alt-items">
              <div className="dev360-box">
                <i className="bi bi-chat-dots"></i>
                <h4>Languages</h4>
                <p>Hindi, English & Sanskrit (Grades 6–8)</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-calculator"></i>
                <h4>Mathematics</h4>
                <p>Logic, reasoning & real-life application</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-cpu"></i>
                <h4>VMAT</h4>
                <p>Reasoning & mental ability development</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-beaker"></i>
                <h4>Science & EVS</h4>
                <p>Experiments, inquiry & exploration</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-stars"></i>
                <h4>Astronomy Lab</h4>
                <p>Learning beyond textbooks</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-laptop"></i>
                <h4>Technology</h4>
                <p>iPads, digital projects & AI basics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LEARNING OUTCOMES ================= */}
      <section className="holistic-section">
        <div className="container">
          <h2 className="holistic-title">Key Learning Areas</h2>
          <p className="holistic-subtitle">Grades 1 to 8</p>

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

      {/* ================= PROGRAM LEVELS ================= */}
      <section className="programs-section">
        <div className="container">
          <h2 className="programs-title">Programme Structure</h2>

          <div className="programs-grid">
            {programs.map((p, index) => (
              <div className="program-card" key={index}>
                <div className="program-img">
                  <img src={p.img} alt={p.title} />
                </div>
                <h3>{p.title}</h3>
                <span className="age">{p.age}</span>
                <p>{p.desc}</p>
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="why-fit-section">
        <div className="container">
          <h2 className="why-fit-title">
            Why Choose Our Primary & Middle School?
          </h2>

          <div className="why-fit-content">
            <p>✔ Strong academic foundation</p>
            <p>✔ Reasoning & thinking focus (VMAT)</p>
            <p>✔ Early AI & technology integration</p>
            <p>✔ Astronomy, sports & arts balance</p>
          </div>

          <div className="why-fit-cta">
             <a href="https://docs.google.com/forms/d/e/1FAIpQLScLQSljj326-HTgK4cUpWvuU2dBtFFnxat8_32Kdo8FqP2gNg/viewform"><button className="cta-btn">
              ADMISSIONS OPEN – APPLY NOW →
            </button></a>
          </div>
        </div>
      </section>

      <Footer />
     </>
 );
}
export default Holidaylist;