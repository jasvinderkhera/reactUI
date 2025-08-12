import React, { useState, useEffect } from "react";
import "./ParallaxScroll.css";

const ParallaxScroll = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="parallax-container">
      <div
        className="parallax-image"
        style={{ transform: `translateY(${offset * 0.5}px)` }}
      />
      <div className="parallax-content">
        <h1>Dynamic Parallax</h1>
        <p>Moves smoothly with scroll position.</p>
      </div>
    </div>
  );
};

export default ParallaxScroll;
