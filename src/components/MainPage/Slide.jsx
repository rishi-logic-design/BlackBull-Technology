import React from "react";

const Slide = ({ slide }) => {
  return (
    <div className="apple-slide">
      <div className="image-wrapper">
        <img src={slide.image} alt={slide.title} />
      </div>
      <div className="text-wrapper">
        <h2>{slide.title}</h2>
        <p>{slide.description}</p>
      </div>
    </div>
  );
};

export default Slide;
