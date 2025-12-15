import React from "react";
import ImageCarousel from "./ImageCarousel";
import Right from "./Right";
import Left from "./Left";
import './Sec2.css'
import Carousel from "./Carousel";

const Sec2 = () => {
    
    return (
    <div className="bg-black bg-auto flex w-[100%] h-[660px] items-center">
     
    <Left/>
    <ImageCarousel/>
    <Right/>
    </div>
    )
}
export default Sec2