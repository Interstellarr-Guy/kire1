import React from "react";
import CustomerReview1 from "./CustomerReview1";
import CustomerReview2 from "./CustomerReview2";

const Sec4 = () => {
    return (
    <div className=" bg-[#333333] text-[#bdbdbd]">
        <div className="text-center"><h1>Customer Reviews</h1></div>

        <div className="flex ">
            <div className="w-[28%]">
            </div>
            <div className="w-[25%] ">
             <CustomerReview2/>
            </div>
            <div className="w-[25%] bg-[#333333]">
              <CustomerReview1/> 
               
            </div>
        </div>
    </div>
    )
}
export default Sec4