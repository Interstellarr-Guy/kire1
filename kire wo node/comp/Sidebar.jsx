import React from "react";
import {assets} from '../assets/assets'
import { useNavigate } from "react-router-dom";
 


const Sidebar = () => {

    const nav =useNavigate();

return(
    <div className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex">
       <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">

           <div onClick={()=>nav("/")} className="flex items-center gap-3 pl-8 cursor-pointer">
               <img className="w-6" src={assets.home_icon} alt="" />
               <p className="font-bold">Home</p>
           </div> 

           <div className="flex items-center gap-3 pl-8 cursor-pointer">
               <img className="w-6" src={assets.search_icon} alt="" />
               <p className="font-bold">Search</p>
           </div>
    </div>

      
    <div className="h-[85%]  bg-[#121212] rounded">
         <div className="p-4 flex items-center 
            justify-between">
              <div className="flex items-center gap-3"> 
                   <img className="w-8" src={assets.stack_icon} alt="" />
                   <p className="font-semibold">Your Library</p>

                   <img className="w-5" src={assets.arrow_icon} alt="" />
                   <img className="w-5" src={assets.plus_icon} alt="" />
              </div>
              
         </div>
         
         <div className="p-4 bg-[#242424] rounded font-semibold flex flex-col m-2 items-start justify-start gap-1 pl-4">
               <h1 className="">Create your first playlist</h1>
               <p className="font-light ">it's easy we will help you</p>
               <button className="px-4 py-1.5 text-black text-[15px] bg-white rounded-full mt-4">Create playlist</button>
         </div>

         <div className="p-4 bg-[#242424] rounded font-semibold flex flex-col m-2 items-start justify-start gap-1 pl-4">
               <h1 className="">Find some podcasts</h1>
               <p className="font-light ">we will keep updating</p>
               <button className="px-4 py-1.5 text-black text-[15px] bg-white rounded-full mt-4">Browse podcasts</button>
         </div>
    </div>

</div>
)
}
export default Sidebar