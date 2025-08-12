import React from "react";
import "./ParallaxSection.css";

const ParallaxSection = () => {
  return (
    <div className="parallax">
      <div className="content">
        <h1>Parallax Heading</h1>
        <p>This text stays in place while the background moves slower.</p>
      </div>
    </div>
  );
};

export default ParallaxSection;
