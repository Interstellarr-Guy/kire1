import React from "react";


const Sec1 = () => {
    return (
    <div className=" sec1  grid grid-flow-col p-0 justify-around">
        <h1 className="text-[2.3vw]  font-sans font-bold text-[#c6c6c6]   hover:text-[#901919] mt-2">Kaapi Infinitea</h1>
        
        <ul className=" l gap-14 flex mt-[15px] text-[1.6vw] text-[#cbcbcb] font-semibold ">
            <li><a className="under text-[#c18f3e] hover:text-[#b6b6b6]" href="/menu">Menu</a></li>
            <li><a className="under text-[#c18f3e] hover:text-[#b6b6b6]" href="/recipes">Recipes</a></li>
            <li><a className="under text-[#c18f3e] hover:text-[#b6b6b6]" href="/fran">Franchise</a></li>
            <li><a className="under text-[#c18f3e] hover:text-[#b6b6b6]" href="/about">About</a></li>
        </ul>
    </div>
    )
}
export default Sec1