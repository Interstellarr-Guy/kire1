import React from "react";
import './form.css'

const Sec5 = () => {
    return (
    <div className=" bg-[#434343] ">
        <h1 className="flex justify-center text-[#c18f3e]">For Franchise Enquiry</h1>
        <div className="parent-flex-container2">
        <div className="child1"></div>

            <form className="child-remainder1 text-[#c6c6c6]">
             <div class="form-group col-3">
                 <label className="text-2xl" for="name">Name</label>
                 <input type="text" class="form-control" id="formGroupExampleInput" placeholder="Your name"/><br />
             </div>

             <div class="form-group col-3">
                 <label className="text-2xl" for="number">Phone Number</label>
                 <input type="text" class="form-control" id="formGroupExampleInput" placeholder="Your phone number"/><br />
             </div>

             <div class="form-group col-3">
                 <label className="text-2xl" for="email">Email</label>
                 <input type="text" class="form-control" id="formGroupExampleInput" placeholder="Your email"/><br />
             </div>

             
             <input className="bg-[brown] ml-[78px] pb-[6px] pt-[6px] pl-[27px] pr-[27px] rounded hover:bg-[#151723]" type="submit" id="sub"></input>
            </form>
        </div>
        

    </div>
    )
}
export default Sec5