import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const images = [
  { src: "/assets/DSC03451.jpeg", category: "Campus" },
  { src: "/assets/DSC03546.jpeg", category: "Classroom" },
  { src: "/assets/DSC03488.jpeg", category: "Sports" },
  { src: "assets/IMG_8292.JPG", category: "Events" },
  { src: "assets/IMG_2995.JPG", category: "Labs" },
 
];

const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <div className="gallery-area py-120">
      <div className="container">

        {/* HEADING */}
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <div className="site-heading text-center">
              <h2 className="site-title">
                Our Photo <span>Gallery</span>
              </h2>
            </div>
          </div>
        </div>

        {/* GALLERY GRID */}
        <div className="row">
          {images.map((img, i) => (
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
                 <a href="/event"> <div className="gallery-overlay">
                    <h5>{img.category}</h5>
                    
                  </div></a>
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
            slides={images}
          />
        )}

      </div>
    </div>
  );
};

export default Gallery;