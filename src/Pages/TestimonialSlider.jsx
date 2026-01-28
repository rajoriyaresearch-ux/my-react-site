// src/components/TestimonialSlider.jsx
import React from 'react';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import './TestimonialSlider.css'; // Create for your custom styles

const testimonials = [
  {
    author: "Mr. & Mrs. Agrawal",
    role: "Parents",
    quote:
      "My kid studies in Class 8 at Macro Vision School Khandwa. Great school - very clean, with all amenities, feels like a resort within a school...",
  },
  {
    author: "Ms. Sankhla",
    role: "Parent",
    quote:
      "Very supportive and cordial staff and teachers. Lots of respect for parents. Good scope for sports...",
  },
  {
    author: "Ms. Neetu Pandey",
    role: "Parent",
    quote:
      "It’s one of the well-balanced schools for kids in Khandwa where the curriculum is not just targeted for studies but overall growth...",
  },
  {
    author: "Mr. & Mrs. Vawhal",
    role: "Parent",
    quote:
      "Very good school. I made a lot of progress in the first year itself. My kids showed improvement in reading and studies...",
  },
];

const TestimonialSlider = () => {
  return (
    <div className="testimonial-area ts-bg pt-80 pb-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <div className="site-heading text-center">

              <h2 className="site-title text-white">
                What Parents Say
              </h2>
            </div>
          </div>
        </div>

        <OwlCarousel
          className="testimonial-slider owl-theme"
          loop
          margin={30}
          items={1}
          nav={false}
          dots={true}
          autoplay
          autoplayTimeout={5000}
        >
          {testimonials.map((item, index) => (
            <div className="testimonial-item" key={index}>
              <div className="testimonial-rate">
                {[...Array(5)].map((_, i) => (
                  <i className="fas fa-star" key={i}></i>
                ))}
              </div>
              <div className="testimonial-quote">
                <p>{item.quote}</p>
              </div>
              <div className="testimonial-content">
                <div className="testimonial-author-info">
                  <h4>{item.author}</h4>
                  <p>{item.role}</p>
                </div>
              </div>

            </div>
          ))}
        </OwlCarousel>
      </div>
    </div>
  );
};

export default TestimonialSlider;
