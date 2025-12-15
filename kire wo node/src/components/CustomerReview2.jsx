import React from 'react';
import Carousel from 'react-bootstrap/Carousel'; 
import './Cr1.css'

function CustomerReview2() {
  return (
   
    <Carousel fade className="child-flexible-remainder3 "> 
                                         {/* --- Carousel Item 1 --- */}
        <Carousel.Item interval={3000}> 
        <a href="https://maps.app.goo.gl/dzZx7kMJnr9QYHMF9"><img src="images/review/16r.jpg" alt="No image" /></a>
      </Carousel.Item>
      <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/F97enLEa8XsPFUFB8"><img src="images/review/18r.jpg" alt="No image" /></a>
      </Carousel.Item>
      <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/kWPn98TPhZH86CvT7"><img src="images/review/20r.jpg" alt="No image" /></a>
        </Carousel.Item>
        <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/fJuAM6grkoJ9NqE88"><img src="images/review/22r.jpg" alt="No image" /></a>
          </Carousel.Item>
        <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/BCsBuMzahYytUkZZA"><img src="images/review/6r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/B74bJjv4o152qWw17"><img src="images/review/7r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/uhDKzfuhc2kb8gu3A"><img src="images/review/8r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/pZhvupBpE31H2QDy6"><img src="images/review/9r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/j4R1Y6968YBMMyhu7"><img src="images/review/10r.jpg" alt="No image" /></a>
          </Carousel.Item>
          <Carousel.Item interval={3000}>
        <a href="https://maps.app.goo.gl/BJ13KpWCvK1RZnJF8"><img src="images/review/11r.jpg" alt="No image" /></a>
          </Carousel.Item>
      {/* --- Carousel Item Last --- */}
      <Carousel.Item>
       <a href="https://maps.app.goo.gl/N5vnizoNCf1Ye1kd7"><img src="images/review/12r.jpg" alt="No image" /></a>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomerReview2;