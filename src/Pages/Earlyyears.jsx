import React, { useRef } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/css/style.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

/* ---------------- IMAGES ---------------- */
const images = [
  "assets/DSC08987.jpg",
  "assets/IMG_6349.JPG",
  "assets/IMG_6347.JPG",
  "assets/DSC03582.jpg",
  "assets/DSC09371.jpg",
  "assets/WhatsApp Image 2025-01-02 at 10.55.07 A.jpg",
  "assets/WhatsApp Image 2025-01-02 at 10.55.08 AM.jpg",
  "assets/WhatsApp Image 2025-01-02 at 10.55.07.jpg",
];

/* ---------------- HOLISTIC DOMAINS ---------------- */
const domains = [
  {
    title: "Intellectual Development",
    icon: "bi-lightbulb",
    points: [
      "Early language, listening & speaking skills",
      "Pre-reading & pre-writing readiness",
      "Numbers, shapes, patterns & comparisons",
    ],
    color: "blue",
  },
  {
    title: "Creative Development",
    icon: "bi-palette",
    points: [
      "Stories, music & movement",
      "Art & craft expression",
      "Imagination & creativity",
    ],
    color: "pink",
  },
  {
    title: "Physical Development",
    icon: "bi-activity",
    points: [
      "Gross & fine motor skills",
      "Structured play & movement",
      "Healthy habits from early age",
    ],
    color: "green",
  },
  {
    title: "Emotional Development",
    icon: "bi-heart",
    points: [
      "Social skills & independence",
      "Emotional confidence",
      "Positive self-expression",
    ],
    color: "purple",
  },
  {
    title: "Sensory Learning",
    icon: "bi-music-note-beamed",
    points: [
      "Hands-on learning through play",
      "Music, rhythm & coordination",
      "Sensory exploration activities",
    ],
    color: "orange",
  },
];

/* ---------------- PROGRAMS ---------------- */
const programs = [
  {
    title: "Nursery",
    age: "3 to 4 years",
    img: "assets/DSC03582.jpg",
    desc: "Discovery and exploration, language development, and foundational skills through play-based learning.",
  },
  {
    title: "Junior KG",
    age: "4 to 5 years",
    img: "assets/DSC09029.jpg",
    desc: "Age-appropriate learning designed to enhance curiosity, communication, and early academic readiness.",
  },
  {
    title: "Senior KG",
    age: "5 to 6 years",
    img: "assets/IMG_4723.jpg",
    desc: "Developing vocabulary, attention span, reading & writing skills to prepare children for primary school.",
  },
];

const Holidaylist = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      <Header />

      {/* ================= HERO SECTION ================= */}
      <section className="playgroup-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="left-content">
              <h1 className="title">Early Years at Macro Vision School</h1>
              <p className="subtitle">
                Nursery to Senior KG | Strong Foundations for Life
                <br /><br />
                Our Early Years Programme focuses on building confidence,
                curiosity, coordination, and communication through play-based
                and activity-based learning, aligned with NEP 2020.
              </p>

              <div className="info-icons">
                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-emoji-smile"></i>
                  </div>
                  <p className="iconame">2–6 years<br />Age Group</p>
                </div>

                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-calendar-event"></i>
                  </div>
                  <p className="iconame">5 Days<br />a Week</p>
                </div>

                <div className="info-item">
                  <div className="icon-circle">
                    <i className="bi bi-clock"></i>
                  </div>
                  <p className="iconame">3–4 Hours<br />Daily</p>
                </div>
              </div>
            </div>

            <div className="form-card">
              <img src="assets/IMG_6350.JPG" alt="Early Years" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMAGE GALLERY ================= */}
      <section className="about-playgroup">
        <div className="container">
          <h2 className="heading">Life at Macro Vision – Early Years</h2>
          <p className="description">
            A glimpse into joyful learning, creativity, and growth at our school.
          </p>

          <Swiper
            modules={[Navigation, Pagination]}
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
                  <img src={img} alt="Macro Vision Activities" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ================= 360 DEVELOPMENT ================= */}
      <section className="dev360-alt">
        <div className="container">
          <h2 className="dev360-alt-title">360° Development</h2>
          <p className="dev360-alt-subtitle">
            Holistic growth through intellectual, physical, emotional, creative,
            and sensory development.
          </p>

          <div className="dev360-alt-layout">
            

            <div className="dev360-alt-items">
              <div className="dev360-box">
                <i className="bi bi-people"></i>
                <h4>Social & Emotional</h4>
                <p>Confidence, empathy & independence</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-chat-dots"></i>
                <h4>Communication</h4>
                <p>Listening, speaking & expression</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-heart-pulse"></i>
                <h4>Physical Health</h4>
                <p>Motor skills & active lifestyle</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-lightbulb"></i>
                <h4>Creativity</h4>
                <p>Imagination & exploration</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-cpu"></i>
                <h4>Brain Development</h4>
                <p>Cognitive & problem-solving skills</p>
              </div>

              <div className="dev360-box">
                <i className="bi bi-person-arms-up"></i>
                <h4>Life Skills</h4>
                <p>Discipline & adaptability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOLISTIC GRID ================= */}
      <section className="holistic-section">
        <div className="container">
          <h2 className="holistic-title">Key Learning Outcomes</h2>
          <p className="holistic-subtitle">
            Nursery to Senior KG
          </p>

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

      {/* ================= OTHER PROGRAMS ================= */}
      <section className="programs-section">
        <div className="container">
          <h2 className="programs-title">Our Early Years Programs</h2>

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

      {/* ================= WHY US ================= */}
      <section className="why-fit-section">
        <div className="container">
          <h2 className="why-fit-title">
            Why Our Early Years Programme?
          </h2>

          <div className="why-fit-content">
            <p>✔ NEP 2020 aligned curriculum</p>
            <p>✔ Safe, nurturing environment</p>
            <p>✔ Strong physical and language foundations</p>
            <p>✔ Focus on posture, coordination & confidence</p>
          </div>

          <div className="why-fit-cta">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScLQSljj326-HTgK4cUpWvuU2dBtFFnxat8_32Kdo8FqP2gNg/viewform"><button className="cta-btn">
              ENROLL YOUR CHILD NOW →
            </button></a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Holidaylist;
