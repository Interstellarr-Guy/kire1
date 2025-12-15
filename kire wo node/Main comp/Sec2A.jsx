import React, { useState, useEffect } from "react";

import slide2 from "../../images/slides/slide2.png";
import slide3 from "../../images/slides/slide3.png";
import slide4 from "../../images/slides/slide4.png";
import slide5 from "../../images/slides/slide5.png";
import slide6 from "../../images/slides/slide6.png";
import slide7 from "../../images/slides/slide7.png";
import slide8 from "../../images/slides/slide8.png";
import slide9 from "../../images/slides/slide9.png";



const Sec2 = () => {
  const images = [slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9];

  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(() => images.map(() => false));
  const [errored, setErrored] = useState(() => images.map(() => false));

  useEffect(() => console.log(images), []);
  

  

  // Preload images and set loaded/errored flags
  useEffect(() => {
    images.forEach((src, i) => {
      const img = new Image();
      img.onload = () => {
        setLoaded(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
        console.log(`image ${i} loaded:`, src);
      };
      img.onerror = (e) => {
        setErrored(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
        console.error(`image ${i} failed to load:`, src, e);
      };
      img.src = src;
    });
  }, [images]);

  // Auto-advance slider
  useEffect(() => {
    if (images.length === 0) return;
    const id = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(id);
  }, [images.length]);

  // simple visible container so nothing hides it
  const containerStyle = {
    position: "relative",
    overflow: "hidden",
    width: "100%",
    height: "400px",
    
  };

  const imgStyle = (visible) => ({
    width: "100%",
    height: "400px",
    objectFit: "cover",
    position: "absolute",
    left: 0,
    top: 0,
    transition: "opacity 0.6s ease",
    opacity: visible ? 1 : 0,
    zIndex: visible ? 2 : 1
  });

  const fallbackStyle = (visible, color) => ({
    ...imgStyle(visible),
    background: color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "20px",
    fontWeight: "700"
  });

  return (
    <div style={{ padding: 16 }}>
      <div style={containerStyle}>
        {images.map((src, i) => {
          const isVisible = i === index;
          // if image failed to load, show colored fallback box and error text
          if (errored[i]) {
            const colors = ["#ff6b6b","#6b8cff","#6bff9d","#ffb86b","#8e6bff","#ff6bd9","#6bffd7","#ffd36b"];
            return (
              <div key={i} style={fallbackStyle(isVisible, colors[i % colors.length])}>
                IMAGE FAILED {i}
              </div>
            );
          }
          // if not loaded yet, show a low-opacity placeholder
          if (!loaded[i]) {
            return (
              <div key={i} style={fallbackStyle(isVisible, "#333")} >
                Loading {i}...
              </div>
            );
          }
          return (
            <img
              key={i}
              src={src}
              alt={`slide-${i}`}
              style={imgStyle(isVisible)}
              draggable={false}
            />
          );
        })}
        {/* visible debug overlay */}
        <div style={{
          position: "absolute",
          right: 8,
          bottom: 8,
          background: "rgba(0,0,0,0.6)",
          color: "#fff",
          padding: "6px 8px",
          borderRadius: 6,
          zIndex: 99,
          fontSize: 14
        }}>
          slides Number: {index} / {images.length - 1}
        </div>
      </div>
    </div>
  );
};

export default Sec2;