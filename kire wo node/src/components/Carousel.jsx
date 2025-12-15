import React from "react";
import Slider from "react-slick";

import slide2 from "../../images/slides/slide2.png";
import slide3 from "../../images/slides/slide3.png";
import slide4 from "../../images/slides/slide4.png";
import slide5 from "../../images/slides/slide5.png";
import slide6 from "../../images/slides/slide6.png";
import slide7 from "../../images/slides/slide7.png";
import slide8 from "../../images/slides/slide8.png";
import slide9 from "../../images/slides/slide9.png";

const Carousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    fade: true,                // Fade Transition
    autoplay: true,            // Autoplay
    autoplaySpeed: 2000,       // 2 seconds
    speed: 800,                // Fade speed
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true
  };

  return (
    <div className=" bg-[#ae4e4e]">
    <Slider {...settings}>
      <div>
        <img src={slide2} alt="slide2" className="w-full" />
      </div>
      <div>
        <img src={slide3} alt="slide3" className="w-full" />
      </div>
      <div>
        <img src={slide4} alt="slide4" className="w-full" />
      </div>
      <div>
        <img src={slide5} alt="slide5" className="w-full" />
      </div>
      <div>
        <img src={slide6} alt="slide6" className="w-full" />
      </div>
      <div>
        <img src={slide7} alt="slide7" className="w-full" />
      </div>
      <div>
        <img src={slide8} alt="slide8" className="w-full" />
      </div>
      <div>
        <img src={slide9} alt="slide9" className="w-full" />
      </div>
    </Slider>
    </div>
  );
};

export default Carousel;
