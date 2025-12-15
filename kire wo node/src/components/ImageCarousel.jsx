import React from 'react';
import Carousel from 'react-bootstrap/Carousel'; // Import the Carousel component

function ImageCarousel() {
  return (
    // The main Carousel component from react-bootstrap
    <Carousel fade className="child-flexible-remainder "> 
      {/* The 'fade' prop adds a crossfade transition instead of a slide.
        You can also add props like 'controls={false}' or 'indicators={false}' 
        to hide those elements.
      */}

      {/* --- Carousel Item 1 --- */}
      <Carousel.Item interval={3000}> 
        {/* 'interval' sets the delay for the next slide (in milliseconds) */}
        
        {/* Placeholder for the image. Use the standard <img> tag or a React Image component. */}
        <div className=''>
        <img
          className="" // d-block (display: block) and w-100 (width: 100%) for full width
          src="images/slides/slide2.png" // Replace with your image path
          alt="First slide"
          
           // Custom styling for height and fit
        />
        </div>
        {/* Caption section */}
        <Carousel.Caption>
          <h3> </h3>
          
        </Carousel.Caption>
      </Carousel.Item>

      {/* --- Carousel Item 2 --- */}
      <Carousel.Item interval={3000}>
        <img
          className=""
          src="images/slides/slide3.png" // Replace with your image path
          alt="Second slide"
          
        />

        <Carousel.Caption>
          <h3> </h3>
          
        </Carousel.Caption>
      </Carousel.Item>

      {/* --- Carousel Item 3 --- */}
      <Carousel.Item interval={3000}>
        <img
          className=""
          src="images/slides/slide5.png" // Replace with your image path
          alt="Second slide"
          
        />

        <Carousel.Caption>
          <h3></h3>
          
        </Carousel.Caption>
      </Carousel.Item>

{/* --- Carousel Item 4 --- */}
      <Carousel.Item interval={3000}>
        <img
          className=""
          src="images/slides/slide6.png" // Replace with your image path
          alt="Second slide"
          
        />

        <Carousel.Caption>
          <h3></h3>
          
        </Carousel.Caption>
      </Carousel.Item>

      {/* --- Carousel Item 5 --- */}
      <Carousel.Item interval={3000}>
        <img
          className=""
          src="images/slides/slide7.png" // Replace with your image path
          alt="Second slide"
          
        />

        <Carousel.Caption>
          <h3></h3>
          
        </Carousel.Caption>
      </Carousel.Item>
      {/* --- Carousel Item 6 --- */}
      <Carousel.Item interval={3000}>
        <img
          className=""
          src="images/slides/slide8.png" // Replace with your image path
          alt="Second slide"
          
        />
        <Carousel.Caption>
          <h3></h3>
          </Carousel.Caption>
        </Carousel.Item>

      {/* --- Carousel Item 7 --- */}
      <Carousel.Item>
        {/* No 'interval' here, so it uses the default one set on the main <Carousel> or a global default. */}
        <img
          className=""
          src="images/slides/slide9.png" // Replace with your image path
          alt="Third slide"
          
        />

        <Carousel.Caption>
          <h3></h3>
          
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ImageCarousel;