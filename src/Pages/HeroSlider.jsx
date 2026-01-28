import React from 'react';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import './HeroSlider.css'; // Custom styles

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      image: 'assets/img/slider/slider-1.webp',
      title: 'Learning Today,',
      subtitle: 'Leading Tomorrow'
    },
    {
      id: 2,
      image: 'assets/IMG_6407.JPG',
      title: 'Preparation for Competitive',
      subtitle: 'Exams with CBSE curriculum'
    },
    {
      id: 3,
      image: 'assets/img/slider/slider-3.webp',
      title: "Preparing Young Minds For",
      subtitle: "Tomorrow's Challenges"
    }
  ];

  return (
    <div className="hero-carousel-wrapper">
      <OwlCarousel
        className="owl-theme hero-slider"
        loop
        margin={0}
        nav
        items={1}
        dots={false}
        autoplay
        autoplayTimeout={5000}
        navText={[
          '<span class="custom-owl-nav owl-prev"><i class="fas fa-arrow-left"></i></span>',
          '<span class="custom-owl-nav owl-next"><i class="fas fa-arrow-right"></i></span>'
        ]}
      >
        {slides.map((slide) => (
          <div
            className="hero-slide"
            key={slide.id}
            style={{
              backgroundImage: `url(${slide.image})`
            }}
          >
            <div className="container">
              <div className="hero-content text-center">
                <h1 className="hero-title">
                  {slide.title} <br />
                  <span>{slide.subtitle}</span>
                </h1>
                <div className="hero-buttons">
                  <a href="About" className="theme-btn">ABOUT MORE →</a>
                  <a href="About" className="theme-btn theme-btn2">LEARN MORE →</a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </OwlCarousel>
    </div>
  );
};

export default HeroSlider;
