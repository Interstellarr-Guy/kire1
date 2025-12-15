import React, { useRef } from "react";
import { useEffect } from "react";
import { startSlides } from "../../Main comp/sliderUtils";

const Sec1OldSlide = ({images=[]})=> {

    const containerRef = useRef(null);

  useEffect (()=>{
          // startSlides returns a cleanup function
    const stop = startSlides(containerRef.current, 4000);

    // cleanup on unmount
    return () => {
      stop();
    };
   }, []);

    return(
         
        <div ref={containerRef} className="bg-[#676767] flex flex-col items-center slidshow-container" >
        {images.map((src, i) => (
              <img
          key={i}
          src={src}
          alt={`slide-${i}`}
          className="mySlides"
          style={{ display: i === 0 ? "block" : "none", width: "100%" }}
        />
      ))}
      
      <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide2.png" />
            </div>
            <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide3.png" />
            </div>
            <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide5.png" />
            </div>
            <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide6.png" />
            </div>
            <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide7.png" />
            </div>
            <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide8.png" />
            </div>
            <div className="mySlides fade">
                <img className="h-[487px]" src="images/slides/slide9.png" />
            </div>

            
            <br />
              
         
        </div>
    )
}
export default Sec1OldSlide