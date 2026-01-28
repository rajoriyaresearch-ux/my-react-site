import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";



const images = [
  { src: "assets/IMG_8233.JPG", category: "Sports" },
  { src: "assets/IMG_6407.JPG", category: "Sports" },

  { src: "assets/IMG_6333 2.JPG", category: "Sports" },
  { src: "assets/IMG_3187.JPG", category: "Sports" },
  { src: "assets/IMG_3134.JPG", category: "Sports" },

  { src: "assets/IMG_3111.JPG", category: "Sports" },
  { src: "assets/IMG_8292.JPG", category: "Events" },

  { src: "assets/IMG_8293.JPG", category: "Events" },
  { src: "assets/IMG_8296.JPG", category: "Events" },
  { src: "assets/IMG_8303.JPG", category: "Events" },

  { src: "assets/IMG_8299.JPG", category: "Events" },
  { src: "assets/IMG_8294.JPG", category: "Events" },

  { src: "/assets/img/gallery/01.jpg", category: "Campus" },
  { src: "/assets/img/gallery/02.jpg", category: "Campus" },
  { src: "/assets/img/gallery/03.jpg", category: "Events" },
  { src: "/assets/img/gallery/04.jpg", category: "Events" },
  { src: "/assets/img/gallery/05.jpg", category: "Campus" },
  { src: "/assets/img/gallery/06.jpg", category: "Campus" },
  { src: "/assets/img/gallery/8.jpg", category: "Events" },
  { src: "/assets/img/gallery/9.jpg", category: "Events" },
  { src: "/assets/img/gallery/10.jpg", category: "Events" },
  { src: "/assets/img/gallery/11.jpg", category: "Events" },
  { src: "/assets/img/gallery/12.jpg", category: "Events" },
  { src: "/assets/img/gallery/13.jpg", category: "Events" },
  { src: "/assets/img/gallery/14.jpg", category: "Events" },
  { src: "/assets/img/gallery/15.jpg", category: "Events" },
  { src: "/assets/img/gallery/16.jpg", category: "Events" },
  { src: "assets/IMG_2936.JPG", category: "Labs" },
  { src: "assets/IMG_2984.JPG", category: "Labs" },
  
  { src: "assets/IMG_3009.JPG", category: "Labs" },
 { src: "assets/IMG_4710.jpg", category: "Labs" },
 { src: "assets/IMG_9489.jpg", category: "Labs" },
 { src: "assets/IMG_9490.jpg", category: "Labs" },
 { src: "assets/DSC03548.jpg", category: "Classroom" },
 { src: "assets/DSC08806.jpg", category: "Classroom" },
 { src: "assets/IMG_6350.JPG", category: "Classroom" },
];

const categories = ["All", "Campus", "Classroom", "Sports", "Events", "Labs"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <div className="gallery-area py-120">
      <div className="container">

        {/* HEADING */}
        <div className="row mb-4">
          <div className="col-lg-6 mx-auto text-center">
            <h2 className="site-title">
              Our Photo <span>Gallery</span>
            </h2>
          </div>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="text-center mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn mx-1 ${
                activeCategory === cat ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GALLERY GRID */}
        <div className="row">
          {filteredImages.map((img, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div
                className="gallery-item"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
              >
                <div className="gallery-img">
                  <img
                    src={img.src}
                    alt={img.category}
                    className="img-fluid"
                  />

                  {/* OVERLAY */}
                  <div className="gallery-overlay">
                    <h5>{img.category}</h5>
                    <span>
                      <i className="fal fa-plus"></i>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LIGHTBOX */}
        {open && (
          <Lightbox
            open={open}
            close={() => setOpen(false)}
            index={index}
            slides={filteredImages}
          />
        )}
      </div>
    </div>
  );
};

export default Gallery;