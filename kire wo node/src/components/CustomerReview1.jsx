import React from 'react';
import Carousel from 'react-bootstrap/Carousel'; 
import './Cr1.css'

function CustomerReview1() {
  return (
   
    <Carousel fade className="child-flexible-remainder3 "> 
                                         {/* --- Carousel Item 1 --- */}
        <Carousel.Item interval={3000}> 
        <a href="https://maps.app.goo.gl/ZwCZ4rqnSMvwRFrd7"><img src="images/review/15r.jpg" alt="No image" /></a>
      </Carousel.Item>
      <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/2Bu3CFgNKCLLyFK88"><img src="images/review/17r.jpg" alt="No image" /></a>
      </Carousel.Item>
      <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/csDzVowrkM9fA3jx8"><img src="images/review/19r.jpg" alt="No image" /></a>
        </Carousel.Item>
        <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/w6HH8Mxi9pU4KGGz7"><img src="images/review/21r.jpg" alt="No image" /></a>
          </Carousel.Item>
        <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/JxTcScNrvuLkGgxQ7"><img src="images/review/1r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/qR74dsttwjNF9kKr9"><img src="images/review/2r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/5maZVUZGruaLaG3L7"><img src="images/review/3r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/Ufck6FS6gyBZ4rYQ9"><img src="images/review/4r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/oaQPaG2yLqoUnSmL8"><img src="images/review/5r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/LPSGVp4xkAMM9LJ99"><img src="images/review/13r.jpg" alt="No image" /></a>
          </Carousel.Item>
      {/* --- Carousel Item Last --- */}
      <Carousel.Item>
       <a href="https://maps.app.goo.gl/1i8sBh9NqupoS2CSA"><img src="images/review/14r.jpg" alt="No image" /></a>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomerReview1;